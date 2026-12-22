---
name: Sasha Bagul — Security Research Portfolio
description: Dark editorial record of 58 confirmed findings — hairline structure, tabular numerals, zero target disclosure.
colors:
  ink: "#09090b"
  panel: "#101013"
  hairline: "#232329"
  hairline-strong: "#2e2e36"
  paper: "#fafafa"
  mist: "#a1a1aa"
  dim: "#8a8a92"
  accent: "#3b82f6"
  sev-critical: "#a85454"
  sev-critical-label: "#c96a6a"
  sev-high: "#c08b45"
  sev-medium: "#5f8ac7"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.16em"
rounded:
  sm: "4px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "40px"
  lg: "56px"
  xl: "80px"
  2xl: "112px"
components:
  cta-ghost:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    padding: "10px 16px"
  stat-cell:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    padding: "24px 24px"
  row-finding:
    textColor: "{colors.paper}"
    padding: "16px 8px"
  row-finding-hover:
    backgroundColor: "{colors.panel}"
  chip-status:
    textColor: "{colors.mist}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  chip-severity-critical:
    textColor: "{colors.sev-critical-label}"
  chip-severity-high:
    textColor: "{colors.sev-high}"
  chip-severity-medium:
    textColor: "{colors.sev-medium}"
  registry-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    padding: "32px 32px"
---

# Design System: Sasha Bagul — Security Research Portfolio

## Overview

**Creative North Star: "The Ledger of Record"**

The site reads as a public register, not a showcase: a fixed header with a counting total, a stats register, report-ID tables, and per-report records — all laid out like a document of account. The discipline of responsible disclosure *is* the design. It plays the dark-mode security-portfolio canon completely straight, executed at the Vercel/Linear craft bar: near-black ground, hairline zinc structure, tabular numerals, one working blue. No costume, no irony, no smuggled quirk.

Confirmed rejections: neon-cyberpunk tropes, glowing matrices, wireframe globes, pulsing orbs, glassmorphism beyond the header's single 4px backdrop blur, and uniform 3-card bento grids — the three program sections are deliberately structurally distinct from each other (grouped list, data table, single summary card). Severity color appears only where triage semantics require it, always paired with a text label. Nothing on the page identifies a target: the register's honesty is its visual character.

Motion is functional garnish — a count-up total, a staggered entrance, smooth anchor scrolling — and all of it collapses cleanly under `prefers-reduced-motion` (final counter value renders instantly, Lenis and GSAP reveals are skipped, the ECharts donut renders without animation, and a global CSS rule clamps all animation and transition durations to 0.01ms).

**Key Characteristics:**
- Near-black ledger ground (#09090b) with hairline 1px zinc contours (#232329, #2e2e36)
- Display grotesk (Bricolage Grotesque) over a crisp sans (Hanken Grotesk), with JetBrains Mono carrying every identifier, label, and count
- Tabular numerals wherever data appears, enforced globally via `font-variant-numeric: tabular-nums` on `.num`, `table`, and `[data-count]`
- Depth by tonal stepping — ink → panel → hairline — never by shadow
- Square-corner surfaces; dashed 1px borders mark pending or placeholder content
- Severity accents (muted crimson, amber, slate) are semantic-only; one working blue owns interaction and identity
- Structure is drawn, not floated: 1px borders and gap-px hairline grids instead of shadows or gaps

## Colors

A near-black zinc ledger whose only warmth is semantic — muted crimson, amber, and slate reserved for severity — with a single working blue for attention and identity.

### Neutral

- **Ink** (#09090b): the page ground (`--color-ink`, `color-scheme: dark`). Every surface sits on it; scrollbars and the donut's slice gaps share it.
- **Panel** (#101013): one step up from ink — stat cells, the OBB summary card, chips, the finding-detail meta cells, and the row-hover fill (`hover:bg-panel`).
- **Hairline** (#232329): the default 1px contour — header border, section `border-t`, list `border-y`, table `divide-y`, the register grid's seam color underneath `gap-px`.
- **Hairline Strong** (#2e2e36): the emphasized/interactive contour — status chips, CTAs, toggles, cert cards (`border-hairline-strong`), scrollbar thumb, ECharts label lines and tooltip border.
- **Paper** (#fafafa): primary text and the largest mono counts.
- **Mist** (#a1a1aa): secondary text — body copy, nav links, blurb paragraphs, chart slice labels.
- **Dim** (#8a8a92): tertiary text — micro-labels, report IDs, table metadata, the "confirmed" tag, disabled prev/next (at 40% opacity).
- **Tooltip Zinc** (#18181b): the ECharts tooltip background — an intermediate step between panel and hairline used only inside the chart surface (with a 1px #2e2e36 border).

### Primary

- **Working Blue** (#3b82f6): the single accent. It colors the logo suffix `.sec`, the hero's count phrase, hover borders and text on CTAs, registry-table links, row arrows on hover, the `:focus-visible` ring, the selection tint (32% accent in oklab), and the body's ring color. It never marks severity and never paints a section.

### Semantic (severity only)

- **Critical Crimson** (#a85454): severity dot and chart slice. **Critical Label** (#c96a6a) is the lighter tint small text uses so it clears the 4.5:1 floor — graphics keep the base hue, labels lift it.
- **High Amber** (#c08b45): severity dot, chart slice, and chip text.
- **Medium Blue** (#5f8ac7): severity dot, chart slice, and chip text.
- Severity color is always paired with its text label ("Critical / High / Medium") — never color alone.
- **Status Green** (stock Tailwind `emerald-400`, deliberately not a project token): live-state signals only — the eJPT "Active" dot (at 90% opacity) and the click-to-copy "copied" confirmation text. No other slot may claim it.

### Named Rules

**The Severity Speaks Once Rule.** Crimson, amber, and slate appear only on severity content — chip text, dots, donut slices — never as decoration. Audit test: no severity hue may be found outside a chip/dot/slice/label that names a severity.

**The One Working Blue Rule.** Blue is interaction and identity — focus, hover, links, the count phrase, the `.sec` suffix — and nothing else. It never marks severity, never fills a panel, and never appears in a section by default.

## Typography

**Display / Body / Label-Mono Fonts:** Bricolage Grotesque (a variable display grotesk, loaded at 600–700 with optical sizing 12–96) headlines everything — the brief's "expressive serif or display face" resolved to this display grotesk. Hanken Grotesk (400–600) carries all running text with a crisp, slightly warm grotesque character. JetBrains Mono (400–500) is the register voice — report IDs, micro-labels, table cells, buttons, counters, and every numeral that means data. All three load from Google Fonts with `display=swap`.

### Hierarchy

- **Display** (700, 2.25rem → 3.75rem, line-height 1.06, tracking −0.025em): the hero's three-line declaration and the finding-page h1 at its 3rem desktop size; the counts phrase is carried in Working Blue.
- **Headline** (700, 1.875rem → 2.25rem, tracking −0.025em): section h2s ("Severity of record", program names).
- **Title** (700, 1.5rem, tracking −0.025em): card-level headings (OBB card, footer Contact).
- **Body** (400, 0.875rem → 1.125rem, line-height 1.625): paragraphs and blurbs, always `max-w`-capped; finding summaries sit at 15–16px.
- **Label** (JetBrains Mono, 400–500, 10–13px, uppercase, tracking 0.12–0.2em): the system voice — report IDs, group headings, table headers (10px / 0.18em), "confirmed", "Inspect", meta-grid terms, CTA text (12px / 0.16em). The nav is the one near-exception (13px, tracking tight, not uppercase).
- **Numerals** (JetBrains Mono, 500): counters render at 20px (header), 30px (stat cells), 48px (program totals), 60px (OBB "40+"), 36px (donut center) — always in mono, always tabular.

### Named Rules

**The Tabular Ledger Rule.** Every count renders in JetBrains Mono with tabular figures — `global.css` applies `font-variant-numeric: tabular-nums` to `.num`, `table`, and `[data-count]` globally, and every statistic in the markup carries one of those hooks. Audit test: no proportional-digit number anywhere on the site.

**The Whispered Label Rule.** System metadata whispers at 10–11px mono uppercase with 0.12–0.2em tracking in Dim, naming tables and slots ("SQL Injection · 3 reports", "Program", "Handling note") — functional register headings, never display eyebrows marketing a section.

## Layout

- **Containers:** `max-w-6xl` (1152px) for the home page and footer, `max-w-4xl` (896px) for the registry table page, `max-w-3xl` (768px) for finding detail — narrowing as content becomes more granular.
- **Gutters:** `px-5` (20px) mobile, `px-8` (32px) from `md` up.
- **Header rail:** fixed 56px bar (`h-14`) with a hairline bottom border and a translucent ink fill (`bg-ink/90` + 4px backdrop blur); the main flow compensates with `pt-14`; in-page anchors settle at a −64px offset via Lenis.
- **Section rhythm:** major sections sit `mt-20` (80px) / `md:mt-28` (112px) apart and open with a hairline `border-t` plus `pt-14`/`md:pt-16` (56–64px) of air.
- **Asymmetric splits:** the severity section is a 2/5 – 3/5 split (copy-left, donut-right); program headers pair a `max-w-xl` blurb against a 48px mono count hanging right; footer is a content/actions split.
- **Hairline register grids:** `grid … gap-px` over a hairline background with `bg-panel` cells sews cards into one ruled surface — used for the 4-up (2×2 → 4×1 at `md`) stats register, the finding meta grid (2×2 → 4×1 at `sm`), and prev/next navigation.
- **Breakpoints:** `sm` (640px) and `md` (768px) only — `md` is the workhorse switch for grids, gutters, and type steps; `lg` is unused. Texas A&M renders as list rows under `md` and a data table above it.

### Named Rules

**The Hairline Seam Rule.** Structure is drawn, not floated: 1px borders (#232329/#2e2e36), `gap-px` seams over hairline backgrounds, and tonal panel fills create separation — never shadow, never ambient glow. Audit test: removing panel backgrounds must not collapse the layout, because the seams carry it.

## Elevation & Depth

The system is flat. There are no box-shadows anywhere in the build, and none are defined as tokens. Depth reads purely from tonal layering: ink ground → panel surface → hairline contour, with hairline-strong reserved for contours that invite interaction. The single atmospheric effect in the build is the fixed header's translucent ink fill with a 4px backdrop blur — it marks the one permanently elevated element (the rail), not a content hierarchy. Donut slices are separated by a 2px ink border so their gaps read as ground hairlines rather than drop shadows.

**Shadow Vocabulary:** None — the system defines no shadow tokens and uses no shadow utilities; keep it that way and let tonal stepping carry depth.

### Named Rules

**The Flat Ledger Rule.** Nothing floats. If a surface needs emphasis, step it tonally (panel over ink) or contour it (hairline-strong); if it needs to be found, put it inside a drawn register. Shadows are not part of this world's vocabulary.

## Shapes

Square-corner system: the default radius is 0, and no radius token exists beyond 4px. Two exceptions carry meaning — the status chip's 4px rounding softens a pill sized for inline flow, and the severity/status dots are full circles (6px, `rounded-full`). Dashed 1px borders in hairline-strong are the shape language of pending or withheld content: the CWES placeholder card, its dashed "?" glyph box, and the finding-page summary slot. The handling-note aside uses a single left border rule (`border-l`) like a document quotation. The scrollbar is themed thin with a hairline-strong thumb on transparent.

## Components

- **Fixed header rail.** A 56px full-width bar: mono wordmark (`sashabagul` + blue `.sec`, 13px medium) left, 13px Mist nav links center-right (hover to Paper), and the count-up register on the right — 20px mono tabular total beside an 11px uppercase "CONFIRMED" tag in Dim. States: links brighten to Paper on hover; the counter animates 0→58 (1.8s, `power3.out`, 0.3s delay) and renders its final value immediately under reduced motion.
- **Severity chip (SevChip).** 11px mono uppercase, 0.12em tracking, 6px color dot + label, in the severity's own hue (critical uses its lighter label tint). No border, no background — it rides inside rows and tables. Color never appears without its label.
- **Status chip.** 4px-rounded 1px hairline-strong outline, 11px mono Mist text, 2px×8px padding, and an 11px inline SVG mark: a check for "Remediated", a clock for "Pending Remediation". Neutral gray always — status is not severity and takes no hue.
- **Finding row (FindRow).** A hairline-ruled list row (`border-b`, last borderless), 16px vertical padding, mobile stacked then a 5-column grid at `sm` (`[5.5rem_1fr_auto_auto_2rem]`): Dim mono report ID, Paper title (15px at `md`), severity chip, status chip, and a Dim arrow that turns blue on hover. Row hover fills Panel. The mass-assignment lead row uses medium weight via the `emphasized` flag; status can be hidden for lighter lists.
- **Registry data table.** Texas A&M and the OBB page share one table anatomy: mono 10px uppercase header row (0.18em tracking, Dim, hairline `border-y`), `divide-y` body cells (mono 12–14px), Panel row hover, and a right-arrow echo that turns blue on hover. Texas A&M stretches its title link invisibly across the whole row (`after:absolute after:inset-0`); OBB shows "—" mono placeholders until URLs are supplied.
- **Stat register cell.** `bg-panel` cell in the gap-px hairline grid: 30px mono tabular count over an 11px uppercase 0.18em label in Dim. Hover deepens the fill to hairline and lifts the label to Mist. Cells are links and share the count-up behavior.
- **Ghost CTA button.** The contact and registry actions: 1px hairline-strong border on Panel, 12px mono uppercase 0.16em Paper text, 10px×16px padding, an arrow glyph, and a hover that swaps contour and text to Working Blue. On the OBB card it fires on group hover.
- **Mode toggle (Share/Counts).** Two joined mono uppercase buttons (12px, 0.14em, 10px×16px): the active one owns a hairline-strong border and Paper text; the sibling sits borderless in Dim at −1px overlap, brightening on hover. `aria-pressed` tracks the state and the donut re-renders between share and counts.
- **Certification cards.** Active card: hairline-strong border on Panel, 14–15px text, a 8px emerald status dot, mono 10px uppercase "ACTIVE · INE" tag. Pending card: identical sizing but a dashed border, dashed "?" glyph box, and Mist/Dim text — the shape itself says not-yet.
- **Summary placeholder slot.** A dashed hairline-strong Panel box (24px×40px padding) with centered "[ Summary slot ]" copy in Mist and an explanatory line in Dim — built to be replaced, styled to be honest until then.
- **Handling note.** A left-ruled aside (`border-l` hairline-strong, 20px padding-left): uppercase 0.18em Dim heading + 14px Mist text — the document-quotation form for remediation context.
- **Footer disclosure.** A hairline-topped contact block: display Title heading, Mist body, mono contact rows with underline offset (decoration starts hairline-strong, turns blue on hover), and the 12px Dim disclosure paragraph as the page's closing rule.

## Do's and Don'ts

### Do:

- **Do** render every number in JetBrains Mono with tabular figures — give statistics one of the global hooks (`.num`, `table`, `[data-count]`), and keep counters inside `[data-count]` so the count-up and reduced-motion fallback find them.
- **Do** keep severity color semantic-only: chip text, 6px dot, or donut slice, always paired with its text label; critical text uses the lighter #c96a6a tint while graphics keep #a85454.
- **Do** draw structure with the hairline pair — 1px #232329 contours by default, #2e2e36 for interactive emphasis — and build registers with `gap-px` grids over hairline backgrounds on `bg-panel` cells.
- **Do** carry the placeholder idiom for withheld or pending content: dashed hairline-strong borders, mono uppercase tags, and bracketed copy ("[ Summary slot ]", "[handle pending]", "—").
- **Do** honor `prefers-reduced-motion` at every layer: instant final counter, no Lenis, no GSAP reveals, `animation: false` on ECharts, and the global 0.01ms clamp in `global.css`. Focus stays visible everywhere via the 2px blue `:focus-visible` outline (2px offset).
- **Do** keep program sections structurally distinct from one another — Kenya's grouped report list, Texas A&M's data table, OBB's single summary card — the asymmetry is the system, not a layout accident.

### Don't:

- **Don't** add box-shadows, glows, or new backdrop blurs; the header's 4px `backdrop-blur-sm` is the only atmospheric effect in the world. Depth is tonal stepping, per the Flat Ledger Rule.
- **Don't** exceed 4px rounding (status chip) on any surface — no pills larger than that, no rounded cards, no rounded buttons.
- **Don't** use neon, glowing matrices, wireframe globes, pulsing orbs, glassmorphism, or uniform 3-card bento grids; no new blue beyond the working accent, and no severity hue as decoration.
- **Don't** name targets, endpoints, payloads, or PII anywhere — findings are described by class, severity, and status only; every number must trace to a real confirmed report.
- **Don't** use emerald/green outside live-state signals (active cert dot, copy confirmation) — it is not a token and stays out of severity, links, and decoration.
- **Don't** let the register voice drift: labels stay 10–11px mono uppercase in Dim, tables stay mono, and display type stays out of data contexts. (Three deep-tint `*-soft` severity colors are declared in `src/styles/global.css` but unused in the build — do not adopt them without a visual reason; they are not part of the shipped system.)
