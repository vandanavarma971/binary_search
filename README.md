# Search Lab — Interactive Data Structures Learning Playground

[![Open Live Demo](https://img.shields.io/badge/Open%20Live%20Demo-GitHub%20Pages-6366f1?style=for-the-badge)](https://phantomx.github.io/search-lab/)

Search Lab is a static, client-side-only interactive educational playground for learning **Linear Search** and **Binary Search**. Instead of showing only whether a value exists, Search Lab traces and animates every comparison, pointer movement (`L`, `M`, `R`, `i`), decision, and search-space reduction step by step.

## Features

- **Three Learning Modes**:
  - **Step-by-Step Mode**: Manual forward/backward stepping with live explanations and KaTeX formulas.
  - **Automatic Search Mode**: `requestAnimationFrame`-synchronized playback with adjustable speed (`0.25x` to `4x`).
  - **Algorithm Comparison Mode**: Side-by-side execution of Linear Search and Binary Search, measured comparison differences, complexity table, and theoretical scaling chart.
- **Synchronized Trace Engine**: Precomputes full `SearchStep[]` traces in plain TypeScript so visualization, pointers, explanations, math, and highlighted code stay 100% synchronized.
- **Interactive Datasets**: Manual integer array input, negative/duplicate values, predefined Small/Medium/Large datasets, and custom random array generation (up to 100 elements).
- **Unsorted Array Protection**: Binary Search explicitly warns on unsorted arrays and provides a one-click ascending sort without silently mutating user input.
- **Offline-Ready Static Site**: Zero runtime network calls, zero backend, zero router — bundles KaTeX CSS/fonts locally.
- **Keyboard Shortcuts**:
  - `Space`: Play / Pause (or Next Step in Step Mode)
  - `ArrowRight`: Next Step
  - `ArrowLeft`: Previous Step
  - `R`: Reset simulation

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Zustand
- Framer Motion + SVG visualization
- Recharts
- KaTeX
- Lucide React
- Vitest

## Local Development

```bash
npm install
npm test
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` automatically runs `npm test`, builds the static `dist/` folder with `VITE_BASE_PATH=/<repo-name>/`, and deploys to GitHub Pages on pushes to `main`.
