# 6G Studio — Paris & Seoul (3D Orbit Gallery)

End-to-end recreation of [https://6g-studio.com/](https://6g-studio.com/) featuring the Three.js helical 3D orbit gallery, parabolic bend + SDF rounded-card custom shaders, difference dark mode, Web Audio synthesizer, live Paris/Seoul clocks, and pink Clients overlay.

## Features Implemented

1. **Three.js Helical Orbit Gallery (`uBendH` / `uBendV` + `uTumble`)**: Cards revolve along a 3D helix with bi-axial parabolic vertex curvature, SDF rounded corners, and a drifting wireframe tube cage.
2. **Procedural Floating Centerpiece Avatar**: Real-time chrome/cloth faceted centerpiece with interactive triple-knock glass shatter synth sound.
3. **Difference Dark Mode & Chromatic Hover Loupe**: Instant white <-> black inversion with `#ff295e` electric pink accents, inverted floating preview magnifier, and synthesized Web Audio chimes.
4. **Paris (FR) / Seoul (SK) Clocks & Pink Clients Drawer**: Live dual timezone telemetry plus full `#ff295e` Clients & About panels and Lightbox case inspector.

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3014/](http://localhost:3014/).
