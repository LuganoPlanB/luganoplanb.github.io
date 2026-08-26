# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite, deployed to GitHub Pages at `luganoplanb.github.io`.

## Users

The primary audience is Lugano's civil society: citizens, public servants, civic hackers, and other people who are technically curious or already tech-savvy. They come to understand the Foundation's public-interest mandate, learn about Bitcoin and hacker culture, and find concrete work they can explore or support.

## Product Purpose

The website is the public front page of the non-profit Plan B Foundation. It explains the Foundation's mission, makes civic technology approachable, and connects people with its knowledge, initiatives, and open-source projects. Success means that visitors understand why the work matters in Lugano and can identify a meaningful next step.

## Positioning

The site connects Lugano's civic institutions and communities with hands-on hacker culture: open inquiry, practical experimentation, Bitcoin literacy, and technology built in the public interest.

## Operating Context

Visitors encounter the site as a public introduction to the Foundation and its work. The site must serve both technically experienced readers and people who are curious but not yet fluent in the subject. It points outward to authoritative project repositories and related Foundation resources rather than duplicating their operational detail.

## Capabilities and Constraints

- The site is built with Vite and deployed through GitHub Pages.
- It uses the shared Lugano Plan B Vite theme; the current checkout vendors that theme under `src/theme` so deployment remains independent.
- Editorial and project-specific content belongs to this repository. Reusable presentation belongs in `lugano-planb-vite-theme`.
- Technology must be explained without assuming expert knowledge or flattening the substance for experienced readers.
- Future work must not invent testimonials, adoption figures, project readiness, institutional commitments, or other factual claims.

## Brand Commitments

Use the name Plan B Foundation. Preserve the relationship to Lugano, Bitcoin culture, civic hacking, open-source practice, public service, and informed technical curiosity. The voice should be credible to hackers while remaining intelligible and inviting to citizens and public servants.

## Evidence on Hand

- `src/main.js` contains the current public mission, mandate, participation paths, pillars, safeguards, and links to projects.
- `src/theme` contains the vendored shared theme implementation.
- `README.md` records editorial ownership and the boundary between the site and the reusable theme.
- No testimonials, audience metrics, or independent impact evidence were provided during initialization; future work must not fabricate them.

## Product Principles

- Start from civic purpose and public benefit, not technology for its own sake.
- Make sophisticated ideas approachable without becoming vague or simplistic.
- Treat openness, experimentation, and informed criticism as parts of civic participation.
- Keep project claims grounded in authoritative sources.
- Give visitors concrete paths from curiosity to learning, exploration, and contribution.

