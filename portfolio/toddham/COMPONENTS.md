# Todd Hamilton — Component Architecture

## 1. Three.js Retro Computer & CRT Shader (`th-retro-mac-crt`)
- **Engine**: Procedural Three.js Vintage Computer + GLSL Fragment Shader (`uScanLineCount`, `uGlitchIntensity`, `uRipplePhase`, Fresnel highlight) + Camera Zoom Drawer.
- **Use Cases**: Product engineering portfolios, hardware showcases, interactive retro OS concepts.

## 2. Draggable Career Tick Timeline (`th-draggable-experience-timeline`)
- **Engine**: Pointer-draggable ruler strip with distance-based spring bar magnification (`1 + i*i*0.75`) across 2004–2025.
- **Use Cases**: Interactive resumes, company milestones, audio scrubbers.
