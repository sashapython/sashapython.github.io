// Refreshes the Game Dev page's data snapshots (src/data/gamedev.json).
// Run manually: `node scripts/refresh-gamedev.mjs`
// The page imports the JSON statically, so builds never depend on the
// network — run this script whenever you want the latest videos/games.
//
// YouTube: primary source is the channel RSS feed; if that is unavailable
// (some datacenter IPs get 403/503), it scrapes the uploads-tab page for
// recent video IDs and resolves each title through YouTube's oEmbed API.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'data', 'gamedev.json');
const CHANNEL_ID = 'UCCs92i5859dSG529UJzNTgQ';
const CHANNEL_URL = 'https://www.youtube.com/@codingwsasha';
const ITCH_URL = 'https://sashab09.itch.io/';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function videosFromFeed() {
  const xml = await fetchText(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
  );
  return [...xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)]
    .map((entry) => {
      const block = entry[0];
      const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = decode(block.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
      const published = block.match(/<published>([^<]+)<\/published>/)?.[1];
      if (!id || !title) return null;
      return {
        videoId: id,
        title,
        url: `https://www.youtube.com/watch?v=${id}`,
        published: published ? published.slice(0, 10) : undefined,
      };
    })
    .filter(Boolean)
    .slice(0, 6);
}

async function videosFromChannelPage() {
  const html = await fetchText(`${CHANNEL_URL}/videos`);
  const ids = [];
  const seen = new Set();
  const re = /"videoId":"([\w-]{11})"/g;
  let m;
  while ((m = re.exec(html))) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      ids.push(m[1]);
      if (ids.length >= 6) break;
    }
  }
  const videos = [];
  for (const id of ids) {
    try {
      const oembed = JSON.parse(
        await fetchText(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(
            `https://www.youtube.com/watch?v=${id}`,
          )}&format=json`,
        ),
      );
      videos.push({
        videoId: id,
        title: oembed.title ?? id,
        url: `https://www.youtube.com/watch?v=${id}`,
        published: undefined,
      });
    } catch {
      videos.push({ videoId: id, title: id, url: `https://www.youtube.com/watch?v=${id}` });
    }
  }
  return videos;
}

async function itchGames() {
  const html = await fetchText(ITCH_URL);
  // One chunk per game_cell keeps thumb/title/description paired.
  const chunks = html.split(/data-game_id="/).slice(1);
  return chunks
    .map((chunk) => {
      const url = chunk.match(/class="title game_link" href="([^"]+)"|href="([^"]+)" class="title game_link"/)?.[1]
        ?? chunk.match(/class="thumb_link game_link" tabindex="-1"[\s\S]{0,80}?href="([^"]+)"/)?.[1]
        ?? chunk.match(/href="([^"]+)"/)?.[1];
      const title = decode(
        chunk.match(/class="title game_link"[^>]*>([\s\S]{1,140}?)<\/a>/)?.[1]?.trim() ?? '',
      );
      const cover = chunk.match(/data-lazy_src="([^"]+)"/)?.[1];
      const blurb = decode(
        chunk.match(/<div class="game_text"[^>]*title="([^"]*)"/)?.[1]
          ?? chunk.match(/<div class="game_text"[^>]*>([\s\S]{1,220}?)<\/div>/)?.[1]?.replace(/<[^>]+>/g, '').trim()
          ?? '',
      );
      if (!url || !title) return null;
      return { title, url, cover, blurb: blurb.slice(0, 180) };
    })
    .filter(Boolean);
}

const snapshot = { updated: new Date().toISOString(), videos: [], games: [] };

try {
  snapshot.videos = await videosFromFeed();
  if (snapshot.videos.length === 0) throw new Error('feed empty');
  console.log(`videos: ${snapshot.videos.length} (rss)`);
} catch (err) {
  console.warn(`rss unavailable (${err.message}); falling back to channel page + oembed`);
  try {
    snapshot.videos = await videosFromChannelPage();
    console.log(`videos: ${snapshot.videos.length} (oembed fallback)`);
  } catch (err2) {
    console.warn(`channel page unavailable too (${err2.message}); keeping previous snapshot data`);
    try {
      const prev = JSON.parse(readFileSync(OUT, 'utf8'));
      snapshot.videos = prev.videos ?? [];
    } catch {
      // first run with no network: leave empty; page falls back to a link card
    }
  }
}

try {
  snapshot.games = await itchGames();
  if (snapshot.games.length === 0) throw new Error('no games parsed');
  console.log(`games: ${snapshot.games.length} (itch)`);
} catch (err) {
  console.warn(`itch unavailable (${err.message}); keeping previous snapshot data`);
  try {
    const prev = JSON.parse(readFileSync(OUT, 'utf8'));
    snapshot.games = prev.games ?? [];
  } catch {
    snapshot.games = [];
  }
}

writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`wrote ${OUT}`);
