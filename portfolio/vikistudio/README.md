# Viki Studio — Creative Tech & Interactive 3D (Interactive Character Sphere)

End-to-end recreation of [https://viki-studio.com/en/](https://viki-studio.com/en/) featuring the interactive **3D Bayer 4x4 Dithered Character Sphere & Curl-Noise Point Cloud**, **Dithered Circular Flood Curtain** transitions, **Volume vs Flat** 3D beveled case grid toggle, and warm architectural studio typography (`Inter Tight` + `IBM Plex Mono`).

## Features Implemented

1. **Interactive Character Sphere & Curl-Noise Point Cloud**: Procedural 3D sphere/bust sampled across `2,400+` particles swirling dynamically along curl-noise vectors around the cursor (`updateCalmMask` clear radius) and shaded with ordered 4x4 Bayer matrix dithering / ASCII glyph mapping!
2. **Bayer Dithered Circular Flood Curtain**: Switching navigation panels (*Works*, *Services*, *Contacts*) sweeps a pixelated ordered-dither wave curtain across `#f3f3f3` studio paper.
3. **Volume vs Flat 3D Case Grid Toggle**: Switch project showcases between pointer-tilted extruded 3D beveled cards (`Volume`) and crisp editorial cards (`Flat`).
4. **Live Dither Threshold & Particle Turbulence Controls**: Real-time sliders for Bayer quantize density, particle curl displacement, and render mode (*Character Sphere*, *Glyph ASCII*, *Curl Points*).

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3020/](http://localhost:3020/).
