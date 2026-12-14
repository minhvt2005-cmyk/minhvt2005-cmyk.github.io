# Website Architecture — Hoang Tuan Minh ePortfolio

## Purpose and audience
- Audience: recruiters and hiring managers for planning roles (vessel/yard planning at container terminals first; also shipping lines, warehouses, manufacturers), plus the BUSM2585 marker.
- Goal: in 30 seconds a recruiter knows who I am, what I can do, and sees evidence for each claim.
- Principle: credibility over flash. Every claim links to an artefact with title, author, date (and mark where relevant).

## Page structure (one page, top to bottom)

| # | Nav label | Section title | Content | Source file |
|---|---|---|---|---|
| 0 | — | Sticky nav | Name, section links, Download CV button; hamburger on mobile | — |
| 1 | Home | Hero | Portrait (blue shirt), name, tagline "Terminal Planning \| Supply Chain Analytics \| Logistics Operations", belief line (TBD), career direction line, 4 metrics, buttons: View my work / Download CV | project.md |
| 2 | Origin | About | 120–150-word bio; quick facts (degree, minor, based in HCMC, graduating 2027, IELTS 7.0); open to planning roles across terminals, shipping lines, warehouses, manufacturers | — |
| 3 | Learn | Education & Certifications | RMIT BBus (LSCM major, International Business minor); selected course results (Transportation & Freight 81 HD, Supply Chain Technologies 80 HD, Procurement 77 DI, International Trade 71 DI); Practical Import-Export certificate (Le Anh, 2024) | CV |
| 4 | Build | Projects & Coursework | Intro line on progression + 6 "I can…" cards (2-column grid desktop, 1 column mobile); each card opens a detail panel: challenge, my role, approach, findings, recommendation, impact, what was hard, capabilities, skills, evidence gallery with captions | course-reflections.md |
| 4b | Build | Also explored: digital finance | 2 small cards: AAVE valuation (78), VerdeGrid business model (76.5) | — |
| 5 | Move | Experience | Vertical timeline: TCIT internship → Freelance 3D visualiser → ENACTUS / Share to Care 2025 → Maersk site visit (small); each with Impact box, key achievements, expandable "what it taught me", evidence | work-experience-reflections.md, project-reflections.md |
| 6 | Reflect | Capabilities: what changed in me | 6 cards (Dr Seng framework), all text visible (no flip): Evidence / What changed in me / Next development; Connected marked "developing" | capability map (Day 2) |
| 7 | Toolkit | Skills & Tools | Groups: Planning & analytics (Excel Solver, MILP, simulation, sensitivity); Logistics & trade (landed cost, Incoterms, procure-to-pay, TOS exposure); Design & digital (SketchUp, Revit, CAD, AI tools); People (leadership, stakeholder coordination); Languages | CV |
| 8 | Proof | Awards & Certificates | ENACTUS: Best Project Leader of the Year 2025, Project Leader S2C 2025, Best Member S1/2024, Coordinator Workshop Scale 2; Binh Duc thank-you letter + recognition; Le Anh certificate | artefacts |
| 9 | Deliver | Contact | Email, phone, LinkedIn (https://www.linkedin.com/in/minh-hoang-2b154a277/), Download CV; no booking form | CV |
| — | — | Footer | © 2026 Hoang Tuan Minh · AI-use note | — |

## Artefact count (coordinator benchmark ~9)
1 Ferntree · 2 IoT reefer (+ Thuyen Xua) · 3 Procurement A1+A2 · 4 OnePack · 5 NomFurniture · 6 SCA A2 + GoodTime · 7 TCIT internship · 8 Freelance 3D · 9 Share to Care 2025. Supporting: Maersk visit, crypto reports, certificates.

## Hero metrics (all verifiable)
- 15 weeks — container terminal operations internship
- 6 — High Distinction results across the coursework shown
- 10+ — warehouse layouts designed as a freelancer
- VND 60M — raised as Project Leader, Share to Care 2025

## Visual design (updated 14 Dec 2026 — user's palette + style reference)
- Style reference: dark navy hero with a blurred mesh gradient glowing coral/orange, faint vertical ribbed-glass texture, very large light-weight headline, translucent glass cards with blur, pill-shaped nav and buttons, a bottom strip of 4 short facts with small icons. Use as mood only; layout and content are my own.
- Palette (user's sunset palette)
  - Ink navy `#1B1931` — page background
  - Deep purple `#44174E` — gradient, alternate section background
  - Plum `#662249` — gradient, card hover, dividers
  - Raspberry `#A34054` — secondary buttons (white text), tags
  - Orange `#ED9E59` — primary pill buttons (navy text), large metric numbers, active nav, links
  - Blush `#E9BCB9` — section labels, captions, small highlights
  - Text: off-white `#F6EFEF` for body, `#C9C0CC` for muted text (contrast checked on navy)
- Hero background: layered radial gradients (navy -> deep purple -> plum, with an orange/raspberry glow) + subtle vertical ribbed texture (CSS repeating gradient, low opacity); optional very slow drift, disabled for prefers-reduced-motion
- Glass cards: rgba(255,255,255,0.06) fill, 1 px rgba(255,255,255,0.12) border, 16 px backdrop blur, 20 px radius
- Typography (Google Fonts): display **Inter Tight** 300 (hero headline, very large), section titles Inter Tight 500; body **Inter** 400, 16–17 px, line-height 1.65; labels Inter 500 uppercase, letter-spaced, blush colour
- Layout: max width 1180 px; section label "04 / BUILD" above plain title; generous spacing
- Images: own photos and renders only; evidence images shown on light mats (white rounded frame) so report tables stay readable on the dark page; every image captioned (title · author · date) with alt text

## Hero layout (adapted from reference)
- Top: pill nav (Origin · Learn · Build · Move · Reflect · Toolkit · Proof · Deliver) + orange "Download CV" pill
- Left, large: belief statement as the headline (light weight, 2–3 lines); below it name, tagline and one-line career direction
- Right: glass card stack — (1) portrait card: blue-shirt photo, name, "Open to planning roles · 2027 graduate"; (2) "Latest" card: Operations Intern, TCIT, Jun–Sep 2026
- Buttons: orange pill "View my work" + text link "Read my story"
- Bottom strip (4 facts with icons): 15 weeks terminal internship · 6 High Distinction results · 10+ warehouse layouts · VND 60M raised

## Interaction (light)
- Fade-in once on scroll (no rewind), smooth scroll, sticky nav
- Project and experience details open in an accessible panel/modal (close button, Esc, focus kept inside)
- Evidence images open in a lightbox
- No background audio, no auto-advancing carousel, no fake form

## Mobile
- Single column below 768 px; hamburger menu; metrics in 2×2 grid; tap targets ≥ 44 px; images full width; modals become full-screen sheets

## Accessibility and quality checks
- Text contrast ≥ 4.5:1 (orange and yellow never used for small text on white)
- Alt text on every image; headings in order; buttons labelled
- All links work (LinkedIn, CV PDF, mailto, tel); no placeholder text
- No student numbers, tax codes, confidential terminal data or teammates' work presented as mine; group work credited
- Test in incognito on laptop and phone before submission

## Build and hosting
- One `index.html` (HTML + CSS + JS inline) + `assets/` folder (images compressed to ≤ 300 KB, max 1600 px wide) + `cv.pdf`
- Deploy: Netlify (sign in first, drag the folder, rename site, test public URL)
- Backup: keep index.html for Canvas submission

## Still needed before build (Day 3)
- Hero belief line (user choosing)
- TCIT evidence: 1–2 own illustrations (chimney stack + restow; gate–yard–quay flow) — user to draw
- Evidence crops from PDFs (Claude): Ferntree cost tables, IoT infographic + sensor layout, Kraljic figure, OnePack plan/MRP tables, Nom 2D/3D, SCA workflow figure + MILP table
- Selection: 4–6 freelance renders, 4–6 Share to Care photos
- CV PDF for download (decide whether to show date of birth/address)

## Decisions 14 Dec (later)
- Theme: option A — dark throughout (navy/purple sections, glass cards; evidence images on light mats)
- Belief (Gemini, user-approved wording, to be split for the hero): "Fascinated by the machines and math behind global freight, I love figuring out how to move goods with less friction across terminals, warehouses, and plants. Every shift and every project teaches me a new way to turn messy operations into simple, reliable flows"
