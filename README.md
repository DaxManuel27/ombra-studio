# Ombra Studio landing page

Next.js (App Router) build of the Hero frame from the Ombra Figma file.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- `components/Hero.tsx`: the hero frame (wordmark, CTAs)
- `components/Nav.tsx`: top nav and the full-screen menu behind the hamburger
- `components/Button.tsx`: pill button with `coral`, `cream` and `outline` variants
- `components/Glows.tsx`: the three blurred background glows (`public/assets/`)
- Brand colours live as CSS variables in `app/globals.css`; fonts (Inter, DM Sans) load through `next/font`.

Links and buttons point to `#` until the other sections exist.
