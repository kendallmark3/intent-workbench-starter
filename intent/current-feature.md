# INTENT-001 — Hello World, with a spinning globe

## Outcome

A React app that opens to a full-screen page with a slowly spinning globe and the words "Hello, World" fading in beneath it. It should feel polished, like a product splash screen, not a default template.

## Inputs

None.

## Outputs

- A Vite + React app in the repo root, started with `npm run dev`.
- One page: a globe (SVG or CSS, with meridians and parallels visible) rotating continuously, "Hello, World" in large clean type, on a white background.

## Success / Evidence

- `npm test` passes (Vitest + Testing Library): the page renders "Hello, World" and the globe element.
- `npm run dev` serves the page; opened in the browser, the globe visibly rotates and the text fades in within a second.
- The animation respects `prefers-reduced-motion` (no spin when it is set).

## Constraints / Boundaries

- Only React, Vite, Vitest and Testing Library. No 3D or animation libraries; CSS/SVG animation only.
- Keep it to a handful of files. No routing, no backend, no state management.
