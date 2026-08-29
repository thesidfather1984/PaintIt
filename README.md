# PaintIt

A browser game built with **Vite + TypeScript + HTML5 Canvas**.

> **Status: scaffolding only.** The game is not implemented yet. This repo
> currently contains the project structure, build tooling, and a canvas
> bootstrap that draws a placeholder frame.

## Requirements

- Node.js 20.19+ (developed on Node 24)

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Scripts

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Start the Vite dev server with HMR                     |
| `npm run build`   | Type-check, then build to `dist/`                      |
| `npm run preview` | Serve the production build locally                     |

## Layout

```
PaintIt/
├── index.html          # Canvas host page, loads src/main.ts
├── public/             # Static assets, copied as-is
├── src/
│   ├── main.ts         # Entry point — canvas bootstrap (no game logic yet)
│   ├── style.css       # Page + canvas styling
│   ├── vite-env.d.ts   # Vite client type reference
│   └── game/           # Game code will live here (empty for now)
├── vite.config.ts
└── tsconfig.json
```
