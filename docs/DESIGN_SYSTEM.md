# Design System Reference

## Source of truth

Internal design reference: PROYEK RSUD PROB (private link intentionally omitted from the public repository).

Reference nodes:

- `1:1888` — High Fidelity canvas.
- `1:1889` — Dashboard Admin.
- `84:1962` — Beranda Keuangan.
- `1234:9041` and `1231:10217` - mobile layout and open-drawer references.

The RSUD file must never be modified by this project. Hospital logos, names, medical terminology, staff/patient data, and unrelated assets must not be copied.

## Verified desktop observations from Phase 00

| Property | Observation |
| --- | --- |
| Reference canvas | 1440 px desktop |
| Sidebar | 244 px |
| Top navbar | 76 px |
| Main content start | approximately x=281 |
| Typography | Inter |
| Core green references | `#114B3A`, `#13543F`, `#176747` |
| Common card radius | approximately 8–16 px |
| KPI treatment | dark-green cards, high-contrast value, subtle wave motif |
| Panel treatment | patterned green header with white content surface |
| Active navigation | light surface with green indicator and structured icon tile |
| Layout rhythm | consistent sidebar, topbar, page heading, context card, KPI, and detail panels |

These are desktop reference measurements, not fixed dimensions for every breakpoint.

## Confirmed direction

- Preserve the reference's patterned cards, hierarchy, restrained radii, icon treatment, and component consistency.
- Adapt the visual language to family finance, including a patterned balance hero and clear actual-versus-planned status.
- Build accessible reusable React components; never use a Figma screenshot as the UI.
- Avoid generic AI dashboards, glassmorphism, excessive gradients, oversized rounded cards, decorative charts, and unnecessary animation.
- Mobile and desktop must both be first-class; color cannot be the only status signal.

## Phase 02 implementation

- Desktop uses a 244 px fixed sidebar and 76 px topbar, matching the verified reference proportions.
- Mobile uses a compact topbar and a 300 px slide-in drawer with an overlay and explicit close control.
- Primary brand colors are `#114B3A`, `#13543F`, and `#176747`, supported by pale green surfaces, warm neutrals, semantic status colors, and visible text labels.
- Typography uses an Inter-compatible system stack because external font installation is intentionally unavailable in the current environment.
- Icons are implemented as reusable local SVG React components; they can be replaced with the approved icon package in a later dependency-authorized phase.
- Metric cards retain the restrained green wave motif, while content panels use patterned green headers and white bodies.
- Login uses a two-column desktop composition and a single-column responsive layout without public sign-up or demo access.
- Financial meaning is never communicated by color alone; labels distinguish actual, linked, scheduled, unpaid, and planned states.

## Component inventory

- `AppShell`: sidebar, topbar, responsive drawer, route context, account card.
- `PageHeading`: eyebrow, title, supporting text, primary action, preview badge.
- `MetricCard`: compact financial summary with motif and supporting label.
- `Panel`: structured patterned header and content surface.
- `StatusPill`: semantic state with text label.
- `DetailList` and `FeaturePage`: reusable route-preview structures.
- `Icon`: consistent local outline icon set.

## Open questions

- Exact approved brand mark and family-facing product identity.
- Final semantic palette sign-off after real workflows and validation states exist.
