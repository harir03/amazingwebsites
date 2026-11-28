import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

const TRAJECTORY_BEATS = [
  { kicker: "First", word: "art direction.", mode: "dark" as const },
  { kicker: "Then", word: "front-end development.", mode: "dark" as const },
  { kicker: "Today", word: "I bridge", mode: "cream" as const },
  { kicker: "Together", word: "the two.", mode: "bridged" as const },
];

export default function GzScrollTextDistortion({ loop = true }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [beatIdx, setBeatIdx] = useState(3);
  const [splitPct, setSplitPct] = useState(14);
  const [fillHovered, setFillHovered] = useState(false);

  const beat = TRAJECTORY_BEATS[beatIdx];
  const isBridged = beat.mode === "bridged";

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const vsSrc = `attribute vec2 a_position; varying vec2 v_uv; void main(){ v_uv = a_position * 0.5 + 0.5; gl_Position = vec4(a_position, 0.0, 1.0); }`;
    const fsSrc = `precision highp float;
      uniform sampler2D u_image;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_idleSpeed;
      uniform float u_idleStrength;
      uniform vec2 u_idleFrequency;
      uniform vec2 u_mouse;
      uniform vec2 u_velocity;
      uniform float u_strength;
      uniform float u_radius;
      uniform float u_zoom;
      varying vec2 v_uv;
      void main() {
        vec2 uv = v_uv;
        float t = u_time * u_idleSpeed;
        vec2 idleFlow = vec2(
          sin(uv.y * u_idleFrequency.x + t) + sin(uv.x * 1.7 - t * 0.63) * 0.5,
          cos(uv.x * u_idleFrequency.y - t * 0.7) + cos(uv.y * 1.5 + t * 0.47) * 0.5
        ) / 1.5;
        vec2 mouseDelta = uv - u_mouse;
        mouseDelta.x *= u_resolution.x / max(1.0, u_resolution.y);
        float inf = smoothstep(u_radius, 0.0, length(mouseDelta));
        vec2 mouseOffset = u_velocity * inf * u_strength;
        vec2 finalUv = uv + idleFlow * u_idleStrength - mouseOffset;
        finalUv = (finalUv - 0.5) / u_zoom + 0.5;
        gl_FragColor = texture2D(u_image, clamp(finalUv, 0.0, 1.0));
      }`;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const locPos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const off = document.createElement("canvas");
    off.width = 960;
    off.height = 540;
    const ctx = off.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 960, 540);
    g.addColorStop(0, "#f6c177");
    g.addColorStop(0.5, "#9b7cff");
    g.addColorStop(1, "#ff6b4a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 960, 540);
    ctx.strokeStyle = "rgba(31,29,29,0.2)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= 960; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 540); ctx.stroke();
    }
    for (let y = 0; y <= 540; y += 60) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(960, y); ctx.stroke();
    }
    ctx.fillStyle = "#1f1d1d";
    ctx.beginPath(); ctx.arc(320, 270, 140, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(640, 270, 140, 0, Math.PI * 2); ctx.fill();

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);

    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uIdleSpeed = gl.getUniformLocation(prog, "u_idleSpeed");
    const uIdleStrength = gl.getUniformLocation(prog, "u_idleStrength");
    const uIdleFreq = gl.getUniformLocation(prog, "u_idleFrequency");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uVel = gl.getUniformLocation(prog, "u_velocity");
    const uStrength = gl.getUniformLocation(prog, "u_strength");
    const uRadius = gl.getUniformLocation(prog, "u_radius");
    const uZoom = gl.getUniformLocation(prog, "u_zoom");

    gl.uniform1f(uIdleSpeed, 1.0);
    gl.uniform1f(uIdleStrength, 0.012);
    gl.uniform2f(uIdleFreq, 5.0, 20.0);
    gl.uniform1f(uRadius, 0.38);
    gl.uniform1f(uZoom, 1.05);

    const ptr = { tx: 0.5, ty: 0.5, sx: 0.5, sy: 0.5, lx: 0.5, ly: 0.5, vx: 0, vy: 0, strength: 0, inside: false };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width;
      ptr.ty = 1 - (e.clientY - r.top) / r.height;
      ptr.inside = true;
    };
    const onLeave = () => { ptr.inside = false; };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const w = Math.max(1, stage.clientWidth);
      const h = Math.max(1, stage.clientHeight);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      ptr.sx += (ptr.tx - ptr.sx) * 0.12;
      ptr.sy += (ptr.ty - ptr.sy) * 0.12;
      ptr.vx += ((ptr.sx - ptr.lx) * 3.8 - ptr.vx) * 0.2;
      ptr.vy += ((ptr.sy - ptr.ly) * 3.8 - ptr.vy) * 0.2;
      ptr.lx = ptr.sx;
      ptr.ly = ptr.sy;
      const spd = Math.hypot(ptr.vx, ptr.vy);
      ptr.strength += ((ptr.inside ? Math.min(1, spd * 6) : 0) - ptr.strength) * 0.1;

      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, loop ? (now - start) / 1000 : 0);
      gl.uniform2f(uMouse, ptr.sx, ptr.sy);
      gl.uniform2f(uVel, ptr.vx, ptr.vy);
      gl.uniform1f(uStrength, ptr.strength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [loop]);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[500px] rounded-2xl overflow-hidden select-none border border-black/15 flex flex-col justify-between p-6 transition-colors duration-500"
      style={{ backgroundColor: beat.mode === "cream" ? "#f5e7df" : "#1f1d1d", color: beat.mode === "cream" ? "#1f1d1d" : "#f5e7df" }}
    >
      {/* WebGL Liquid Image Distortion Canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${isBridged ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* Split Left/Right Curtains */}
      <div
        className="absolute top-0 bottom-0 left-0 bg-[#1f1d1d] z-10 pointer-events-none transition-all duration-500"
        style={{ width: isBridged ? `${splitPct}%` : "0%" }}
      />
      <div
        className="absolute top-0 bottom-0 right-0 bg-[#1f1d1d] z-10 pointer-events-none transition-all duration-500"
        style={{ width: isBridged ? `${splitPct}%` : "0%" }}
      />

      {/* Top Scrubber Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
          {TRAJECTORY_BEATS.map((item, idx) => (
            <button
              key={item.kicker}
              onClick={() => setBeatIdx(idx)}
              className={`px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                idx === beatIdx ? "bg-[#f5e7df] text-[#1f1d1d]" : "text-[#f5e7df]/75 hover:text-white"
              }`}
            >
              0{idx + 1} · {item.kicker}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 bg-black/35 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[#f5e7df]">
          <span className="uppercase tracking-wider text-[10px] opacity-75">Curtain</span>
          <input
            type="range"
            min={0}
            max={28}
            value={splitPct}
            onChange={(e) => {
              setBeatIdx(3);
              setSplitPct(Number(e.target.value));
            }}
            className="w-20 accent-[#ff6b4a]"
          />
        </label>
      </div>

      {/* Center Hollow Stroke / Bridged Typography */}
      <div className="relative z-20 text-center my-auto px-4">
        <div className="text-[11px] uppercase tracking-[0.22em] opacity-70 mb-2">{beat.kicker}</div>
        <h3
          onPointerEnter={() => setFillHovered(true)}
          onPointerLeave={() => setFillHovered(false)}
          className="text-4xl sm:text-6xl font-bold tracking-tight leading-none transition-all duration-300 cursor-pointer"
          style={
            isBridged
              ? {
                  color: fillHovered ? "#f5e7df" : "transparent",
                  WebkitTextStroke: "1.5px #f5e7df",
                }
              : undefined
          }
        >
          {beat.word}
        </h3>
        <p className="mt-3 text-xs opacity-70">
          {isBridged
            ? "Drag cursor across background to bend WebGL UV flow · Hover headline to fill outline stroke"
            : "Switch to Beat 04 to activate TRAJECTORY_MAPPING WebGL distortion shader"}
        </p>
      </div>

      <div className="relative z-20 flex items-center justify-between text-[11px] uppercase tracking-widest opacity-60">
        <span>GLSL TRAJECTORY_MAPPING</span>
        <span>MOVE POINTER FOR LIQUID WAKE</span>
      </div>
    </div>
  );
}
