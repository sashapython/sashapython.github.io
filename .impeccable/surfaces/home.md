---
version: 1
slug: "home"
primary_target: "home"
related_targets: ["findings/[slug]","openbugbounty"]
---

# Surface brief — home (primary), findings/[slug], openbugbounty

## Scope

Portfolio site: home (`/`), finding detail (`/findings/[slug]`), OpenBugBounty registry (`/openbugbounty`). Astro static + Tailwind CSS v4; Lenis, GSAP+ScrollTrigger, ECharts. Data-driven from `src/data/findings.ts` + `obbReports` array.

## Mode

Experience (artifact leads) with a Persuade job: a recruiter must be able to act (contact) and believe (58 confirmed, verified) within seconds.

## Audience / job / proof

Recruiters and hiring managers scanning in ~30 seconds. Proof: real confirmed findings per program, severity split of 18 VDP findings, eJPT certification, zero-target-disclosure discipline. Every number traces to real, user-confirmed data; nothing invented.

## Constraints (pinned, binding)

- Dark-mode category standard (canon chosen from dealt hand) executed at the Vercel/Linear craft bar; conventions embraced at full fidelity, no hacker costume, no neon.
- Brief pins: display face + crisp sans + mono (mono for CVEs/CWEs/counts); hairline 1px borders; tabular-nums; asymmetric split grids; generous negative space; muted slate/amber/crimson ONLY as semantic severity accents; `prefers-reduced-motion` honored; Lenis+GSAP count-up header counter; ECharts donut with dark tooltips, toggleable counts.
- Hard content rule: zero target domains, endpoints, payloads, or PII. Finding pages show severity, status, and a placeholder summary only.
- Anti-cliché: no glowing matrices, wireframe globes, pulsing orbs, glassmorphism, uniform 3-card bento. Program sections are structurally distinct from each other.

## Open decisions

Placeholder GitHub handle/email until supplied; OBB report URLs later; finding page summaries authored as explicit placeholder slots.

## Direction contract

- **THESIS:** The category standard, played completely straight — the discipline of responsible disclosure is the design: real numbers, real structure, zero costume. Refuses both the neon-hacker trope and tasteful irony.
- **OWN-WORLD:** Near-black `#09090b` ground, near-white text, hairline `1px` zinc borders, one blue working accent; severity speaks only in muted crimson/amber/slate; tabular numerals everywhere data appears; display grotesk + Inter-like sans + mono trio; Vercel/Linear craft bar (named by the user).
- **STORY:** A recruiter lands, reads the count and who they are hiring, confirms discipline via severity and cert, opens a program, opens one finding, and contacts — understanding within one pass that everything shown is verified and nothing sensitive is shown.
- **FIRST VIEWPORT:** Top nav bar; two-line bold headline with the 58-count carried by an animated tabular counter; one sub-paragraph (who, what, where); certification row (eJPT active + dashed CWES placeholder); program register section begins below the fold edge at 900px.
- **FORM:** Canon — the standing exit, chosen deliberately from the dealt hand (seed:16000d7438fcda7e). Craft bar: Vercel/Linear.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
