# Panchatatva 2027 — Official Website Blueprint Implementation

An interactive, multi-view web experience for **Panchatatva 2027** (*The Five Elements of Venture Building*) by **EDC • HITAM, Hyderabad**.

## Structure

- `index.html` — Opening cosmic portal (`00`), floating navigation & full-screen directory, and all 11 site views (`01 Home` through `11 Contact & Team`) plus the final elemental footer.
- `src/data/event-config.js` — Single editable configuration file for dates/period notices, stats, the five elements (`Prithvi → Jal → Agni → Vayu → Akash`), innovation domains, Tatva Wallet demo items, judging criteria, sponsor tiers, and FAQs.
- `src/styles/` — Design tokens (`tokens.css`), core typography & navigation (`base.css`), intro & Five Elements labs (`elements.css`), and sub-page layouts (`pages.css`).
- `src/js/canvas-engine.js` — Reduced-motion-aware Canvas engine powering the Hero Portal and each element's distinct movement language.
- `src/js/intro.js` — Opening singularity, orbiting five-element particles, letter-by-letter title reveal, optional Web Audio ambient drone, and non-blocking `Skip Intro`.
- `src/js/app.js` — Hash router, interactive labs (*Foundation Builder*, *Black Swan Crisis*, *Build the Prototype*, *Pitch Explorer*, *Final Constellation*), *Tatva Wallet Demo*, multi-step team registration preview, and searchable FAQ accordion.

## Running Locally

Serve the directory with any static server, for example:

```powershell
npx serve .
```

or Python:

```powershell
python -m http.server 8080
```

## Pre-Publication Checklist (EDC HITAM)

1. Reconcile proposed period discrepancy (January 2027 in official event proposal vs February 2027 in sponsorship proposal) and confirm exact dates.
2. Confirm accommodation, meals, venue allocations, and overnight recreational schedule before publishing them as confirmed.
3. Connect the Registration, Sponsorship Enquiry, and Contact forms to Supabase / backend endpoints and admin review workflows.
4. Populate verified official email, phone numbers, coordinator profiles, and written-confirmed sponsor logos in `src/data/event-config.js`.
