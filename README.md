# Hoshimi Garden 3D (`星见庭 · 秋日神社旁的观星画室`)

> **An interactive autumn Japanese shrine & stargazing atelier 3D diorama built in pure Three.js — featuring 22 curated viewpoints, an open cutaway artist's studio, a celestial armillary sphere that aligns every 90 seconds, reactive wildlife, and synthesized glass wind chimes.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-f59e0b?style=for-the-badge)](https://catyan0930712-maker.github.io/hoshimi-garden-3d/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL2-111827?style=for-the-badge)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)

![Hoshimi Garden Overview](docs/images/garden-overview.jpg)

---

## Live Interactive Experience

**[Explore Hoshimi Garden 3D in Browser →](https://catyan0930712-maker.github.io/hoshimi-garden-3d/)**

All geometry, foliage, procedural textures, shaders, and interactive animations run 100% locally in WebGL 2 with zero CDN dependencies.

---

## Visual Gallery

| Cutaway Stargazing Atelier | Celestial Armillary Sphere | Autumn Pond Cutaway |
| :---: | :---: | :---: |
| ![Atelier](docs/images/atelier.jpg) | ![Armillary](docs/images/armillary.jpg) | ![Pond](docs/images/pond.jpg) |

---

## Highlights

- **22 Curated Viewpoints & 90-Second Guided Tour**: Walk up stone shrine steps past the crimson torii gate, peek into the cutaway wooden atelier, inspect the brass armillary sphere, and watch the starlight bloom around the 60-second mark of the tour.
- **Living Autumn Courtyard**: Approach the white fox, sparrows, koi fish, or wait beside the tea veranda for the sleeping ginger cat to wake. Maple and ginkgo leaves drift continuously while gusts trigger subtle procedural Web Audio glass wind chimes.
- **Custom Shaders & Real-Time Reflections**: Layered water cutaway with lily pads and koi, live glass reflections on the flower stall at close range, volumetric sunbeams, soft shadows, and crisp stylized outlines.
- **Optional Procedural Soundtrack Generator**: Includes `music.py` (Python 3 + NumPy) to synthesize the companion theme *Ginkgo Leaves on the Star Chart* (`music.wav`).
- **Deterministic Capture Interface**: Exposes `window.videoExport` (15 camera shots, 270 frames @ 3 fps / 5,400 frames @ 60 fps, up to 4K).

---

## Controls

| Input | Action |
| --- | --- |
| **Bottom-Left Menu / `←` `→`** | Browse and switch across 22 viewpoints |
| **Left Drag** | Orbit camera |
| **Right Drag / Shift + Drag** | Pan view |
| **Mouse Wheel** | Zoom |
| **`Home`** | Return to full garden overview |
| **`Space`** | Start or exit 90-second cinematic tour |
| **`P` / `Esc`** | Pause simulation / close menu |

*Tip: Click once inside the viewport to unlock browser audio so gentle glass wind chimes sound when autumn gusts pass the eaves.*

---

## Architecture

| File | Responsibility |
| --- | --- |
| `atelier.js` | Core geometry utilities, materials, lighting & static mesh batching |
| `flora.js`, `land.js` | Procedural maple/ginkgo foliage, terrain & cutaway earth strata |
| `temple.js`, `garden.js` | Shrine sanctuary, torii gate, flower stall, footbridge & courtyard props |
| `pond.js` | Pond cutaway, lily pads, lantern reflections & custom water shader |
| `house.js`, `cosmos.js` | Cutaway stargazing studio, hand-painted textures, armillary sphere & star projection |
| `spirits.js` | White fox, sparrows, koi, sleeping cat, falling leaves & proximity reactions |
| `finish.js`, `light.js` | Micro-props, window reflections, volumetric light shafts & post-processing |
| `visit.js` | 22 viewpoints, navigation UI, 90s tour, wind chimes & `window.videoExport` |
| `music.py` | Optional NumPy synthesizer for the original companion soundtrack |

## Run Locally

```bash
python -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/
```

---

## Roadmap & AI Workflow

Created as an independent local engineering study inspired by *AI-All-Round-Bench*. Planned next steps include using **Grok Build** to optimize shader instancing for mobile GPUs and exploring **Grok API** for voice/text-guided interactive storytelling across the 22 viewpoints.

## License

- Scene source code: [MIT License](LICENSE)
- Bundled Three.js: [THREE-LICENSE.txt](THREE-LICENSE.txt) (MIT)
