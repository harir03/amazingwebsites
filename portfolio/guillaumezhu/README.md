# Guillaume Zhu — Art Director & Creative Developer

End-to-end reverse-engineered recreation of [https://guillaumezhu.com/](https://guillaumezhu.com/) with full 1:1 WebGL GLSL shaders, GSAP scroll choreography, and Matter.js kinetic typography.

## Features Implemented

1. **WebGL Noisy Wipe Preloader (`getNoisyReveal`)**: Fullscreen shader filling the brand emblem with organic 3D value noise (`#f5e7df` -> `#1f1d1d`), cutting out the mark, and zooming into the 3D scene.
2. **Three.js Chrome + Fresnel Chromatic Ripple Hero**: Metallic 3D brand centerpiece rendered to an offscreen FBO texture and refracted through an interactive Fresnel glass & RGB dispersion overlay with mouse-click ripple shockwaves and scroll-linked orbit camera.
3. **Horizontal Scrambled Manifesto Marquee**: Scroll-pinned statement where every letter flies in from randomized vertical offsets and angles with `elastic.out(1.2, 1)` and exits into a rounded card reveal.
4. **Trajectory & WebGL Image Distortion (`TRAJECTORY_MAPPING`)**: Pinned 7-beat narrative transitioning to `"I bridge / the two."` with inward split curtains, mouse-velocity WebGL liquid displacement (`createImageDistortionScene`), and hollow outline text stroke until hovered.
5. **Dual-Side 3D Flip Radial Toolkit Wheel**: Interactive circular card carousel (`JS, Three.js, GLSL, GSAP, Vue, React, Webflow, Shopify` <-> `Figma, Ps, Ai, Id, Ae, CapCut, Lr`) featuring click neighbor-ripple physics, 180-degree Y-axis flip, and WebGL noisy cream exit wipe.
6. **Matter.js Physics Project Index**: Every letter in the project titles (`Memories of Ghibli`, `Mirage`, `Pulse Festival`, `Ornate`, `Maë Webflow`) runs as a spring-anchored rigid body driven by scroll velocity, spreading smoothly on hover to pop tilted thumbnail cards.
7. **Wavy SVG `<textPath>` & Circle Clip Footer**: Scroll-linked text flowing along an undulating Bezier curve trailed by an orange/violet orb (`#ff6b4a`) before expanding `.next-footer` via `clip-path: circle(...)`.

## Development

```bash
npm install
npm run dev
```

Runs on [http://localhost:3017/](http://localhost:3017/).
