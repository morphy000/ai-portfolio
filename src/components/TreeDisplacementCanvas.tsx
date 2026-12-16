"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

/**
 * Full-page fixed WebGL stage:
 * - Crisp silhouette of the solitary tree with zero ghosting artifacts
 * - Narrow, collimated side-angled solar beam streaming from upper-left across the canopy
 * - Subtle organic wind sway anchored at the roots
 * - 3-layer deep floating dust & foreground bokeh motes catching light strictly inside the solar shaft
 * - Scroll-driven camera gliding Crown -> Trunk -> Roots + Grid Displacement reveal & branch bursts
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform sampler2D u_tex;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;         // normalized [0..1] viewport (top-left origin)
  uniform float u_mouseEnergy;  // 0..1 smoothed pointer activity
  uniform float u_texReady;
  uniform float u_reduced;

  // Scroll-driven camera state
  uniform float u_zoom;
  uniform vec2 u_screenCenter;
  uniform vec2 u_texFocus;
  uniform float u_brightness;
  uniform float u_depth;        // 0..4 scroll depth
  uniform float u_scrollBurst;

  // Directed node-click burst on canopy
  uniform vec2 u_burstPos;
  uniform float u_burstEnergy;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
      mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float sampleTreeLum(vec2 uv) {
    if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.01 || uv.y > 0.99) return 0.0;
    vec3 c = texture2D(u_tex, vec2(uv.x, 1.0 - uv.y)).rgb;
    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    float edgeFade = smoothstep(0.01, 0.10, uv.x) * smoothstep(0.01, 0.10, 1.0 - uv.x)
                   * smoothstep(0.01, 0.10, uv.y) * smoothstep(0.01, 0.10, 1.0 - uv.y);
    return smoothstep(0.04, 0.96, lum) * edgeFade;
  }

  // Evaluates narrow collimated solar shaft intensity at any aspect-corrected screen point
  float evalSolarBeam(vec2 pt, vec2 origin, vec2 dir, vec2 perp, float tAnim) {
    vec2 v = pt - origin;
    float along = dot(v, dir);
    if (along <= 0.0) return 0.0;
    float side = dot(v, perp);

    // Narrow sunbeam starting tight on the left side and gently widening as it crosses the tree
    float halfWidth = 0.055 + along * 0.125;
    float coreMask = exp(-(side * side) / (2.0 * halfWidth * halfWidth * 0.42));
    float softPenumbra = exp(-(side * side) / (2.0 * halfWidth * halfWidth * 1.45)) * 0.34;

    // Subtle organic internal solar rays (smooth, never broken/blocky)
    float uCross = side / max(halfWidth, 0.001);
    float rayMod = 0.72
      + 0.18 * sin(uCross * 5.2 + tAnim * 0.28)
      + 0.12 * sin(uCross * 10.5 - tAnim * 0.18 + vnoise(vec2(uCross * 2.0, along * 1.5)) * 1.4);

    // Longitudinal reach: crisp entry from the left aperture, smooth fade past the trunk
    float entry = smoothstep(0.0, 0.22, along);
    float reach = exp(-along * 0.78);
    float breath = 0.93 + 0.07 * sin(tAnim * 0.85);

    return (coreMask * rayMod + softPenumbra) * entry * reach * breath;
  }

  void main() {
    // Deep subterranean obsidian backdrop
    vec3 bg = vec3(0.026, 0.026, 0.032);

    float minDim = min(u_resolution.x, u_resolution.y);
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    float treeScale = minDim * u_zoom;
    vec2 fragPx = v_uv * u_resolution;
    vec2 aspectUv = vec2(v_uv.x * aspect, v_uv.y);
    float tAnim = u_time * (1.0 - u_reduced);

    // Subtle cursor parallax
    vec2 parallax = (u_mouse - 0.5) * 14.0 * (1.0 - u_reduced);
    vec2 centerPx = u_screenCenter * u_resolution + vec2(parallax.x, -parallax.y * 0.7);
    vec2 tuv = (fragPx - centerPx) / treeScale + u_texFocus;

    // --- 1. Narrow Side-Angled Solar Shaft (entering from upper-left side across the tree) ---
    vec2 beamOrigin = vec2(
      -0.14 * aspect,
      1.04 + (0.5 - u_mouse.y) * 0.07 * (1.0 - u_reduced)
    );
    // Aim straight through the center-upper canopy toward bottom-right (~36 deg diagonal)
    vec2 aimTarget = vec2(
      0.56 * aspect + (u_mouse.x - 0.5) * 0.12 * (1.0 - u_reduced),
      0.46
    );
    vec2 beamDir = normalize(aimTarget - beamOrigin);
    vec2 beamPerp = vec2(-beamDir.y, beamDir.x);

    float solarRaw = evalSolarBeam(aspectUv, beamOrigin, beamDir, beamPerp, tAnim);

    // Subtle warm-neutral solar tint (almost monochrome, slightly sunlit silver-ivory)
    vec3 sunTint = vec3(1.0, 0.985, 0.955);

    // Gently lower beam visibility deep in the roots so lower text stays ultra-legible
    float grottoFade = mix(1.0, 0.36, clamp(u_depth / 3.4, 0.0, 1.0));

    // Cave edge vignette keeps outer margins dark and moody
    float vignette = smoothstep(1.22, 0.28, length((v_uv - vec2(0.5, 0.54)) * vec2(1.18, 1.0)));
    vec3 col = bg * (0.76 + 0.24 * vignette);

    // Back-layer volumetric sunlight column behind the tree
    col += sunTint * (solarRaw * 0.24 * grottoFade);

    if (u_texReady < 0.5) {
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      return;
    }

    // --- 2. Organic Wind Sway (roots anchored, canopy breathes) ---
    float windMask = smoothstep(0.30, 0.84, tuv.y);
    float gust = sin(tAnim * 0.85 + tuv.y * 2.2) * 0.55 + sin(tAnim * 1.55 + tuv.x * 3.8 - tuv.y * 1.4) * 0.45;
    float leafFlutter = (vnoise(vec2(tuv.x * 7.5 - tAnim * 0.9, tuv.y * 6.5 + tAnim * 0.45)) - 0.5) * 2.0;
    vec2 windOffset = vec2(
      (gust * 0.0046 + leafFlutter * 0.0024) * windMask,
      (leafFlutter * 0.0012 + cos(tAnim * 1.1 + tuv.x * 4.0) * 0.0009) * windMask
    ) * (1.0 - u_reduced);
    vec2 windUv = tuv + windOffset;

    if (u_reduced > 0.5) {
      float lum = sampleTreeLum(tuv) * u_brightness;
      col = max(col, bg + sunTint * lum * (0.78 + solarRaw * 0.55));
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      return;
    }

    // --- 3. Grid Displacement Envelopes ---
    float reveal = pow(1.0 - smoothstep(0.0, 2.15, u_time), 1.75);

    float cycle = mod(max(0.0, u_time - 2.4), 5.8);
    float burstWave = smoothstep(0.8, 1.45, cycle) * (1.0 - smoothstep(1.65, 2.65, cycle));
    float upperMask = smoothstep(0.38, 0.78, tuv.y);
    float crownPulse = burstWave * upperMask * 0.65;

    float scrollBand = smoothstep(0.0, 1.0, vnoise(vec2(tuv.y * 4.5 - u_time * 1.6, tuv.x * 2.0)));
    float scrollWave = u_scrollBurst * (0.35 + 0.65 * scrollBand) * 0.62;

    vec2 mousePx = vec2(u_mouse.x * u_resolution.x, (1.0 - u_mouse.y) * u_resolution.y);
    float dMouse = length(fragPx - mousePx) / minDim;
    float cursorMask = smoothstep(0.24, 0.02, dMouse) * u_mouseEnergy * 0.90;

    vec2 burstPx = vec2(u_burstPos.x * u_resolution.x, (1.0 - u_burstPos.y) * u_resolution.y);
    float dBurst = length(fragPx - burstPx) / minDim;
    float clickBurst = smoothstep(0.36, 0.02, dBurst) * u_burstEnergy * 1.05;

    float totalIntensity = clamp(
      reveal * 1.15 + crownPulse + scrollWave + cursorMask + clickBurst,
      0.0,
      1.0
    );

    float qTimeCoarse = floor(u_time * 8.0);
    float qTimeMid    = floor(u_time * 13.0);
    float qTimeFine   = floor(u_time * 18.0);

    vec2 gridA = vec2(12.0, 13.0);
    vec2 cellA = floor(tuv * gridA);
    vec2 rndA = hash22(cellA + vec2(qTimeCoarse * 0.37, 1.7));
    float fieldA = vnoise(cellA * 0.42 + vec2(u_time * 0.65, -u_time * 0.35));
    float activeA = step(1.0 - totalIntensity * 0.74, mix(rndA.x, fieldA, 0.45));

    vec2 gridB = vec2(15.0, 32.0);
    vec2 cellB = floor(tuv * gridB);
    vec2 rndB = hash22(cellB + vec2(qTimeMid * 0.53, 9.2));
    float activeB = step(1.0 - totalIntensity * 0.66, rndB.x);

    vec2 gridC = vec2(34.0, 64.0);
    vec2 cellC = floor(tuv * gridC);
    vec2 rndC = hash22(cellC + vec2(qTimeFine * 0.71, 4.1));
    float activeC = step(1.0 - totalIntensity * 0.54, rndC.x);

    vec2 disp = vec2(0.0);
    disp += activeA * (rndA - 0.5) * vec2(0.15, 0.08) * totalIntensity;
    disp += activeB * (rndB - 0.5) * vec2(0.105, 0.03) * totalIntensity;
    disp += activeC * (rndC - 0.5) * vec2(0.052, 0.014) * totalIntensity;

    float rootZone = smoothstep(0.32, 0.14, tuv.y);
    disp.x += rootZone * activeC * (rndC.y - 0.5) * 0.11 * max(reveal, u_scrollBurst * 0.6);

    vec2 sampleUv = windUv + disp;
    float blockEnergy = clamp(activeA * 0.55 + activeB * 0.45 + activeC * 0.3, 0.0, 1.0) * totalIntensity;

    float voidMask = 1.0;
    float shatterDrive = max(reveal, clickBurst * 0.55);
    if (shatterDrive > 0.25) {
      float cutoutChance = hash12(cellA + vec2(qTimeCoarse * 0.19, 17.3));
      if (cutoutChance < shatterDrive * 0.34) {
        voidMask = 0.0;
      }
    }

    // --- 4. Crisp Tree Lit Directly by the Narrow Side Solar Shaft (ZERO ghosting!) ---
    float caShift = 0.0004 + blockEnergy * 0.0018;
    float r = sampleTreeLum(sampleUv + vec2(caShift, 0.0));
    float g = sampleTreeLum(sampleUv);
    float b = sampleTreeLum(sampleUv - vec2(caShift, 0.0));

    float bloom = 0.0;
    bloom += sampleTreeLum(sampleUv + vec2( 0.007,  0.007));
    bloom += sampleTreeLum(sampleUv + vec2(-0.007,  0.007));
    bloom += sampleTreeLum(sampleUv + vec2( 0.007, -0.007));
    bloom += sampleTreeLum(sampleUv + vec2(-0.007, -0.007));
    bloom *= 0.25;
    float halation = smoothstep(0.45, 1.0, bloom) * 0.22;

    // Dramatic sunlit contrast: foliage inside the narrow beam glows bright sunlit silver-white,
    // while shadowed right/bottom sides stay deeper and sculptural
    float sunLit = 0.56 + solarRaw * 1.18;
    vec3 treeCol = (vec3(r, g, b) * sunTint * sunLit + sunTint * halation * (0.45 + solarRaw * 1.1)) * voidMask;
    float cellEdgeB = step(0.955, fract(tuv.y * gridB.y)) * activeB * totalIntensity * g * 0.22;
    treeCol += vec3(cellEdgeB);

    treeCol *= u_brightness;

    // Gentle bottom hero calm for headline readability
    float heroCalm = clamp(1.0 - u_depth, 0.0, 1.0);
    float bottomCalm = mix(0.72, 1.0, smoothstep(0.0, 0.25, v_uv.y));
    treeCol *= mix(1.0, bottomCalm, heroCalm);

    // Clean silhouette composite + gentle front atmospheric beam crossing in front of the canopy
    col = max(col, bg + treeCol * 0.96);
    col += sunTint * (solarRaw * 0.14 * grottoFade);

    // --- 5. Deep 3-Layer Floating Dust & Bokeh Motes Illuminated Strictly Inside the Sunbeam ---
    float dustAccum = 0.0;
    for (int i = 0; i < 42; i++) {
      float fi = float(i);
      vec2 seed = hash22(vec2(fi * 1.43 + 2.7, fi * 3.17 + 5.9));

      float isNear = step(0.78, seed.y);
      float depthLayer = mix(0.22, 1.0, pow(seed.y, 1.3));

      // Gentle breeze drift across the sunbeam + depth scroll parallax
      float speedX = 0.007 + 0.015 * depthLayer;
      float speedY = 0.003 + 0.007 * depthLayer;
      float swayX = sin(tAnim * (0.38 + seed.x * 0.65) + fi * 1.3) * (0.012 + 0.020 * depthLayer);
      float swayY = cos(tAnim * (0.32 + seed.y * 0.55) + fi * 1.9) * (0.010 + 0.016 * depthLayer);

      float mx = fract(seed.x + tAnim * speedX + swayX + (u_mouse.x - 0.5) * 0.025 * depthLayer);
      float my = fract(seed.y - tAnim * speedY + swayY + u_depth * 0.16 * depthLayer);

      vec2 motePos = vec2(mx * aspect, my);
      float dMote = length(aspectUv - motePos);

      // Evaluate exact narrow solar shaft intensity at this mote's position
      float moteInBeam = evalSolarBeam(motePos, beamOrigin, beamDir, beamPerp, tAnim);

      float radius = mix(0.0013, 0.0038, depthLayer) + isNear * 0.0062;
      float softness = mix(0.0012, 0.0035, depthLayer) + isNear * 0.0090;
      float shape = smoothstep(radius + softness, radius * 0.15, dMote);
      float coreSpark = (1.0 - isNear) * smoothstep(radius * 0.85, 0.0, dMote) * 0.55;

      float twinkle = 0.55 + 0.45 * sin(tAnim * (1.1 + seed.x * 2.0) + fi * 3.7);
      // Motes shine vividly inside the narrow sunbeam and nearly vanish in the surrounding dark
      float beamCatch = 0.02 + 2.85 * pow(moteInBeam, 0.85);
      float layerAlpha = mix(0.44, 0.20, isNear);

      dustAccum += (shape + coreSpark) * layerAlpha * twinkle * beamCatch;
    }

    col += sunTint * (dustAccum * grottoFade);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

interface CamKeyframe {
  zoom: number;
  screenX: number;
  screenY: number;
  focusX: number;
  focusY: number;
  brightness: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function getCameraTarget(depth: number, isDesktop: boolean): CamKeyframe {
  const keys: CamKeyframe[] = [
    // 0: Hero — monumental whole tree under narrow side solar shaft
    {
      zoom: isDesktop ? 1.24 : 1.12,
      screenX: 0.5,
      screenY: isDesktop ? 0.55 : 0.58,
      focusX: 0.5,
      focusY: 0.5,
      brightness: 1.0,
    },
    // 1: Crown (#systems) — zoom into leafy crown shifted left behind interactive nodes
    {
      zoom: isDesktop ? 1.66 : 1.38,
      screenX: isDesktop ? 0.27 : 0.5,
      screenY: isDesktop ? 0.52 : 0.54,
      focusX: 0.49,
      focusY: 0.65,
      brightness: isDesktop ? 0.86 : 0.45,
    },
    // 2: Trunk (#scope) — glide along central trunk with cards flanking left & right
    {
      zoom: isDesktop ? 1.92 : 1.5,
      screenX: 0.5,
      screenY: 0.5,
      focusX: 0.5,
      focusY: 0.41,
      brightness: isDesktop ? 0.78 : 0.4,
    },
    // 3: Roots (#experience) — descend into sprawling root network
    {
      zoom: isDesktop ? 1.68 : 1.4,
      screenX: 0.5,
      screenY: 0.5,
      focusX: 0.5,
      focusY: 0.23,
      brightness: 0.52,
    },
    // 4: Deep Roots (#contact) — quiet subterranean resolve
    {
      zoom: isDesktop ? 1.48 : 1.26,
      screenX: 0.5,
      screenY: 0.52,
      focusX: 0.5,
      focusY: 0.2,
      brightness: 0.38,
    },
  ];

  const clamped = Math.max(0, Math.min(keys.length - 1, depth));
  const idx = Math.floor(clamped);
  const next = Math.min(keys.length - 1, idx + 1);
  const t = smoothstep(clamped - idx);

  const a = keys[idx];
  const b = keys[next];
  return {
    zoom: lerp(a.zoom, b.zoom, t),
    screenX: lerp(a.screenX, b.screenX, t),
    screenY: lerp(a.screenY, b.screenY, t),
    focusX: lerp(a.focusX, b.focusX, t),
    focusY: lerp(a.focusY, b.focusY, t),
    brightness: lerp(a.brightness, b.brightness, t),
  };
}

export function TreeDisplacementCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMouseEnergy = gl.getUniformLocation(program, "u_mouseEnergy");
    const uTexReady = gl.getUniformLocation(program, "u_texReady");
    const uReduced = gl.getUniformLocation(program, "u_reduced");
    const uTex = gl.getUniformLocation(program, "u_tex");

    const uZoom = gl.getUniformLocation(program, "u_zoom");
    const uScreenCenter = gl.getUniformLocation(program, "u_screenCenter");
    const uTexFocus = gl.getUniformLocation(program, "u_texFocus");
    const uBrightness = gl.getUniformLocation(program, "u_brightness");
    const uDepth = gl.getUniformLocation(program, "u_depth");
    const uScrollBurst = gl.getUniformLocation(program, "u_scrollBurst");
    const uBurstPos = gl.getUniformLocation(program, "u_burstPos");
    const uBurstEnergy = gl.getUniformLocation(program, "u_burstEnergy");

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([7, 7, 9, 255])
    );
    gl.uniform1i(uTex, 0);

    let texReady = 0;
    let startTime = performance.now();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texReady = 1;
      startTime = performance.now();
    };
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    img.src = `${basePath}/hero-tree.png`;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pointer = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      energy: 0,
      targetEnergy: 0,
      lastMove: 0,
    };

    const burst = { x: 0.28, y: 0.45, energy: 0 };

    const sectionIds = ["top", "systems", "scope", "experience", "contact"];
    const computeScrollDepth = (): number => {
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const centers: number[] = [];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) {
          centers.push(centers.length * vh);
          continue;
        }
        const rect = el.getBoundingClientRect();
        const topDoc = rect.top + scrollY;
        centers.push(id === "top" ? 0 : Math.max(0, topDoc - vh * 0.14));
      }

      if (scrollY <= centers[0]) return 0;
      const lastIdx = centers.length - 1;
      if (scrollY >= centers[lastIdx]) return lastIdx;

      for (let i = 0; i < lastIdx; i++) {
        const a = centers[i];
        const b = centers[i + 1];
        if (scrollY >= a && scrollY <= b) {
          const span = Math.max(1, b - a);
          return i + (scrollY - a) / span;
        }
      }
      return 0;
    };

    const initialDesktop = window.innerWidth >= 1024;
    let smoothDepth = computeScrollDepth();
    const cam: CamKeyframe = getCameraTarget(smoothDepth, initialDesktop);
    let lastScrollY = window.scrollY;
    let lastZone = Math.round(smoothDepth);
    let scrollBurst = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      const speed = Math.hypot(nx - pointer.tx, ny - pointer.ty);
      pointer.tx = nx;
      pointer.ty = ny;
      pointer.targetEnergy = Math.min(1, pointer.targetEnergy + 0.3 + speed * 4.2);
      pointer.lastMove = performance.now();
    };

    const onPointerLeave = () => {
      pointer.targetEnergy = 0;
    };

    const onTreeBurst = (e: Event) => {
      const ce = e as CustomEvent<{ x?: number; y?: number }>;
      if (ce.detail && typeof ce.detail.x === "number" && typeof ce.detail.y === "number") {
        burst.x = ce.detail.x;
        burst.y = ce.detail.y;
      } else {
        burst.x = 0.28;
        burst.y = 0.48;
      }
      burst.energy = 1.0;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("tree:burst", onTreeBurst);

    let rafId = 0;
    const render = (now: number) => {
      if (now - pointer.lastMove > 140) {
        pointer.targetEnergy *= 0.92;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.energy += (pointer.targetEnergy - pointer.energy) * 0.1;

      burst.energy *= 0.91;
      if (burst.energy < 0.005) burst.energy = 0;

      const depth = computeScrollDepth();
      const target = getCameraTarget(depth, window.innerWidth >= 1024);
      const camLerp = prefersReduced ? 0.35 : 0.075;
      smoothDepth += (depth - smoothDepth) * camLerp;
      cam.zoom += (target.zoom - cam.zoom) * camLerp;
      cam.screenX += (target.screenX - cam.screenX) * camLerp;
      cam.screenY += (target.screenY - cam.screenY) * camLerp;
      cam.focusX += (target.focusX - cam.focusX) * camLerp;
      cam.focusY += (target.focusY - cam.focusY) * camLerp;
      cam.brightness += (target.brightness - cam.brightness) * camLerp;

      const curScrollY = window.scrollY;
      const scrollDelta = Math.abs(curScrollY - lastScrollY);
      lastScrollY = curScrollY;

      const curZone = Math.round(depth);
      if (curZone !== lastZone) {
        lastZone = curZone;
        scrollBurst = Math.min(1, scrollBurst + 0.72);
      }
      if (scrollDelta > 4) {
        scrollBurst = Math.min(1, scrollBurst + Math.min(0.28, scrollDelta / 220));
      }
      scrollBurst *= 0.91;
      if (scrollBurst < 0.004) scrollBurst = 0;

      const elapsed = (now - startTime) * 0.001;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, pointer.x, pointer.y);
      gl.uniform1f(uMouseEnergy, pointer.energy);
      gl.uniform1f(uTexReady, texReady);
      gl.uniform1f(uReduced, prefersReduced ? 1.0 : 0.0);

      gl.uniform1f(uZoom, cam.zoom);
      gl.uniform2f(uScreenCenter, cam.screenX, cam.screenY);
      gl.uniform2f(uTexFocus, cam.focusX, cam.focusY);
      gl.uniform1f(uBrightness, cam.brightness);
      gl.uniform1f(uDepth, smoothDepth);
      gl.uniform1f(uScrollBurst, scrollBurst);
      gl.uniform2f(uBurstPos, burst.x, burst.y);
      gl.uniform1f(uBurstEnergy, burst.energy);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("tree:burst", onTreeBurst);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center bg-[#09090b]"
      >
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero-tree.png`}
          alt=""
          className="h-[85vh] w-auto object-contain opacity-85 mix-blend-lighten"
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
