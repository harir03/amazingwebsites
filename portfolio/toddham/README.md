# Todd Hamilton — Design Engineer (Retro Computer Showcase)

End-to-end recreation of [https://toddham.com/](https://toddham.com/) featuring the procedural Three.js Retro Macintosh + Ceramic Mug diorama, verbatim CRT Glass Scanline/Glitch/Ripple GLSL shader, scramble typewriter 3D info placard, zoom-into-CRT project drawers (all 10 works), and draggable 2004–2025 timeline.

## Features Implemented

1. **Procedural 3D Macintosh Workstation + Mug**: Built with multi-part Three.js geometry (sculpted chassis, floppy bay, Rainbow badge, espresso mug, ground radial shadow fading seamlessly into `#f5f5f5`).
2. **Exact CRT Glass Shader**: Includes animated scanlines, RGB chromatic glitch bursts, expanding concentric ripple ring on channel switch, Fresnel glass rim reflections, and camera zoom-into-screen fade transition.
3. **Interactive 3D Debug Bar & Telemetry**: Toggle **Wireframe**, **Lights**, **3D Floor Grid**, **CRT Glitch**, plus real-time **FPS** and draw count readout.
4. **Scramble Typewriter Project Menu + 10 Case Studies**: Acid-lime `#E0F27E` dock switching screen cartridges (*Marketplace*, *AIProxy*, *Letterfall*, *Golf Goals*, *ABC Finder*, *SwiftUI*, *Facebook*, *Joypad*, *Figma → Swift*, *Archive*).
5. **About Timeline (`2004–2025`)**: Draggable tick-ruler timeline with spring height magnification and instant company career highlights.

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3019/](http://localhost:3019/).
