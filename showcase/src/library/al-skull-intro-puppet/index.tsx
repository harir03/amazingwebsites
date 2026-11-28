import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

type Expression = "default" | "laugh" | "wow" | "meh" | "pout";

export default function AlSkullIntroPuppet(_props: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [skullMode, setSkullMode] = useState(true);
  const [expr, setExpr] = useState<Expression>("default");
  const modeRef = useRef(true);
  const exprRef = useRef<Expression>("default");
  const jawRef = useRef(0);
  const ptrRef = useRef({ tx: 0.5, ty: 0.5, sx: 0.5, sy: 0.5, lx: 0.5, ly: 0.5 });

  useEffect(() => {
    modeRef.current = skullMode;
  }, [skullMode]);
  useEffect(() => {
    exprRef.current = expr;
  }, [expr]);

  useEffect(() => {
    const glCanvas = canvasRef.current;
    if (!glCanvas) return;
    const gl = glCanvas.getContext("webgl");
    if (!gl) return;

    const skullC = document.createElement("canvas");
    const adrienC = document.createElement("canvas");
    const flowC = document.createElement("canvas");
    flowC.width = 200;
    flowC.height = 112;
    const fCtx = flowC.getContext("2d")!;
    fCtx.fillStyle = "#000";
    fCtx.fillRect(0, 0, 200, 112);

    const vs = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*0.5+0.5; gl_Position=vec4(p,0.0,1.0); }`;
    const fs = `precision highp float;
      uniform sampler2D uTexA, uTexB, uFlow;
      uniform vec2 uRes;
      uniform float uTime;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123); }
      void main(){
        vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
        vec2 cell = floor(vUv * vec2(26.0, 15.0)) / vec2(26.0, 15.0);
        float st = clamp(length(texture2D(uFlow, vec2(cell.x, 1.0 - cell.y)).rg) * 1.4, 0.0, 1.0);
        float d = step(hash(cell + fract(uTime * 0.15)) * 0.45, st);
        gl_FragColor = mix(texture2D(uTexA, uv), texture2D(uTexB, uv), d * st);
      }`;
    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const mk = (u: number) => {
      const t = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE0 + u);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return t;
    };
    const tA = mk(0), tB = mk(1), tF = mk(2);
    gl.uniform1i(gl.getUniformLocation(pr, "uTexA"), 0);
    gl.uniform1i(gl.getUniformLocation(pr, "uTexB"), 1);
    gl.uniform1i(gl.getUniformLocation(pr, "uFlow"), 2);

    const drawSkull = (w: number, h: number, t: number) => {
      if (skullC.width !== w || skullC.height !== h) {
        skullC.width = w;
        skullC.height = h;
      }
      const ctx = skullC.getContext("2d")!;
      ctx.fillStyle = "#ff0b36";
      ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, sc = Math.min(w, h) / 480;
      const ox = (ptrRef.current.sx - 0.5) * 34 * sc;
      const oy = (0.5 - ptrRef.current.sy) * 26 * sc;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);

      for (let i = 0; i < 7; i++) {
        ctx.save();
        ctx.translate(ox * 0.4, oy * 0.4 - 30);
        ctx.rotate((i - 3) * 0.36);
        ctx.fillStyle = i % 2 === 0 ? "#0e0e0e" : "#ff6a85";
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.quadraticCurveTo(0, -140 - Math.sin(t * 7 + i) * 32, 20, 0);
        ctx.fill();
        ctx.restore();
      }

      // Jaw
      ctx.save();
      ctx.translate(ox * 0.75, oy * 0.75 + 78 + jawRef.current * 24);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#0e0e0e";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-55, -14, 110, 62, 22);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Cranium
      ctx.save();
      ctx.translate(ox, oy - 12);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#0e0e0e";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, -14, 96, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      [-36, 36].forEach((ex) => {
        ctx.fillStyle = "#0e0e0e";
        ctx.beginPath();
        ctx.arc(ex + ox * 0.2, 8 + oy * 0.2, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff0b36";
        ctx.beginPath();
        ctx.arc(ex + ox * 0.35, 8 + oy * 0.35, 6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
      ctx.restore();
    };

    const drawAdrien = (w: number, h: number, t: number) => {
      if (adrienC.width !== w || adrienC.height !== h) {
        adrienC.width = w;
        adrienC.height = h;
      }
      const ctx = adrienC.getContext("2d")!;
      ctx.fillStyle = "#141318";
      ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, sc = Math.min(w, h) / 480;
      const ox = (ptrRef.current.sx - 0.5) * 32 * sc;
      const oy = (0.5 - ptrRef.current.sy) * 24 * sc;

      ctx.save();
      ctx.translate(cx + ox, cy + oy);
      ctx.scale(sc, sc);
      ctx.fillStyle = "#ffe0c4";
      ctx.strokeStyle = "#0e0e0e";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-84, -84, 168, 178, 76);
      ctx.fill();
      ctx.stroke();

      const blink = Math.sin(t * 2.2) > 0.96 ? 0.15 : 1;
      [-32, 32].forEach((ex) => {
        ctx.fillStyle = "#0e0e0e";
        ctx.beginPath();
        ctx.ellipse(ex, -4, 9, 18 * blink, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f692ff";
        ctx.lineWidth = 4;
        ctx.strokeRect(ex - 22, -20, 44, 32);
      });

      ctx.strokeStyle = "#0e0e0e";
      ctx.fillStyle = "#ff0b36";
      ctx.lineWidth = 6;
      ctx.beginPath();
      const ex = exprRef.current;
      if (ex === "laugh") {
        ctx.arc(0, 38, 26, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (ex === "wow") {
        ctx.ellipse(0, 46, 14, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (ex === "meh") {
        ctx.moveTo(-20, 46);
        ctx.lineTo(20, 40);
        ctx.stroke();
      } else if (ex === "pout") {
        ctx.arc(0, 58, 18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      } else {
        ctx.arc(0, 40, 20, 0.2 * Math.PI, 0.8 * Math.PI);
        ctx.stroke();
      }
      ctx.restore();
    };

    const onMove = (e: PointerEvent) => {
      const r = glCanvas.getBoundingClientRect();
      ptrRef.current.tx = (e.clientX - r.left) / r.width;
      ptrRef.current.ty = (e.clientY - r.top) / r.height;
    };
    const onDown = () => {
      jawRef.current = 1;
      const order: Expression[] = ["default", "laugh", "wow", "meh", "pout"];
      setExpr((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    };
    glCanvas.addEventListener("pointermove", onMove);
    glCanvas.addEventListener("pointerdown", onDown);

    let raf = 0;
    const render = (now: number) => {
      const w = Math.max(1, glCanvas.clientWidth);
      const h = Math.max(1, glCanvas.clientHeight);
      if (glCanvas.width !== w || glCanvas.height !== h) {
        glCanvas.width = w;
        glCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const p = ptrRef.current;
      p.sx += (p.tx - p.sx) * 0.15;
      p.sy += (p.ty - p.sy) * 0.15;
      const spd = Math.hypot(p.sx - p.lx, p.sy - p.ly);
      p.lx = p.sx;
      p.ly = p.sy;
      jawRef.current *= 0.88;

      fCtx.fillStyle = "rgba(0,0,0,0.06)";
      fCtx.fillRect(0, 0, 200, 112);
      if (spd > 0.002) {
        const rad = 14 + Math.min(28, spd * 420);
        const gr = fCtx.createRadialGradient(p.sx * 200, p.sy * 112, 2, p.sx * 200, p.sy * 112, rad);
        gr.addColorStop(0, "rgba(255,255,255,0.9)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        fCtx.fillStyle = gr;
        fCtx.beginPath();
        fCtx.arc(p.sx * 200, p.sy * 112, rad, 0, Math.PI * 2);
        fCtx.fill();
      }

      drawSkull(w, h, now / 1000);
      drawAdrien(w, h, now / 1000);

      const A = modeRef.current ? skullC : adrienC;
      const B = modeRef.current ? adrienC : skullC;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tA);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, A);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tB);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, B);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, tF);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, flowC);
      gl.uniform2f(gl.getUniformLocation(pr, "uRes"), w, h);
      gl.uniform1f(gl.getUniformLocation(pr, "uTime"), now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      glCanvas.removeEventListener("pointermove", onMove);
      glCanvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-[#ff0b36] select-none border border-black/15">
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
        <button
          onClick={() => setSkullMode((m) => !m)}
          className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-black text-white text-xs font-mono font-bold border border-white/20 hover:scale-105 transition-transform cursor-pointer"
        >
          {skullMode ? "PRIMARY: SKULL INTRO" : "PRIMARY: ADRIEN PUPPET"}
        </button>

        <div className="pointer-events-auto flex gap-1 bg-black/80 px-2 py-1 rounded-full">
          {(["default", "laugh", "wow", "meh", "pout"] as const).map((ex) => (
            <button
              key={ex}
              onClick={() => {
                setSkullMode(false);
                setExpr(ex);
              }}
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase cursor-pointer ${
                expr === ex ? "bg-[#ff0b36] text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[11px] font-mono text-white/85 pointer-events-none">
        <span>SWIPE TO REVEAL OPPOSITE SCENE VIA MOSAIC FLOW</span>
        <span>CLICK FACE FOR JAW / EXPRESSION</span>
      </div>
    </div>
  );
}
