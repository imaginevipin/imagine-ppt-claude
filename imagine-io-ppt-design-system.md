# imagine.io Presentation Design System

Derived from existing imagine.io decks (Master Deck, Mattress Builder Deck).  
Resolution: **1920 × 1080px** for all slides.

---

## 1. Color Palette

### Core Colors
| Name | Hex | Use |
|------|-----|-----|
| Dark BG | `#141414` | Primary slide background |
| Dark Card | `#2d2d2d` | Cards on dark slides |
| Dark Card Alt | `#404040` | Slightly lighter cards |
| Light BG | `#f2ede8` | Light-theme slide background |
| White | `#ffffff` | Text on dark, cards on light |
| Orange | `#ec4e0b` | Brand accent — section labels, stats, highlights, icons |
| Orange Dark | `#bd3e09` | Hover/gradient end for orange panels |
| Footer Bar | `#0d0d0d` | Bottom bar background |
| Muted Text | `#888888` | Secondary/description text on dark |
| Muted Text Light | `#666666` | Secondary text on light slides |
| Card Border | `rgba(255,255,255,0.08)` | Subtle border on dark cards |

### Orange Gradient (Platform/Logo Panel)
```css
background: linear-gradient(160deg, #ec4e0b 0%, #7a2500 100%);
```

### Orange Concentric Icon (Problem/Feature Circles)
- Outer ring: `rgba(236,78,11,0.18)`
- Middle ring: `rgba(236,78,11,0.40)`
- Inner circle: `#ec4e0b`

---

## 2. Typography

**Font family:** `'PP Neue Montreal'` — always and only.

### Type Scale (Presentation)

| Role | Size | Weight | Color |
|------|------|--------|-------|
| Section Label | 14px, uppercase, letter-spacing: 2px | 500 Medium | `#ec4e0b` |
| Slide Title (dark) | 56–72px | 400 Regular | `#ffffff` |
| Slide Title (light) | 56–72px | 400 Regular | `#141414` |
| Title Accent Word | same as title | 400 Regular | `#ec4e0b` |
| Body Text (dark) | 18–20px, line-height 1.6 | 400 Regular | `#cccccc` |
| Body Text (light) | 18–20px, line-height 1.6 | 400 Regular | `#333333` |
| Stat Number | 80–120px | 600 SemiBold | `#ec4e0b` |
| Stat Label | 18–20px | 400 Regular | `#ffffff` or `#333333` |
| Card Title | 22–26px | 500 Medium | `#ffffff` or `#141414` |
| Card Description | 15–17px | 400 Regular | `#888888` |
| Footer Section Name | 13px, uppercase, letter-spacing: 2px | 500 Medium | `#ffffff` |
| Cover Subtitle | 18px | 400 Regular | `#888888` |
| Bullet Item | 18–22px | 400 Regular | `#ffffff` |

### Font Face Block (for HTML decks)
```css
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-Light.otf') format('opentype'); font-weight: 300; }
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-Regular.otf') format('opentype'); font-weight: 400; }
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-Book.otf') format('opentype'); font-weight: 450; }
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-Medium.otf') format('opentype'); font-weight: 500; }
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-SemiBold.otf') format('opentype'); font-weight: 600; }
@font-face { font-family: 'PP Neue Montreal'; src: url('./assets/fonts/PPNeueMontreal-Bold.otf') format('opentype'); font-weight: 700; }
```

---

## 3. Logos

Files in `assets/Logos/`:
| File | Use |
|------|-----|
| `Horizontal Light.png` | Footer bar (always), dark slide headers |
| `Horizontal Dark.png` | Light slide headers |
| `Logo Mark.png` | Bottom-right corner on some slides |
| `Vertical Light.png` | Standalone brand presence on dark |
| `Vertical Dark.png` | Standalone brand presence on light |

---

## 4. Slide Footer Bar (Universal)

Every content slide has a footer bar at the bottom.

```
Height: 60px
Background: #0d0d0d
Layout: flex, space-between, align-center, padding: 0 60px

Left:  Section/slide name — 13px, uppercase, letter-spacing: 2px, white, weight 500
Right: Horizontal Light logo — height ~28px
```

---

## 5. Slide Layout Templates

### 5.1 Cover A — Full Dark, Centered Split
- Full `#141414` background
- Left half: Horizontal Light logo (large, ~300px wide), vertically centered
- Right half: Small gray subtitle above + white larger title below, vertically centered
- No footer bar

### 5.2 Cover B — Split: Left Dark / Right Full-Bleed Image
- Left panel (~42% width): `#141414`, logo vertically centered
- Right panel (~58%): full-bleed product/lifestyle image
- No footer bar

### 5.3 Cover C — Orange Diagonal
- Large orange polygon (clip-path diagonal) covers left ~55%
- Dark right panel
- Logo on orange panel, client title placeholder on dark right
- No footer bar

### 5.4 Cover D — Image Mosaic
- Product images fill most of slide in a grid/mosaic
- Bottom-left: dark overlay area with Horizontal Light logo
- Bottom-center-right: gray subtitle + white bold title overlaid on image
- No footer bar

### 5.5 Content — Left Text / Right Visual
- Dark or light background
- Left column (~37% width): section label (orange) → large title → body text
- Right column (~63%): app screenshot, product render, or visual, often on orange-gradient background
- Footer bar

**Light variant:** BG `#f2ede8`, title `#141414`, body `#444`, section label `#ec4e0b`

### 5.6 Stats + World Map
- Dark gradient background (`#1a1a1a` → `#252525`)
- Left (~38%): 3 stat blocks stacked (large orange number + white label)
- Right (~62%): SVG world map in dark gray (`#3a3a3a`) with orange dot markers and thin orange callout lines to city labels

### 5.7 Stats + Image Collage
- Dark background (`#2a2a2a`)
- Left (~35%): 3 stat blocks (large orange number + white label)
- Right (~65%): 2–3 column mosaic of product renders, no gap or 4px gap

### 5.8 Timeline — Horizontal
- Dark background
- Large centered heading (white with one key word in orange)
- Horizontal line center of slide — solid or dashed, `#ec4e0b`, 1px
- 8–10 orange dot nodes (12px diameter) evenly spaced on the line
- Milestone cards alternating above/below: dark rounded rect (`#2d2d2d`, border-radius 8px), text may be white or orange

### 5.9 Feature Cards — 3-Column (Icon + Text)
Available in dark or light mode.

**Dark:** BG `#141414`, cards `#2d2d2d`
**Light:** BG `#f2ede8`, cards `#ffffff`

Card anatomy (dark):
- Orange concentric circles icon (3 rings: outer 18% opacity, middle 40%, inner solid)
- White icon glyph in center circle
- Card title: 22px white, centered
- Card description: 15px `#888`, centered

Card anatomy (light):
- Same circle icon in orange
- Dark title, gray description

### 5.10 Feature Cards — 4-Column
Same as 3-column but 4 cards. Cards are taller to fill slide height.

### 5.11 Feature Card — 3-Column Image Cards
- Dark background
- 3 tall cards edge-to-edge
- Top portion: image placeholder (dark gray `#404040`)
- Bottom strip: orange left-border `4px`, card label in white, ~22px

### 5.12 Icon Grid (2×2) + Stats Sidebar
- 4 square black cards (`#0d0d0d`) in a 2×2 grid (left ~60%)
- Each card: white outline icon (Material Symbols style, ~80px), uppercase label below in white
- Right column (~40%): 3 stat blocks (large orange number + white description)
- Dark BG, light bottom area (`#f0ece8`)

### 5.13 Process Flow Diagram
- Dark background
- 3–4 vertical panel groups connected by orange arrow `→`
- Each group: rounded rectangle outline container, orange header label (uppercase, orange bg pill), dark body with stacked rounded item rows
- Center panel: orange gradient background with logo mark + "imagine.io" text
- Below diagram: H4 title + body description paragraph
- Footer bar

### 5.14 Steps — Chevron Process
- Light background (`#f2ede8`)
- Section label + title top-left
- 4 chevron/arrow shapes in `#b0b0b0` spanning width, numbered labels
- 4 white cards below: centered card title (dark) + gray description

### 5.15 Left Text + Bullet List / Right Image
- Dark background
- Left (~37%): section label → large H2 title → bullet list with `4px` left-border `#ec4e0b` indicators, white text, muted secondary items
- Right (~63%): tall vertical image or app screenshot
- Footer bar

---

## 6. Design Rules

1. **Orange is an accent only.** Use it for: section labels, one key word per heading, stat numbers, bullet left-borders, icon fills, arrow/node elements, card headers in process flows. Never use orange as a large background except in cover diagonals and the platform panel.
2. **No arbitrary colors.** Every color must come from the palette above.
3. **Generous whitespace.** Content should never feel cramped. Use minimum 60px slide padding.
4. **Product imagery is always 3D renders** — high quality, no stock photography style.
5. **Bottom bar is mandatory** on all content slides. Never omit it.
6. **Section labels are always uppercase, orange, small.** They sit above the slide title.
7. **Title accent word:** Exactly one keyword in a heading can be colored orange to add emphasis (e.g., "The *evolution* of our platform").
8. **Light slides** are used for template/problem slides, feature overview, and steps. Dark slides are preferred for impact, stats, and platform showcases.
9. **No gradients on text.** Gradients are only for the orange platform panel background.
10. **Icons:** Use outline style (thin, ~2px stroke), white on dark cards. For icon-circle elements use the concentric orange ring pattern.
11. **Bullet list indicators:** A `4px` solid `#ec4e0b` left-border on each `<li>`, no bullet dot.
12. **Cards on dark slides** use `#2d2d2d` background with `rgba(255,255,255,0.08)` 1px border and `8px` border-radius.
13. **Cards on light slides** use `#ffffff` background with no border or subtle `rgba(0,0,0,0.06)` border.

---

## 7. HTML Slide Deck Structure

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    /* Font faces */
    /* Slide reset */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 1920px; height: 1080px; overflow: hidden; font-family: 'PP Neue Montreal', sans-serif; }
    .deck { width: 1920px; }
    .slide {
      width: 1920px; height: 1080px;
      position: relative; overflow: hidden;
      display: none;
    }
    .slide.active { display: flex; }
    /* Navigation */
    .nav { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 100; display: flex; gap: 12px; }
    .nav button { padding: 8px 20px; background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 4px; cursor: pointer; font-family: 'PP Neue Montreal', sans-serif; font-size: 13px; }
    .slide-counter { position: fixed; bottom: 20px; right: 30px; color: rgba(255,255,255,0.5); font-size: 13px; font-family: 'PP Neue Montreal', sans-serif; z-index: 100; }
  </style>
</head>
<body>
  <div class="deck">
    <div class="slide active"> <!-- Slide 1 --> </div>
    <div class="slide"> <!-- Slide 2 --> </div>
    <!-- ... -->
  </div>
  <div class="nav">
    <button onclick="prevSlide()">← Prev</button>
    <button onclick="nextSlide()">Next →</button>
  </div>
  <div class="slide-counter" id="counter">1 / N</div>
  <script>
    let current = 0;
    const slides = document.querySelectorAll('.slide');
    function showSlide(n) {
      slides[current].classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
      document.getElementById('counter').textContent = (current + 1) + ' / ' + slides.length;
    }
    function nextSlide() { showSlide(current + 1); }
    function prevSlide() { showSlide(current - 1); }
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    });
  </script>
</body>
</html>
```

---

## 8. Footer Bar Snippet

```html
<div class="footer-bar">
  <span class="footer-section">SECTION NAME HERE</span>
  <img src="./assets/Logos/Horizontal Light.png" alt="imagine.io" class="footer-logo">
</div>

<style>
.footer-bar {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 60px; background: #0d0d0d;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 60px;
}
.footer-section {
  font-family: 'PP Neue Montreal', sans-serif;
  font-size: 13px; font-weight: 500;
  letter-spacing: 2px; text-transform: uppercase; color: #ffffff;
}
.footer-logo { height: 28px; }
</style>
```

---

## 9. Assets Reference

- **Fonts:** `assets/fonts/PPNeueMontreal-{Light,Regular,Book,Medium,SemiBold,Bold}.otf`
- **Logos:** `assets/Logos/{Horizontal Dark,Horizontal Light,Vertical Dark,Vertical Light,Logo Mark}.png`
- **Product images:** GitHub repo `imaginevipin/imagine-assets-library` — silo and lifestyle categories
