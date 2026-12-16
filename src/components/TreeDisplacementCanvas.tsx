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
 * Multi-scale Block Grid UV Displacement shader inspired by Artemiy Galutskiy's
 * "Grid Displacement Effect", fused with monochrome HUD orbital reticles.
 *
 * Timeline:
 *  - 0.0s -> 2.1s: Full-silhouette mosaic shatter coalescing into crisp tree
 *  - Calm hold + periodic localized upper-canopy glitch bursts (5.2s cycle)
 *  - Interactive pointer proximity displacement + subtle edge RGB split
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform sampler2D u_tex;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;        // normalized [0..1] in viewport
  uniform float u_mouseEnergy; // 0..1 smoothed cursor activity
  uniform float u_texReady;
  uniform float u_reduced;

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

  // Smooth value noise for organic pulse envelopes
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

  // Sample tree image with clean pitch-black out-of-bounds clamp
  float sampleTreeLum(vec2 uv) {
    if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.01 || uv.y > 0.99) return 0.0;
    vec3 c = texture2D(u_tex, vec2(uv.x, 1.0 - uv.y)).rgb;
    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    // Soft radial vignette inside square frame to guarantee zero box seam
    float edgeFade = smoothstep(0.01, 0.11, uv.x) * smoothstep(0.01, 0.11, 1.0 - uv.x)
                   * smoothstep(0.01, 0.11, uv.y) * smoothstep(0.01, 0.11, 1.0 - uv.y);
    // Crush near-black compression floor cleanly to pure 0
    lum = smoothstep(0.04, 0.96, lum) * edgeFade;
    return lum;
  }

  void main() {
    vec3 bg = vec3(0.0353, 0.0353, 0.0431); // #09090b obsidian

    // Map viewport coordinates into a centered square frame for the tree
    float minDim = min(u_resolution.x, u_resolution.y);
    float treeScale = minDim * 0.90;
    vec2 centerPx = vec2(u_resolution.x * 0.5, u_resolution.y * 0.57);
    vec2 fragPx = v_uv * u_resolution;

    // Subtle parallax toward cursor
    vec2 mouseOffset = (u_mouse - 0.5) * 14.0 * (1.0 - u_reduced);
    vec2 localCenter = centerPx + vec2(mouseOffset.x, -mouseOffset.y * 0.7);
    vec2 tuv = (fragPx - localCenter) / treeScale + 0.5;

    // --- Subtle Solvana concentric HUD orbital rings behind tree ---
    vec2 rel = (fragPx - localCenter) / (minDim * 0.27);
    float distR = length(rel);
    float ringMask = 0.0;
    float pxWidth = 1.15 / (minDim * 0.27);
    ringMask += smoothstep(pxWidth, 0.0, abs(distR - 0.78)) * 0.075;
    ringMask += smoothstep(pxWidth, 0.0, abs(distR - 1.14)) * 0.065;
    ringMask += smoothstep(pxWidth, 0.0, abs(distR - 1.52)) * 0.05;

    // Rotating precision arc on mid ring
    float ang = atan(rel.y, rel.x) - u_time * 0.06 * (1.0 - u_reduced);
    float arc1 = smoothstep(0.55, 0.52, abs(mod(ang + 3.14159, 6.28318) - 1.0));
    ringMask += smoothstep(pxWidth * 1.1, 0.0, abs(distR - 1.14)) * arc1 * 0.16;

    // Soft monochrome studio aura behind canopy
    float aura = exp(-distR * distR * 0.72) * 0.11;
    vec3 col = bg + vec3(aura) + vec3(ringMask);

    if (u_texReady < 0.5) {
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    if (u_reduced > 0.5) {
      float lum = sampleTreeLum(tuv);
      col += vec3(lum * 0.96);
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    // --- 1. Timeline Intensity Envelopes ---
    // Initial dramatic shatter-to-clean reveal (0.0s -> 2.1s)
    float reveal = pow(1.0 - smoothstep(0.0, 2.15, u_time), 1.75);

    // Periodic localized upper-canopy bursts (matches 3.7s-5.5s & 8.7s-9.6s cadence)
    float cycle = mod(max(0.0, u_time - 2.3), 5.6);
    float burstWave = smoothstep(0.7, 1.35, cycle) * (1.0 - smoothstep(1.55, 2.55, cycle));

    // Upper-crown + outer-canopy mask so trunk/roots stay anchored during idle bursts
    float upperMask = smoothstep(0.36, 0.76, tuv.y);
    float outerRim = smoothstep(0.14, 0.42, length(tuv - vec2(0.5, 0.56)));
    float crownPulse = burstWave * clamp(upperMask * 0.85 + outerRim * upperMask * 0.45, 0.0, 1.0);

    // Interactive cursor proximity displacement
    vec2 mousePx = vec2(u_mouse.x * u_resolution.x, (1.0 - u_mouse.y) * u_resolution.y);
    vec2 mouseTuv = (mousePx - localCenter) / treeScale + 0.5;
    float dMouse = length(tuv - mouseTuv);
    float cursorMask = smoothstep(0.30, 0.03, dMouse) * u_mouseEnergy * 0.95;

    float totalIntensity = clamp(reveal * 1.15 + crownPulse * 0.72 + cursorMask, 0.0, 1.0);

    // Quantized time step for crisp motion-design frame cadence (~12–15 fps glitch steps)
    float qTimeCoarse = floor(u_time * 8.0);
    float qTimeMid    = floor(u_time * 13.0);
    float qTimeFine   = floor(u_time * 18.0);

    // --- 2. Multi-Scale Axis-Aligned Grid Cells (3 Octaves) ---
    // Octave A: Coarse square/rect blocks (large canopy cutouts & shifts)
    vec2 gridA = vec2(12.0, 13.0);
    vec2 cellA = floor(tuv * gridA);
    vec2 rndA = hash22(cellA + vec2(qTimeCoarse * 0.37, 1.7));
    float fieldA = vnoise(cellA * 0.42 + vec2(u_time * 0.65, -u_time * 0.35));
    float activeA = step(1.0 - totalIntensity * 0.76, mix(rndA.x, fieldA, 0.45));

    // Octave B: Wide horizontal slices (signature stepped canopy & trunk bands)
    vec2 gridB = vec2(15.0, 32.0);
    vec2 cellB = floor(tuv * gridB);
    vec2 rndB = hash22(cellB + vec2(qTimeMid * 0.53, 9.2));
    float activeB = step(1.0 - totalIntensity * 0.68, rndB.x);

    // Octave C: Fine sub-blocks & thin horizontal root/rim streaks
    vec2 gridC = vec2(34.0, 64.0);
    vec2 cellC = floor(tuv * gridC);
    vec2 rndC = hash22(cellC + vec2(qTimeFine * 0.71, 4.1));
    float activeC = step(1.0 - totalIntensity * 0.55, rndC.x);

    // Combine block UV offset (horizontal bias for crisp slice aesthetic)
    vec2 disp = vec2(0.0);
    disp += activeA * (rndA - 0.5) * vec2(0.16, 0.085) * totalIntensity;
    disp += activeB * (rndB - 0.5) * vec2(0.11, 0.032) * totalIntensity;
    disp += activeC * (rndC - 0.5) * vec2(0.055, 0.014) * totalIntensity;

    // Slight stronger horizontal streak near exposed roots during heavy shatter
    float rootZone = smoothstep(0.32, 0.14, tuv.y);
    disp.x += rootZone * activeC * (rndC.y - 0.5) * 0.12 * reveal;

    vec2 sampleUv = tuv + disp;
    float blockEnergy = clamp(activeA * 0.55 + activeB * 0.45 + activeC * 0.3, 0.0, 1.0) * totalIntensity;

    // Occasional pure-black stepped void cutouts during strong shatter (matches 0.04s–1.0s frames)
    float voidMask = 1.0;
    if (reveal > 0.25) {
      float cutoutChance = hash12(cellA + vec2(qTimeCoarse * 0.19, 17.3));
      if (cutoutChance < reveal * 0.36) {
        voidMask = 0.0;
      }
    }

    // --- 3. Chromatic Aberration (subtle RGB fringing on displaced edges) ---
    float caShift = (0.0014 + blockEnergy * 0.0065);
    float r = sampleTreeLum(sampleUv + vec2(caShift, 0.0));
    float g = sampleTreeLum(sampleUv);
    float b = sampleTreeLum(sampleUv - vec2(caShift, 0.0));

    // Soft bloom / halation tap around bright canopy highlights
    float bloom = 0.0;
    bloom += sampleTreeLum(sampleUv + vec2( 0.008,  0.008));
    bloom += sampleTreeLum(sampleUv + vec2(-0.008,  0.008));
    bloom += sampleTreeLum(sampleUv + vec2( 0.008, -0.008));
    bloom += sampleTreeLum(sampleUv + vec2(-0.008, -0.008));
    bloom *= 0.25;
    float halation = smoothstep(0.45, 1.0, bloom) * 0.26;

    vec3 treeCol = vec3(r, g, b) * voidMask;
    // Slight cool-silver highlight polish + bloom
    treeCol = treeCol * 1.06 + vec3(halation) * voidMask;

    // Subtle crisp edge highlight on active displaced tiles
    float cellEdgeB = step(0.955, fract(tuv.y * gridB.y)) * activeB * totalIntensity * g * 0.28;
    treeCol += vec3(cellEdgeB);

    // Composite seamlessly over #09090b obsidian background
    col = max(col, bg + treeCol * 0.96);
    col += treeCol * 0.12;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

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

    // Full-screen quad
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

    // Uniform locations
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMouseEnergy = gl.getUniformLocation(program, "u_mouseEnergy");
    const uTexReady = gl.getUniformLocation(program, "u_texReady");
    const uReduced = gl.getUniformLocation(program, "u_reduced");
    const uTex = gl.getUniformLocation(program, "u_tex");

    // Create & load tree texture
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 black placeholder while PNG loads
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([9, 9, 11, 255])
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
      // Reset reveal timer right when texture arrives so user always sees the dramatic shatter-to-clean assembly
      startTime = performance.now();
    };
    img.src = "/hero-tree.png";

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
      pointer.targetEnergy = Math.min(1, pointer.targetEnergy + 0.35 + speed * 4.5);
      pointer.lastMove = performance.now();
    };

    const onPointerLeave = () => {
      pointer.targetEnergy = 0;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    const render = (now: number) => {
      // Smooth pointer decay when stationary
      if (now - pointer.lastMove > 140) {
        pointer.targetEnergy *= 0.92;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;
      pointer.energy += (pointer.targetEnergy - pointer.energy) * 0.1;

      const elapsed = (now - startTime) * 0.001;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, pointer.x, pointer.y);
      gl.uniform1f(uMouseEnergy, pointer.energy);
      gl.uniform1f(uTexReady, texReady);
      gl.uniform1f(uReduced, prefersReduced ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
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
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {/* Clean static fallback if WebGL is disabled */}
        <img
          src="/hero-tree.png"
          alt=""
          className="h-[68vh] max-h-[680px] w-auto object-contain opacity-90 mix-blend-lighten"
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
