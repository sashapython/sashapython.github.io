# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated (user-specified): Astro static build + Tailwind CSS v4 (`@theme` tokens). Motion/viz: Lenis (smooth scroll), GSAP + ScrollTrigger (pinned/scrubbed reveals, header count-up), ECharts (severity donut, dark tooltips, toggleable counts). Data-driven: all findings/stats in `src/data/findings.ts`; finding detail pages via dynamic `[slug].astro` routes.

## Users

Primary: recruiters and hiring managers for security roles, scanning quickly (~30 seconds) for credibility. Secondary: VDP program reviewers and the security community.

## Product Purpose

Portfolio for Sasha Bagul — student security researcher based in Dubai — presenting confirmed vulnerability findings to establish credibility for security research roles. Success: a recruiter lands, sees verified counts, severity split, certifications, and program scope, and can make contact in one move.

## Positioning

Confirmed real findings across a government VDP (Kenya, 12), an institutional VDP (Texas A&M, 6), and OpenBugBounty (37), presented with editorial restraint and zero target disclosure — proof of discipline and professionalism, not showmanship.

## Operating Context

Reviewed primarily on desktop web by recruiters; GitHub and email are the contact path. All findings are real but private/non-disclosable — the site describes experience, never specifics.

## Capabilities and Constraints

- Header treatment (updated by user 2026-12-22): the nav bar carries centered text links only — Home / My reports / Certifications / Contact. The hero reads "Sites Hacked: 55" (counts up 0→55 over ~1.5s on load); a tiny footer disclaimer notes the number counts confirmed vulnerability reports across programs, not distinct sites. The register row carries per-program counts, and a Skills section shows self-assessed percentage meters (Web pentesting 90, Network pentesting 25, CTFs 50, Full-stack dev 50).
- Certifications live on a dedicated `/certifications` page (eJPT active with certificate image, CWES dashed placeholder); the home page hero carries no cert row.
- Kenya VDP (12 findings): 2 High SQLi, 1 Medium SQLi, 8 Medium XSS (in 2/2/4 groups), 1 Critical mass assignment (admin panel takeover).
- Texas A&M (6 findings): 1 High login SQLi (Remediated; site under maintenance), 5 SQLi across 5 sites (1 with RCE possible).
- OpenBugBounty: 37 reports, all public — researcher username **SB09**, profile https://www.openbugbounty.org/researchers/SB09/ — every report row links to its public report page.
- Severity split of the 18 VDP findings: Critical 2, High 7, Medium 9 — rendered as an ECharts donut with dark tooltips, toggleable to inspect counts.
- Program sections carry official identity marks (Kenya flag, Texas A&M logo) and the program name links to the official program page (Kenya: nc4.go.ke/get-involved/cvd; Texas A&M: cyber.tamus.edu/vulnerability-disclosure-policy/).
- Finding detail pages (`/findings/[slug]`): severity tag, status badge (`Remediated` or `Pending Remediation`), brief placeholder paragraph slot, and a note that full details follow remediation.
- **Hard constraint: zero target domains, endpoints, payloads, or PII anywhere on the site.**
- Site language: English.

## Brand Commitments

- **Category standard chosen deliberately** (2026-12-22): the site deliberately plays the generic dark security-portfolio canon straight, at the **Vercel/Linear craft bar**. Execute conventions at full fidelity, without irony or smuggled quirk; no hacker costume, no neon.
- Name: **Sasha Bagul** — student security researcher, Dubai.
- Binding visual direction from the user brief (do not expand; new-work must honor verbatim):
  - Dark-mode editorial pacing; reference `irfan-za/dark-portfolio-template` for pacing only — never layout clones.
  - No AI-slop tropes: no neon-cyberpunk, glowing matrices, wireframe globes, pulsing orbs, widespread glassmorphism, or uniform 3-card bento grids.
  - Editorial tension: asymmetrical split grids, hairline 1px borders, `tabular-nums`, generous negative space, restrained severity accents (muted slate/amber/crimson only where semantically required).
  - Type pairing: one expressive serif/display face + crisp sans + monospace (for CVEs/CWEs/counts).
  - Honor `prefers-reduced-motion`.

## Evidence on Hand

- 55 confirmed real findings, with per-program breakdowns and severity counts as above (real, user-confirmed numbers — never inflate). All 37 OpenBugBounty report URLs are public with the researcher profile (SB09).
- Real GitHub profile: github.com/sashapython; personal email alexanderguitarboy@gmail.com (click-to-copy in the footer). Finding summaries redact specifics as `[REDACTED]` bars; each report page carries a "Why does this report not have more detail?" accordion.
- No writeups or resume PDF on hand. State absences honestly; do not fabricate testimonials, benchmarks, or deployment claims.

## Product Principles

- Discipline over drama: security credibility shown through restraint, precision, and verified facts.
- Nothing that could identify a target: described scope and severity only, ever.
- A recruiter understands the site in one 30-second scan: count, severity, certs, programs, contact.
- Every number on the site traces to a real, confirmed finding.

## Accessibility & Inclusion

- `prefers-reduced-motion` honored for all Lenis/GSAP/ECharts motion.
- Semantic severity color is always paired with a text label, never color alone.
