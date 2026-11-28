# Guillaume Zhu — Component Architecture

Forensic breakdown of the reusable motion systems recreated in `portfolio/guillaumezhu/` and extracted to `showcase/src/library/`.

## 1. WebGL Trajectory Distortion & Split Curtain (`gz-scroll-text-distortion`)
- **Engine**: Raw WebGL GLSL fragment shader (`#define TRAJECTORY_MAPPING`) + CSS Split Curtains + `-webkit-text-stroke` hover fill.
- **Shader Uniforms**: `u_idleFlow` (`u_idleStrength`, `u_idleSpeed`, `u_idleFrequency`), `u_mouse`, `u_velocity`, `u_strength`, `u_radius`, `u_cssScale`, `u_split`, `u_zoom`.
- **Use Cases**: Creative developer case transitions, split-screen dual-discipline showcases, interactive editorial headers.

## 2. 3D Flip Radial Toolkit Wheel (`gz-radial-toolkit-wheel`)
- **Engine**: Trigonometric polar layout + GSAP/spring polar entrance + 3D `rotateY(180deg)` backface flip + neighbor ripple propagation.
- **Interaction**: Clicking any tool card pulses adjacent cards along angular distance; toggling or scrolling past threshold flips the wheel between engineering and art direction decks.

## 3. Kinetic Spring Letter Projects (`gz-magnetic-letter-projects`)
- **Engine**: Per-glyph spring physics (`Matter.js` in standalone app / pure spring integration in showcase) + hover neighbor spread + tilted preview cards inside hovered letters.
- **Interaction**: Vertical scroll impulses destabilize individual characters proportionally to scroll speed before spring constraints restore editorial alignment.
