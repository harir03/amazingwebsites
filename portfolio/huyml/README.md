# Huy Phan — Creative Director & Designer (Interactive Head Reveal)

End-to-end recreation of [https://huyml.co/](https://huyml.co/) combining the **`PushLoaderReveal`** push curtain, **Interactive WebGL Head Reveal** spotlight canvas, **3D Fluttering Magazine Stack (`WebGLMagazineFramer`)** with verbatim hinge vertex shaders, and **`CenteredProjectInfoStack`** across all 8 curated works with live 3-color swatch palettes.

## Features Implemented

1. **Interactive WebGL Head Reveal**: Layered sculptural portrait canvas beneath a liquid noise mask torn open dynamically by cursor velocity (`uMouse`, `uRadius`) to reveal underlying chromatic wireframe and rim-lit detail.
2. **PushLoaderReveal Curtain**: Fixed full-bleed wipe where `--push-progress` sweeps left-to-right pushing live counter numerals (`0 → 100`) before sliding away to reveal the gallery.
3. **3D Fluttering Magazine Stack (`rotationCenter = vec3(-uPageWidth*0.5, 0, 0)`)**: Interactive scroll/drag Three.js page stack fanning pages along a spine hinge with focus rotation tilt and hover lift.
4. **CenteredProjectInfoStack & 3-Swatch Palettes**: All 8 curated works (*Mathijs Hanenkamp*, *Silent Waves*, *North Arc*, *Noir Capsule*, *Vector Grid*, *Memory Atlas*, *House of Noise*, *Future Echo*) with draggable vertical stepping and live color swatch pills, plus `CopyEmailTextLine` (`hello@huyml.co`).

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3018/](http://localhost:3018/).
