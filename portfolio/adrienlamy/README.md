# Adrien Lamy — Creative Developer (Opening Skull Intro)

End-to-end recreation of [https://adrienlamy.fr/](https://adrienlamy.fr/) featuring the Crimson WebGL Flowmap Mosaic shader, 2.5D animated Skull-to-Puppet expression rig, and Elastic Squish project navigation.

## Features Implemented

1. **Crimson Flowmap Mosaic WebGL Shader (`subComposition` + `flowmapSmoke`)**: Real-time WebGL flow buffer with `scurlnoise2d` velocity trail stamping and rounded-cell (`sdRoundedBox`) blue-noise portal dithering revealing between the Flaming Skull and Adrien Puppet.
2. **2.5D Flaming Skull Intro <-> Adrien Puppet**: Multi-layer mouse-parallaxed cranium, animated 6-frame flame sprite, chattering mandible jaw, plus reactive Adrien character with automatic eye blinks and 5 clickable mouth expressions (`default`, `meh`, `laugh`, `wow`, `pout`), updating `document.title` on interaction.
3. **Sliding Side Panel & Elastic Squish Typography**: Per-character `elastic.out` horizontal `scaleX` squish + slide on hover across all 10 featured projects (*INHERITED*, *Melius*, *Blast Explore*, *Claynosaurz*, *Myli.io*, *The Maison of All Victories*, *Virgin Galactic*, *Sprite X Marvel*, *Dept Pioneer*, *Copie Double*).
4. **MediaLayer Phone Frame Modal & Konami Easter Egg**: Interactive vertical phone-frame project viewer, `hey@adrienlamy.fr` clipboard copy toast, and dark/light theme switcher.

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3013/](http://localhost:3013/).
