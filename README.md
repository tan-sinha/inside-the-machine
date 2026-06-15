# Inside the Machine

An interactive 3D laptop teardown explorer. Five real machines — Dell Inspiron 15 5570, Dell Precision 7560, Lenovo ThinkPad Gen 3, MacBook Pro M1/M2, HP Chromebook x360 14c — each recreated from an actual teardown photo. Click any component to inspect it, run signal scenarios (press a key, open a tab, save a file, heat up, power on) and watch the data pulse travel through the hardware, or compare two machines side by side with synced playback.

Built with React 18, Three.js and Vite. No CSS framework, no state library — the whole thing is ~20 small files.

## Run locally

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Deploy to Vercel

The repo is deploy-ready (`vercel.json` included; Vercel auto-detects Vite anyway).

**Option A — GitHub import (recommended)**
1. Push this folder to a GitHub repo:
   ```bash
   git init && git add -A && git commit -m "Inside the Machine v1"
   git remote add origin https://github.com/<you>/inside-the-machine.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, accept the detected Vite defaults, click **Deploy**. Done — every future `git push` redeploys automatically.

**Option B — CLI**
```bash
npx vercel        # first run: login + link project
npx vercel --prod
```

No environment variables are needed; the app is fully static.

## Architecture

```
src/
├── main.jsx                  React entry point
├── App.jsx                   Wires React state ↔ SceneManager
├── styles.css                Global reset
├── constants/
│   ├── theme.js              Colors, font, timing (shared UI + 3D)
│   └── uiStyles.js           Inline-style factories (buttons, panels)
├── data/
│   ├── specTable.js          Spec-sheet rows for the ▤ Specs overlay
│   └── models/               One module per machine (pure data)
│       ├── index.js          Registry + scenario vocabulary
│       ├── inspiron.js       components · traces · 5 scenarios each
│       ├── precision.js
│       ├── thinkpad.js
│       ├── macbook.js
│       └── chromebook.js
├── three/                    Imperative 3D engine (classes)
│   ├── SceneManager.js       Renderer, camera, orbit input, raycast, loop
│   ├── ModelInstance.js      One laptop on stage: meshes, pulse, highlights
│   ├── ComponentFactory.js   shape key → THREE.Group builders
│   ├── PlaybackEngine.js     Time-normalized, sync-able scenario clock
│   └── textures.js           Canvas textures: labels, battery prints
└── components/               Declarative UI overlays (React)
    ├── HeaderBar.jsx
    ├── ModelSwitcher.jsx     Model chips · ⇄ Compare · ▤ Specs
    ├── ScenarioControls.jsx  Left rail: scenarios, exploded view, pause
    ├── PlaybackPanel.jsx     Scrub bar + per-model step narration
    ├── InspectorPanel.jsx    Clicked-component detail card
    └── SpecTableOverlay.jsx  Full spec comparison modal
```

### How the pieces talk

- **React → engine:** `App.jsx` holds a `SceneManager` in a ref and calls its imperative API (`loadModels`, `startScenario`, `seek`, `setExploded`).
- **Engine → React:** constructor callbacks (`onSelect`, `onStepIndices`, `onPlayStateChange`) update React state only when something the *UI* shows actually changes.
- **The 60 fps escape hatch:** scrub-bar progress bypasses React — `SceneManager` writes the bar's width directly through a DOM ref, so playback never causes re-renders.
- **Compare mode:** two `ModelInstance`s at `scale 0.62`, offset `±5.9`. `PlaybackEngine` normalizes total duration to the model with the most steps, then maps overall progress onto each instance's own step list — both machines start and finish together.
- **Adding a model:** drop a new data module in `src/data/models/`, register it in `index.js`, implement the five scenario keys. No engine changes needed.

## Conventions

| Thing | Convention | Example |
|---|---|---|
| Classes & React components | `PascalCase` (file matches) | `SceneManager.js`, `InspectorPanel.jsx` |
| Data & utility modules | `camelCase` | `specTable.js`, `textures.js` |
| Constants | `UPPER_SNAKE_CASE` | `STEP_SECONDS`, `MODEL_KEYS` |
| Private class members | `_underscore` prefix | `_applyCamera()` |
| Component ids in model data | lowercase short ids | `cpu`, `heatpipe`, `ssd2` |
| 3D coordinates | x → right, z → front (battery edge), hinges at −z | — |

## Credits

Component layouts recreated from teardown photos of the actual machines. Educational content describes typical configurations of each model family.
