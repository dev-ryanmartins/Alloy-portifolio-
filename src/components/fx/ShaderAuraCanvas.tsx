import { useEffect, useRef, useState } from 'react';
import { ShaderMode } from '../../data/graphicsFxConfig';

interface ShaderAuraCanvasProps {
  mode: ShaderMode;
  colorPrimary: string;
  colorSecondary: string;
  size: number;
  mouseNorm?: { x: number; y: number };
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [0.96, 0.82, 0.38];
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform float u_mode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = mat2(0.8, -0.6, 0.6, 0.8) * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (v_uv - 0.5) * 2.0;
    float dist = length(uv);
    float angle = atan(uv.y, uv.x);

    // Concentric torus bevel mask around frame perimeter
    float ringBand = exp(-pow((dist - 0.76) / 0.13, 2.0));
    float innerRim = exp(-pow((dist - 0.64) / 0.045, 2.0)) * 0.45;
    float innerHalo = exp(-pow(dist / 0.74, 2.0)) * 0.24;

    float speed = u_mode == 1.0 ? 3.1 : (u_mode == 2.0 ? 0.95 : 1.55);
    float t = u_time * speed;

    // Domain-warped FBM caustics along radial coordinates
    vec2 warp = vec2(cos(angle * 2.0 + t * 0.38), sin(angle * 2.0 - t * 0.34)) * 1.45;
    float q = fbm(uv * 2.8 + warp + vec2(t * 0.22, -t * 0.19));
    float n = fbm(uv * 3.4 + vec2(q * 1.4) - vec2(t * 0.16, t * 0.24));

    // Dynamic energy / plasma ribbons orbiting bezel
    float arcFreq = u_mode == 1.0 ? 7.0 : (u_mode == 3.0 ? 5.0 : 4.0);
    float arcWave = 0.5 + 0.5 * sin(angle * arcFreq - t * 2.6 + n * 4.8);
    float crispArc = pow(arcWave, u_mode == 1.0 ? 5.2 : 3.2);

    // Synthetic 3D torus surface normal for Blinn-Phong & Schlick Fresnel
    float ringLocal = clamp((dist - 0.62) / 0.34, -1.0, 1.0);
    vec2 radialDir = normalize(uv + vec2(0.0001));
    vec3 N = normalize(vec3(radialDir * ringLocal * 0.85, sqrt(max(0.04, 1.0 - ringLocal * ringLocal * 0.6))));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec2 mOffset = (u_mouse - vec2(0.5)) * 2.0;
    vec3 L = normalize(vec3(mOffset.x * 1.1, mOffset.y * 1.1, 0.85));
    vec3 H = normalize(L + V);

    float ndoth = max(0.0, dot(N, H));
    float spec = pow(ndoth, 18.0) * (ringBand + innerRim * 0.8);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 3.2) * ringBand;

    // Subtle spectral dispersion along outer bevel edge for cosmic/solar/arcane
    vec3 dispCol = vec3(
      0.5 + 0.5 * sin(angle * 2.0 + t + 0.0),
      0.5 + 0.5 * sin(angle * 2.0 + t + 2.09),
      0.5 + 0.5 * sin(angle * 2.0 + t + 4.18)
    );
    float dispWeight = (u_mode == 3.0 || u_mode == 4.0) ? 0.26 : 0.08;

    vec3 plasmaCol = mix(u_colorA, u_colorB, smoothstep(0.24, 0.8, n));
    plasmaCol = mix(plasmaCol, dispCol, dispWeight * crispArc);

    vec3 specularCol = mix(vec3(1.0, 0.96, 0.86), u_colorA, 0.25);
    vec3 finalCol =
      plasmaCol * (ringBand * (0.52 + 0.92 * crispArc) + innerHalo + innerRim * 0.6) +
      specularCol * (spec * 0.88 + fresnel * 0.42);

    float alpha = clamp(
      ringBand * (0.4 + 0.56 * n + 0.42 * crispArc) +
      spec * 0.48 +
      fresnel * 0.35 +
      innerHalo * 0.45 +
      innerRim * 0.32,
      0.0,
      0.94
    );
    alpha *= smoothstep(1.0, 0.84, dist);

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

function modeToUniform(mode: ShaderMode): number {
  switch (mode) {
    case 'solar':
      return 0.0;
    case 'electric':
      return 1.0;
    case 'void':
      return 2.0;
    case 'cosmic':
      return 3.0;
    case 'arcane':
      return 4.0;
  }
}

export function ShaderAuraCanvas({
  mode,
  colorPrimary,
  colorSecondary,
  size,
  mouseNorm = { x: 0.5, y: 0.5 },
  className = '',
}: ShaderAuraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef(mouseNorm);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    mouseRef.current = mouseNorm;
  }, [mouseNorm]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setSupported(false);
      return;
    }

    const compileShader = (type: number, source: string) => {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setSupported(false);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setSupported(false);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const colALoc = gl.getUniformLocation(program, 'u_colorA');
    const colBLoc = gl.getUniformLocation(program, 'u_colorB');
    const modeLoc = gl.getUniformLocation(program, 'u_mode');

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    const [r1, g1, b1] = hexToRgb(colorPrimary);
    const [r2, g2, b2] = hexToRgb(colorSecondary);
    const modeVal = modeToUniform(mode);

    let rafId = 0;
    let isVisible = true;
    const start = performance.now();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(canvas);

    const drawFrame = (now: number) => {
      if (!gl) return;
      if (isVisible) {
        const elapsed = prefersReduced ? 0.8 : (now - start) / 1000;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(program);
        gl.enableVertexAttribArray(posLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.uniform1f(timeLoc, elapsed);
        gl.uniform2f(mouseLoc, mouseRef.current.x, 1.0 - mouseRef.current.y);
        gl.uniform3f(colALoc, r1, g1, b1);
        gl.uniform3f(colBLoc, r2, g2, b2);
        gl.uniform1f(modeLoc, modeVal);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      if (gl) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, [mode, colorPrimary, colorSecondary, size]);

  if (!supported) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
