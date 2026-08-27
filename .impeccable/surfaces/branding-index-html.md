---
version: 1
slug: "branding-index-html"
primary_target: "branding/index.html"
related_targets: ["src/branding.js","src/branding.css"]
---

# Branding guide surface

## Scope and visitor mode

- A Read surface for `branding/index.html`, implemented by `src/branding.js` and `src/branding.css`.
- It is a living civic reference, not a campaign page: a flat editorial flow lets makers scan concrete guidance while curious citizens can understand why the identity works.

## Audience, job, and action

- Serve designers, writers, developers, collaborators, and citizens who need to understand or apply the Foundation's house style.
- The visitor first grasps the Civic Digital Commons north star, then moves from principles through color, typography, composition, imagery, icons, and voice.
- The primary task is copying the self-contained maker brief after reading the human guidance. Returning to the Foundation site and changing the theme are secondary actions.

## Proof and content

- Demonstrate rules through live artifacts: the core-palette block in the hero, full palette swatches, a type specimen, spatial measures, a surface sample, and one documentary Lugano photograph.
- Keep boundaries and avoidance guidance beside the positive examples so the system is actionable without requiring expert design vocabulary.
- Place the machine-readable brief last. Its copy control reports success or failure inline, and the brief remains selectable if clipboard access fails.

## Shipped direction

- The first viewport pairs a short north-star statement with the live core-palette specimen and theme control, making purpose and identity legible before detailed guidance.
- Reading order is fixed: principles, color, typography, composition, making guidance, then the copyable brief.
- The memorable moment is the hero's compact civic color system: three structural fields joined by one coordinated electric band.
- Preserve the established website header, footer, theme behavior, and centered reading container. Route-specific content stays specimen-led and avoids dashboard or card-wall structure.

## Responsive and interaction constraints

- The hero becomes a two-column composition from 760px and stacks below it. Major split specimens stack by 900px; qualities and measures progressively collapse while palette swatches remain two columns on narrow screens.
- Navigation may wrap, specimens must scale without horizontal page overflow, the long brief scrolls within its own bounded region, and every control retains keyboard focus and a 44px minimum target.
- Theme selection uses the shared persisted preference; the light expression remains the route's primary identity and dark mode is an alternative.

## Unresolved decisions

- None recorded at ship.
