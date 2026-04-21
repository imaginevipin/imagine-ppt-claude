# imagine.io Presentation Project

This project is for creating imagine.io sales and marketing presentation decks.

## Design System
All presentations must follow the **imagine.io Presentation Design System** documented in `imagine-io-ppt-design-system.md`. Do NOT apply the Prism Web Design System here — this is a dedicated presentation system derived from existing imagine.io decks.

## Key Rules
- All slides are **1920×1080px** resolution
- Font: **PP Neue Montreal** exclusively (otf files in `assets/fonts/`)
- Logos: use files from `assets/Logos/` — never hotlink
- Image assets: refer to `assets/assets-library-guide.md` for the GitHub repo structure
- Reference decks are in `existing-decks/` — consult them for layout inspiration

## Output Format
Presentations are produced as **HTML slide decks** (one HTML file per deck, 1920×1080 viewport slides navigable via arrow keys or buttons). Each deck is self-contained with embedded CSS and references assets from `assets/`.

When a user says "create a presentation" or "build a deck", generate a complete HTML file following the design system. Place output files in the project root or a named subfolder.
