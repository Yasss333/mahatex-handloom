# Project memory

## Product intent & audience

- Demo website for the Maharashtra government showcasing traditional clothing (sarees, Paithanis, cotton dresses).
- Internal project name: **MAHATEX**.
- Audience: non-technical government stakeholders, many seeing a web-scale project for the first time; must impress and feel production-ready.
- Core features: product catalog with prices, minister profiles, district filters, artisan stories, basket, saved pieces.

## Brand personality & voice

- Government-aligned but warm and accessible; celebrates Maharashtra's handloom and textile heritage.
- Clear, simple language for non-technical viewers.
- Demo-only content (e.g., artisan profiles) is explicitly labeled to set expectations.

## Visual design & UX direction

- Uses real handloom/textile imagery sourced from the Maharashtra Textile Department website.
- Official leadership photos: Chief Minister, Deputy CMs, Textiles Minister, Secretary.
- Product imagery reused across product cards, product detail view, basket, and saved pieces for consistency.
- District filter chips are always visible; mobile-specific filter controls provided.
- Districts covered: Nashik, Solapur, Dhule, Aurangabad, Nagpur, Gadchiroli, Pune, Mumbai.
- Tech stack: Vite + React + JSX, Tailwind CSS, Lucide React icons, `@/` path alias for `src/` (see `.bolt/prompt`).
- Responsive; mobile-first filter interactions.

## Decisions, constraints & rationale

- Real government imagery chosen to maximize credibility for non-technical stakeholders.
- District filters tied to known textile-producing regions of Maharashtra.
- Artisan stories are demo profiles, clearly marked — avoids implying fabricated personal data.
- No extra UI/icon packages beyond Lucide React unless explicitly requested.

## Open questions & assumptions

- Image rights/permissions for a public-facing demo are assumed acceptable; needs verification if going live.
- "MAHATEX" is an inferred working name; not confirmed by user.
- More districts, ministers, or artisan stories may be added in future iterations.
- No explicit pricing data source confirmed; current prices may be placeholder/demo values.