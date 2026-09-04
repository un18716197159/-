# TAISKI.DES — 216

Internal archive. React + Vite.

## Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding your own works

Everything you need is in **`src/data/works.js`** — that's the only file
you should have to touch day-to-day.

```js
{ id: "04", title: "untitled", image: null, figure: false, seed: 4041 }
```

- Drop image files into `public/images/` and point `image` at them, e.g.
  `image: "/images/04.jpg"`.
- Leave `image: null` and the archive draws a generated composition instead,
  so there are never empty slots while you're still shooting or editing.
- `figure: true` marks a work as one of the rare places the mark is allowed
  to appear. Keep this on 3–4 works out of the whole archive, never more —
  the scarcity is the point.
- `seed` just needs to be any number; change it to get a different generated
  result for that slot.

Catalog numbers (`id`) don't need to be sequential or continuous — that's
intentional. 216 itself is not a count of the works and is never printed as
a label anywhere in the interface.

## Structure

- `src/data/works.js` — the archive's contents (edit this)
- `src/components/ArtworkCanvas.jsx` — procedural generated compositions +
  the rare figure fragment
- `src/components/Home.jsx` — editorial landing
- `src/components/Archive.jsx` — irregular gallery grid
- `src/components/Viewer.jsx` — fullscreen viewer, ← → and Esc
- `src/components/Index.jsx` — full list with hover preview
- `src/components/About.jsx` — artist statement
- `src/styles.css` — palette, type, cursor, grain, motion

Routing is a plain `#/view` hash switch — no router dependency, works with
back/forward and is shareable as a link.

## Art direction

Palette: near-black `#050405`, dirty black `#0b0809`, charcoal `#171113`,
oxblood `#38040e`, dried blood `#640d14`, rare crimson `#800e13`, bone text
`#c9c3bc`. Red is never used as a UI accent (no red buttons/cards) — it only
surfaces as a rare fragment: a line, a sliver of an image, one interface
element.

The figure appears only when a work has `figure: true`, drawn small,
cropped, and low-contrast — never as a repeating "character." Reduced-motion
is respected throughout.
