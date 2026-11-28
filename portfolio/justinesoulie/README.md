# Justine Soulié — Visual Designer & Illustrator (Curved Image Carousel)

End-to-end recreation of [https://justinesoulie.fr/](https://justinesoulie.fr/) featuring the OGL/WebGL Curved Paper Image Carousel (`parabola` vertex bend, watercolor normal grain blending, page corner `uFold` curl, hover poke depression), zig-zag thunder SVG underline, 8 portfolio works, and interactive 4-weather About world.

## Features Implemented

1. **Curved Paper WebGL Image Carousel**: Exact `parabola(ndc.x) * 0.4 * uBump` Z-curvature across viewport X, scroll velocity tilt (`uVelocityAbs`), page corner discard fold (`uFold`), pointer depression (`uHit`), and procedural paper normal grain screen blending.
2. **8 Selected Works**: *Hermes*, *extra*, *typography*, *miscellaneous*, *M - Lettre Infinie*, *Ponpon Mania*, *Pop Art Car*, *House of Frog* with accent backgrounds (`#eb5c1b`, `#8aafca`, `#f4f0ed`) and full project case drawers.
3. **Interactive 4-Weather About Scene (`day`, `night`, `rainbow`, `rain`)**: Circular organic wipe shader transitioning animated illustrated Canvas/WebGL weather environments (swaying sunbeams, fireflies, sparkles, falling rain streaks).
4. **Lightning Zig-Zag Divider**: SVG path stroke draw animation (`M0 1H155.026L144.122 5H311`) synced with navigation state.

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3015/](http://localhost:3015/).
