# Style Guide — Carl Madison Burgin Portfolio

This living style guide defines the visual system, design tokens, typography, and layout patterns for Carl Madison Burgin's portfolio website. Every rule is derived directly from the original 7-page Adobe Illustrator portfolio PDF (`CONTEXT/CMB_Resume_Portfolio_120226 (RAST).pdf`).

---

## 1. Visual Philosophy

**Swiss Modernist / Bauhaus Editorial Precision meets Industrial Craft.**

- **Gallery Canvas First**: Generous white space (`#FFFFFF` in light mode, `#151516` in optional dark mode) lets photographs of instruments, blackened steel, refracted lasers, and layered glass LED panels carry the visual energy.
- **Sharp Geometry**: Zero or minimal corner radii (`0px` on photography, `2px` on controls) preserve the tactile, architectural feel of print layout.
- **Single Structural Accent**: A crisp `1.5px` burnt-copper/terracotta rule (`#BF6B3F`) unifies every major section header across the site.
- **Signature 6-Swatch Bar**: Six equal color segments directly beneath the header lockup serve as the site's visual fingerprint and discipline color-coding system.

---

## 2. Color System (`css/tokens.css`)

### Signature 6-Swatch Palette

| Token | Hex | Swatch Name | Role |
| :--- | :--- | :--- | :--- |
| `--swatch-charcoal` | `#333333` | Deep Charcoal | Segment 1; Mechanical Engineering accent; primary dark anchor |
| `--swatch-terracotta` | `#D46C42` | Terracotta Rust | Segment 2; Primary interactive accent (hover, CTA, active tags, Audio) |
| `--swatch-sage` | `#BBCEB5` | Muted Sage | Segment 3; Acoustic Instruments & Physical skills accent |
| `--swatch-blue` | `#A5C6D1` | Powder Blue | Segment 4; Light & Motion Installations & Software skills accent |
| `--swatch-sand` | `#F7DCC6` | Warm Apricot / Sand | Segment 5; Product Design & Visual skills accent |
| `--swatch-mist` | `#F6F3F5` | Soft Mist | Segment 6; Secondary surface fills, pill chips, callout backgrounds |
| `--swatch-copper` | `#BF6B3F` | Burnt Copper Rule | Structural `1.5px` horizontal dividers under all section headers |

### Semantic Theme Tokens

| Role | Light Theme (Default) | Dark Theme (`[data-theme="dark"]`) |
| :--- | :--- | :--- |
| Page Canvas (`--bg-canvas`) | `#FFFFFF` | `#151516` |
| Surface / Card (`--bg-surface`) | `#F6F3F5` | `#1F1F21` |
| Surface Hover (`--bg-surface-hover`) | `#EFEAEC` | `#28282B` |
| Dark Gallery Stage (`--bg-card-dark`) | `#111112` | `#0C0C0D` |
| Primary Headings (`--text-primary`) | `#2C2C2C` | `#F3F0F1` |
| Body Copy (`--text-body`) | `#555759` | `#C4C6C8` |
| Muted Labels / Meta (`--text-muted`) | `#808284` | `#919396` |
| Section Rule (`--rule-accent`) | `#BF6B3F` | `#D46C42` |
| Subtle Divider (`--rule-subtle`) | `#E6E3E5` | `#2E2E31` |

> **Accessibility Rule**: Body text is slightly darkened (`#555759` vs `#808284` in print) to ensure strong WCAG AA contrast on backlit monitors while preserving the original cool architectural gray tone.

---

## 3. Typography

- **Primary Font**: **Jost** (loaded via Google Fonts, weights `300–800`) — a faithful open-source geometric revival of Paul Renner's 1927 Bauhaus Futura forms, matching the original PDF's *Architype Renner*.
- **Fallback Stack**: `'Jost', 'Futura', 'Century Gothic', -apple-system, BlinkMacSystemFont, sans-serif`.
- *(Optional Future Swap)*: If self-hosting licensed `Architype Renner` `.woff2` files, add `@font-face` declarations to `css/tokens.css` and prepend `'Architype Renner'` to `--font-sans`.

### Typographic Hierarchy

| Element | Size | Weight | Transform / Tracking | Color |
| :--- | :--- | :---: | :--- | :--- |
| Brand Name (`CARL MADISON BURGIN`) | `clamp(1.35rem, 2.5vw, 1.85rem)` | `800` | Uppercase, `-0.015em` | `--text-primary` |
| Role Tagline | `clamp(0.62rem, 1vw, 0.72rem)` | `500` | Uppercase, `+0.085em` | `--text-muted` |
| Section Header (`PRODUCT DESIGN`) | `1.125rem` (`--text-md`) | `400` | Uppercase, `+0.08em` | `--text-muted` |
| Project Detail Title (`H1`) | `clamp(1.6rem, 3vw, 2.3rem)` | `800` | Uppercase, `-0.01em` | `--text-primary` |
| Project Card Title (`H3`) | `1.05rem` | `700` | Uppercase, `+0.02em` | `--text-primary` |
| Credit / Studio Eyebrow (`DIFFICULT MEDIA`) | `0.72rem` | `600` | Uppercase, `+0.08em` | `--text-muted` |
| Body Copy | `0.975rem` | `400` | Sentence case, line-height `1.62–1.7` | `--text-body` |
| Right-Aligned Process Metadata | `0.75rem` | `400` | Lowercase (`pcb design / digital fabrication`) | `--text-muted` |

---

## 4. Layout & Component Patterns

### Container & Grid
- **Max Content Width**: `1180px` (`--max-width`), fluid side padding `clamp(1.25rem, 3.5vw, 2.75rem)`.
- **Photo Gutter**: `12px` (`--gutter`) on galleries; `4px` on multi-image thumbnail strips.
- **Responsive Breakpoints**:
  - `> 980px`: 3-column Featured grid, 2-column Work archive, 4-column Skills matrix, split Project Detail view.
  - `720px – 980px`: 2-column grids, stacked detail sidebar, 2-column Skills matrix.
  - `< 720px`: Single-column editorial stack + collapsible mobile nav.

### Section Header Anatomy
Every major section uses the exact PDF rule anatomy:
```html
<div class="section-header">
  <h2 class="section-title">SECTION NAME</h2>
  <span class="section-meta">process / tool / medium tags</span>
</div>
```
Border-bottom is always `1.5px solid var(--rule-accent)`.

### Dark Backdrop Framing
Projects photographed in dark gallery spaces (*RGB Laser Refractor*, *Matt Copson LED Panels*, *Enlivening Sequence*, *Concept Bicycle I*) set `"darkBackdrop": true` in `data/projects.json`, applying `--bg-card-dark` (`#111112`) behind their frames so luminous imagery never floats against a harsh light border.

---

## 5. Photography, Video & Audio Standards

When replacing extracted PDF placeholders with original high-resolution media:

| Asset Type | Recommended Dimensions | Format | Target File Size |
| :--- | :--- | :--- | :--- |
| Project Hero Photo | `1600–2000px` wide (landscape `16:10` or `3:2` ideal) | `.jpg` (quality 82–85) or `.webp` | `150 KB – 450 KB` |
| Detail / Gallery Photos | `1400–1800px` on longest edge | `.jpg` or `.webp` | `120 KB – 350 KB` |
| Music Cover Art | `800 x 800px` square (`1:1`) | `.jpg` or `.webp` | `80 KB – 200 KB` |
| Looping Video Demos | `1280 x 720px` (720p) or `1920 x 1080px`, H.264 | `.mp4` (muted loop for ambient demos) | `2 MB – 8 MB` |

> **Tip**: Keep filenames lowercase with hyphens and leading numbers for gallery ordering (e.g., `01-hero.jpg`, `02-detail.jpg`, `demo.mp4`).
