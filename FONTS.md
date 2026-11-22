# Fonts — Shustho

Reference for the type system used across the site. All font loading and sizing
is defined in `src/styles.css`.

## Font families

Loaded via Google Fonts (`@import` at the top of `src/styles.css`):

| Family | Weights | Role | CSS variable |
|---|---|---|---|
| **Bricolage Grotesque** | 400–800 (variable, `opsz` axis) | Display/headings | `--font-display` |
| **Atkinson Hyperlegible** | 400, 700 (+ italics) | Body text, UI, forms | `--font-body` |
| **Anek Bangla** | 400–700 | Bangla (বাংলা) glyph fallback | fallback in both stacks |

### Import URL

```css
@import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Anek+Bangla:wght@400..700&display=swap');
```

## Stack definitions

```css
--font-display: 'Bricolage Grotesque', 'Anek Bangla', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-body:    'Atkinson Hyperlegible', 'Anek Bangla', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

- `Anek Bangla` sits in both stacks so Bengali text renders correctly when the
  Bangla/English toggle (`src/i18n.jsx`) is active.
- System sans-serif fonts are the final fallback if Google Fonts is unreachable
  (the site still works offline, just with plainer type).

## Where each family is used

| Element | Family |
|---|---|
| `h1`–`h4`, `.brand-word`, `.stat-card strong`, `.appointment-date b`, `.not-found-code` | `--font-display` (Bricolage Grotesque) |
| `body`, buttons, inputs, labels, tables, pills, everything else | `--font-body` (Atkinson Hyperlegible) |

Atkinson Hyperlegible was chosen for its high legibility — it is designed for
low-vision readers, which matches the site's accessibility-first direction.

## Type scale

Sizes are driven by CSS custom properties in `:root` (`src/styles.css`):

| Variable | Value | Used for |
|---|---|---|
| `--fs-floor` | `18px` | Minimum text: `small`, buttons, inputs, pills, tags |
| `--fs-body` | `19px` | Base body copy (`body`) |
| `--fs-h3` | `clamp(20px, 1.56vw, 25px)` | `h3` |
| `--fs-h2` | `clamp(25px, 2.4vw, 37px)` | `h2` |
| `--fs-h1` | `clamp(28px, 2.76vw, 40px)` | `h1` |
| `--fs-display` | `clamp(31px, 3.36vw, 48px)` | Hero headline (overridden later in file) |

Headings use fluid `clamp()` values so they scale with viewport width.
Many component-level sizes (card titles, stat numbers, the 404 numeral) are
hardcoded `px` values rather than variables — grep `font-size:` in
`src/styles.css` for the full list.

## License notes

- **Bricolage Grotesque** — SIL Open Font License 1.1 (variable font by Mathieu Triay)
- **Atkinson Hyperlegible** — SIL Open Font License 1.1 (developed by the Braille Institute)
- **Anek Bangla** — SIL Open Font License 1.1

All three are free for commercial use and served from Google Fonts CDN.
For fully offline/air-gapped deployment, self-host the `.woff2` files and
replace the `@import` with `@font-face` declarations.

## Changing the fonts

1. Edit the `@import` URL and/or the `--font-display` / `--font-body` stacks
   in `src/styles.css`.
2. To resize the whole system, adjust `--fs-floor` / `--fs-body` first — they
   cover the majority of text — then spot-check hardcoded `font-size:` values.
3. Keep `Anek Bangla` (or another Bengali-capable family) in the stacks if the
   Bangla toggle must keep working.
4. Verify Bangla rendering and check `prefers-contrast` / `prefers-reduced-motion`
   media queries at the bottom of `src/styles.css` still look right.
