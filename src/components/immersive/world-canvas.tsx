"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import {
  AMBIENT_FRAME,
  CHAPTERS,
  GROWTH_SECTION_ID,
} from "@/components/immersive/scene-chapters";

/**
 * The world.
 *
 * One instanced forest, six camera framings, one light arc from cold morning to
 * dusk. Nothing here is decorative scenery in the background — the camera path
 * is the page's scroll narrative: vista, tree line, floor, branches, clearing,
 * horizon.
 *
 * Performance rules followed here:
 *  - every repeated element is instanced (trunks, canopy, shrubs, leaves)
 *  - no post-processing, no shadow maps
 *  - device pixel ratio is capped (1.75 desktop, 1.35 mobile)
 *  - the loop stops when the tab is hidden
 *  - reduced motion renders composed still frames and never starts the loop
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGlowTexture(inner: string, outer: string) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.16, outer);
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeLeafTexture() {
  const width = 128;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(width / 2, 14);
  ctx.bezierCurveTo(width * 0.94, height * 0.26, width * 0.88, height * 0.72, width / 2, height - 14);
  ctx.bezierCurveTo(width * 0.12, height * 0.72, width * 0.06, height * 0.26, width / 2, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2, 24);
  ctx.lineTo(width / 2, height - 24);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeMistTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const random = mulberry32(31);
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 26; i += 1) {
    const x = size * 0.5 + (random() - 0.5) * size * 0.72;
    const y = size * 0.5 + (random() - 0.5) * size * 0.34;
    const radius = size * 0.1 + random() * size * 0.2;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, "rgba(255,255,255,0.5)");
    gradient.addColorStop(0.5, "rgba(255,255,255,0.18)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createRidge({
  baseY,
  z,
  amplitude,
  frequency,
  phase,
  width,
  color,
}: {
  baseY: number;
  z: number;
  amplitude: number;
  frequency: number;
  phase: number;
  width: number;
  color: string;
}) {
  const shape = new THREE.Shape();
  shape.moveTo(-width, -60);
  for (let x = -width; x <= width; x += 3) {
    const wave =
      Math.sin(x * frequency + phase) * amplitude +
      Math.sin(x * frequency * 2.6 + phase * 1.7) * amplitude * 0.26;
    // A ridge whose crest dips below the floor opens a hole in the treeline
    // and reads as a smudge in the haze. The crest never falls below it.
    const y = Math.max(baseY * 0.3, baseY + wave);
    shape.lineTo(x, y);
  }
  shape.lineTo(width, -60);
  shape.closePath();
  const geometry = new THREE.ShapeGeometry(shape);
  const material = new THREE.MeshBasicMaterial({ color, fog: true });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.z = z;
  return { mesh, material, color };
}

export function WorldCanvas({ mode = "journey" }: { mode?: "journey" | "ambient" }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const random = mulberry32(2026);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
    const baseDpr = Math.min(window.devicePixelRatio, isMobile ? 1.35 : 1.6);
    renderer.setPixelRatio(baseDpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);
    requestAnimationFrame(() => {
      renderer.domElement.classList.add("is-ready");
    });

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xc9e0ee, 0.012);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      420,
    );

    // ——— Light arc: cold morning → dusk ———
    // The fog colour is the sky colour at the horizon. When the two match,
    // the ground dissolves into the sky instead of ending on a hard seam.
    const day = {
      top: new THREE.Color("#1d63ad"),
      mid: new THREE.Color("#74b2e0"),
      low: new THREE.Color("#cfe4f0"),
      sun: new THREE.Color("#ffe7b0"),
      fog: new THREE.Color("#c9e0ee"),
      hemiSky: new THREE.Color("#d6ecfb"),
      hemiGround: new THREE.Color("#1b3b2c"),
      sunLight: new THREE.Color("#fff2d2"),
      ridge: ["#8fb5a8", "#3d7c5c", "#1b4f37"],
      leafGlow: new THREE.Color("#4d7a35"),
    };
    const dusk = {
      top: new THREE.Color("#1b2a5f"),
      mid: new THREE.Color("#b9603c"),
      low: new THREE.Color("#e0b184"),
      sun: new THREE.Color("#ffd39a"),
      fog: new THREE.Color("#e3bd97"),
      hemiSky: new THREE.Color("#c0aebf"),
      hemiGround: new THREE.Color("#241a29"),
      sunLight: new THREE.Color("#ffb266"),
      ridge: ["#6b6f74", "#3a4550", "#182029"],
      leafGlow: new THREE.Color("#8a5a2e"),
    };
    // Derived, not hand-picked: the exact sky colour at the horizon line.
    const horizonOf = (low: THREE.Color, mid: THREE.Color) =>
      low.clone().lerp(mid, 0.126);
    day.fog = horizonOf(day.low, day.mid);
    dusk.fog = horizonOf(dusk.low, dusk.mid);

    const skyUniforms = {
      topColor: { value: day.top.clone() },
      midColor: { value: day.mid.clone() },
      lowColor: { value: day.low.clone() },
      sunColor: { value: day.sun.clone() },
      sunDir: { value: new THREE.Vector3(-0.28, 0.07, -1).normalize() },
    };

    const skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: skyUniforms,
      vertexShader: [
        "varying vec3 vDirection;",
        "void main() {",
        "  vDirection = normalize(position);",
        "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
        "}",
      ].join("\n"),
      fragmentShader: [
        "varying vec3 vDirection;",
        "uniform vec3 topColor;",
        "uniform vec3 midColor;",
        "uniform vec3 lowColor;",
        "uniform vec3 sunColor;",
        "uniform vec3 sunDir;",
        "void main() {",
        "  vec3 dir = normalize(vDirection);",
        "  float h = dir.y;",
        "  vec3 color = mix(lowColor, midColor, smoothstep(-0.12, 0.42, h));",
        "  color = mix(color, topColor, smoothstep(0.30, 0.96, h));",
        "  float d = max(dot(dir, normalize(sunDir)), 0.0);",
        "  color += sunColor * pow(d, 320.0) * 1.6;",
        "  color += sunColor * pow(d, 14.0) * 0.10;",
        "  gl_FragColor = vec4(color, 1.0);",
        "}",
      ].join("\n"),
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(240, 32, 24), skyMaterial);
    scene.add(sky);

    const sunMaterial = new THREE.SpriteMaterial({
      map: makeGlowTexture("rgba(255,248,214,1)", "rgba(255,210,122,0.85)"),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.72,
    });
    const sun = new THREE.Sprite(sunMaterial);
    sun.scale.set(19, 19, 1);
    sun.position.set(-62, 15, -196);
    scene.add(sun);

    // Mist bands — soft, sparse, high. Depth without a blurry sky.
    const mistMaterial = new THREE.SpriteMaterial({
      map: makeMistTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.2,
    });
    const mist: THREE.Sprite[] = [];
    for (let i = 0; i < (isMobile ? 3 : 6); i += 1) {
      const sprite = new THREE.Sprite(mistMaterial.clone());
      const size = 70 + random() * 60;
      sprite.scale.set(size, size * 0.34, 1);
      sprite.position.set(
        (random() - 0.5) * 110,
        12 + random() * 14,
        -34 - random() * 90,
      );
      sprite.material.opacity = 0.05 + random() * 0.06;
      scene.add(sprite);
      mist.push(sprite);
    }

    // Distant ridges.
    const ridges = [
      createRidge({ baseY: 15, z: -78, amplitude: 6, frequency: 0.0068, phase: 1.2, width: 260, color: day.ridge[0] }),
      createRidge({ baseY: 10, z: -96, amplitude: 8, frequency: 0.0089, phase: 2.6, width: 220, color: day.ridge[1] }),
      createRidge({ baseY: 6, z: -112, amplitude: 10, frequency: 0.0112, phase: 4.1, width: 180, color: day.ridge[2] }),
    ];
    ridges.forEach((ridge) => scene.add(ridge.mesh));

    const groundMaterial = new THREE.MeshStandardMaterial({
      color: "#14402c",
      roughness: 1,
      metalness: 0,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.05, -200);
    scene.add(ground);

    const hemiLight = new THREE.HemisphereLight(day.hemiSky, day.hemiGround, 0.52);
    scene.add(hemiLight);
    const sunLight = new THREE.DirectionalLight(day.sunLight, 2.05);
    sunLight.position.set(-26, 34, -60);
    scene.add(sunLight);
    const fillLight = new THREE.DirectionalLight("#8fc0ff", 0.2);
    fillLight.position.set(14, 12, 30);
    scene.add(fillLight);

    // ——— Trees ———
    const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.19, 1, 6);
    trunkGeometry.translate(0, 0.5, 0);
    const trunkMaterial = new THREE.MeshStandardMaterial({
      color: "#4a3524",
      roughness: 1,
      metalness: 0,
      flatShading: true,
    });
    const canopyGeometry = new THREE.IcosahedronGeometry(0.95, 1);
    const canopyMaterial = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.95,
      metalness: 0,
      flatShading: true,
    });

    const treeCount = isMobile ? 26 : 44;
    const blobs = [
      { x: 0, y: 1.1, z: 0, r: 0.74 },
      { x: -0.42, y: 1.68, z: 0.18, r: 0.58 },
      { x: 0.4, y: 1.74, z: -0.16, r: 0.55 },
      { x: -0.16, y: 2.14, z: -0.24, r: 0.5 },
      { x: 0.18, y: 2.28, z: 0.16, r: 0.46 },
    ];

    const trunkMesh = new THREE.InstancedMesh(
      trunkGeometry,
      trunkMaterial,
      treeCount,
    );
    const canopyMesh = new THREE.InstancedMesh(
      canopyGeometry,
      canopyMaterial,
      treeCount * blobs.length,
    );
    trunkMesh.frustumCulled = false;
    canopyMesh.frustumCulled = false;

    type Tree = { x: number; z: number; scale: number; phase: number };
    const trees: Tree[] = [];
    const treePalette = ["#1a5038", "#276b47", "#0f3a29", "#3f7c44", "#17593e"];

    // The camera travels this corridor, and the last chapters look out over
    // a clearing. Nothing is planted in either, so the camera never ends up
    // inside a canopy and the closing vista stays open.
    const path = CHAPTERS.map((chapter) => chapter.camera);
    const clearing = { x: 0, z: -44, r: 17 };

    for (let i = 0; i < treeCount; i += 1) {
      const near = i < treeCount * 0.55;
      let x = 0;
      let z = 0;
      for (let attempt = 0; attempt < 24; attempt += 1) {
        const side = attempt % 2 === 0 ? -1 : 1;
        x = side * (near ? 8.5 + random() * 9 : 17 + random() * 26);
        z = near ? 12 - random() * 40 : 16 - random() * 86;
        const inCorridor = path.some(
          (point) => Math.hypot(point.x - x, point.z - z) < 10,
        );
        const inClearing =
          Math.hypot(clearing.x - x, clearing.z - z) < clearing.r;
        if (!inCorridor && !inClearing) break;
      }
      const scale = near ? 2.4 + random() * 1.8 : 1.8 + random() * 2.6;
      trees.push({ x, z, scale, phase: random() * Math.PI * 2 });
      const color = new THREE.Color(
        treePalette[Math.floor(random() * treePalette.length)],
      );
      for (let j = 0; j < blobs.length; j += 1) {
        canopyMesh.setColorAt(
          i * blobs.length + j,
          color.clone().offsetHSL(0, 0, (random() - 0.5) * 0.08),
        );
      }
    }
    if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    scene.add(trunkMesh, canopyMesh);

    const shrubGeometry = new THREE.IcosahedronGeometry(0.5, 0);
    const shrubMaterial = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 1,
      metalness: 0,
      flatShading: true,
    });
    const shrubCount = isMobile ? 14 : 28;
    const shrubMesh = new THREE.InstancedMesh(shrubGeometry, shrubMaterial, shrubCount);
    shrubMesh.frustumCulled = false;
    const shrubs: { x: number; z: number; scale: number; phase: number }[] = [];
    for (let i = 0; i < shrubCount; i += 1) {
      const anchor = trees[Math.floor(random() * trees.length)];
      shrubs.push({
        x: anchor.x + (random() - 0.5) * 4,
        z: anchor.z + (random() - 0.5) * 4,
        scale: 0.5 + random() * 0.9,
        phase: random() * Math.PI * 2,
      });
      shrubMesh.setColorAt(
        i,
        new THREE.Color(treePalette[Math.floor(random() * treePalette.length)]).offsetHSL(0, 0, -0.05),
      );
    }
    if (shrubMesh.instanceColor) shrubMesh.instanceColor.needsUpdate = true;
    scene.add(shrubMesh);

    // ——— Leaves ———
    const leafMaterial = new THREE.MeshStandardMaterial({
      map: makeLeafTexture(),
      transparent: true,
      alphaTest: 0.4,
      side: THREE.DoubleSide,
      roughness: 0.85,
      metalness: 0,
      // A leaf lit only from behind turns into a dark speck. A little
      // self-colour keeps them reading as leaves against the sky.
      emissive: new THREE.Color("#4d7a35"),
      emissiveIntensity: 0.55,
    });
    const leafCount = isMobile ? 48 : 110;
    const leafMesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.24, 0.42),
      leafMaterial,
      leafCount,
    );
    leafMesh.frustumCulled = false;
    const leafPalette = ["#6fae5e", "#a7c957", "#e9c46a", "#2f7d58", "#d9a441"];
    type Leaf = { x: number; y: number; z: number; scale: number; speed: number; phase: number; fall: number };
    const leaves: Leaf[] = [];
    for (let i = 0; i < leafCount; i += 1) {
      leaves.push({
        x: (random() - 0.5) * 40,
        y: 1 + random() * 16,
        z: 24 - random() * 70,
        scale: 0.7 + random() * 1.4,
        speed: 0.2 + random() * 0.5,
        phase: random() * Math.PI * 2,
        fall: 0.14 + random() * 0.34,
      });
      leafMesh.setColorAt(
        i,
        new THREE.Color(leafPalette[Math.floor(random() * leafPalette.length)]),
      );
    }
    if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
    scene.add(leafMesh);

    // ——— Fireflies ———
    const fireflyCount = isMobile ? 22 : 52;
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflySeeds: { x: number; y: number; z: number; phase: number }[] = [];
    for (let i = 0; i < fireflyCount; i += 1) {
      const x = (random() - 0.5) * 40;
      const y = 0.6 + random() * 5;
      const z = -4 - random() * 40;
      fireflyPositions[i * 3] = x;
      fireflyPositions[i * 3 + 1] = y;
      fireflyPositions[i * 3 + 2] = z;
      fireflySeeds.push({ x, y, z, phase: random() * Math.PI * 2 });
    }
    const fireflyGeometry = new THREE.BufferGeometry();
    fireflyGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(fireflyPositions, 3),
    );
    const fireflyMaterial = new THREE.PointsMaterial({
      map: makeGlowTexture("rgba(255,248,214,1)", "rgba(255,210,122,0.8)"),
      color: "#ffd27a",
      size: 0.34,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fireflies = new THREE.Points(fireflyGeometry, fireflyMaterial);
    fireflies.frustumCulled = false;
    scene.add(fireflies);

    // ——— Camera state ———
    const start = mode === "journey" ? CHAPTERS[0] : null;
    const frame = start ?? {
      camera: AMBIENT_FRAME.camera,
      target: AMBIENT_FRAME.target,
      fog: AMBIENT_FRAME.fog,
      dusk: AMBIENT_FRAME.dusk,
      growth: AMBIENT_FRAME.growth,
    };

    const cam = {
      x: frame.camera.x,
      y: frame.camera.y,
      z: frame.camera.z,
      tx: frame.target.x,
      ty: frame.target.y,
      tz: frame.target.z,
      fog: frame.fog,
      dusk: frame.dusk,
      growth: frame.growth,
    };
    const current = {
      x: frame.camera.x,
      y: frame.camera.y,
      z: frame.camera.z,
      tx: frame.target.x,
      ty: frame.target.y,
      tz: frame.target.z,
      fog: frame.fog,
      dusk: frame.dusk,
      growth: frame.growth,
    };

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    const fogColor = new THREE.Color();
    const frameCounter = { value: 0 };

    (window as unknown as { __forestFrames?: number }).__forestFrames = 0;

    const applyLight = () => {
      const d = current.dusk;
      const mix = (a: THREE.Color, b: THREE.Color) => a.clone().lerp(b, d);
      skyUniforms.topColor.value.copy(mix(day.top, dusk.top));
      skyUniforms.midColor.value.copy(mix(day.mid, dusk.mid));
      skyUniforms.lowColor.value.copy(mix(day.low, dusk.low));
      skyUniforms.sunColor.value.copy(mix(day.sun, dusk.sun));
      fogColor.copy(mix(day.fog, dusk.fog));
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(fogColor);
        scene.fog.density = current.fog;
      }
      hemiLight.color.copy(mix(day.hemiSky, dusk.hemiSky));
      hemiLight.groundColor.copy(mix(day.hemiGround, dusk.hemiGround));
      hemiLight.intensity = 0.52 - d * 0.2;
      sunLight.color.copy(mix(day.sunLight, dusk.sunLight));
      sunLight.intensity = 2.05 - d * 0.75;
      fillLight.intensity = 0.18 + d * 0.16;
      sunMaterial.opacity = 0.72 - d * 0.12;
      sunMaterial.color.set(d > 0.5 ? "#ffd9ae" : "#ffffff");
      groundMaterial.color.set(d > 0.5 ? "#241d20" : "#14402c");
      canopyMaterial.color.set(d > 0.5 ? "#6d7f8c" : "#ffffff");
      trunkMaterial.color.set(d > 0.5 ? "#33241a" : "#4a3524");
      shrubMaterial.color.set(d > 0.5 ? "#586c70" : "#ffffff");
      leafMaterial.color.set(d > 0.5 ? "#8a9080" : "#ffffff");
      leafMaterial.emissive.copy(mix(day.leafGlow, dusk.leafGlow));
      ridges.forEach((ridge, index) => {
        ridge.material.color
          .set(day.ridge[index])
          .lerp(new THREE.Color(dusk.ridge[index]), d);
      });
      renderer.toneMappingExposure = 1.0 - d * 0.12;
    };

    const render = (time: number) => {
      const dt = Math.min(clock.getDelta(), 0.05);

      // Ease the live camera toward the scripted frame.
      current.x += (cam.x - current.x) * Math.min(1, dt * 3.4);
      current.y += (cam.y - current.y) * Math.min(1, dt * 3.4);
      current.z += (cam.z - current.z) * Math.min(1, dt * 3.4);
      current.tx += (cam.tx - current.tx) * Math.min(1, dt * 3.4);
      current.ty += (cam.ty - current.ty) * Math.min(1, dt * 3.4);
      current.tz += (cam.tz - current.tz) * Math.min(1, dt * 3.4);
      current.fog += (cam.fog - current.fog) * Math.min(1, dt * 3.4);
      current.dusk += (cam.dusk - current.dusk) * Math.min(1, dt * 3.4);
      current.growth += (cam.growth - current.growth) * Math.min(1, dt * 3.4);

      applyLight();

      // QA hook: exposes the live camera frame so scroll-to-chapter
      // correspondence can be measured instead of assumed.
      (window as unknown as { __forestCam?: unknown }).__forestCam = {
        x: Number(current.x.toFixed(2)),
        y: Number(current.y.toFixed(2)),
        z: Number(current.z.toFixed(2)),
        growth: Number(current.growth.toFixed(3)),
        dusk: Number(current.dusk.toFixed(3)),
        fog: Number(current.fog.toFixed(4)),
        dpr: perf.dpr,
        degraded: perf.degraded,
      };

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      sky.position.copy(camera.position);

      mist.forEach((sprite, index) => {
        sprite.position.x += (0.06 + index * 0.012) * dt;
        if (sprite.position.x > 70) sprite.position.x = -70;
      });

      const grow = 0.42 + 0.58 * current.growth;
      trees.forEach((tree, index) => {
        const sway = Math.sin(time * 0.5 + tree.phase) * 0.05;
        dummy.position.set(tree.x, -0.05, tree.z);
        dummy.rotation.set(0, tree.phase, sway * 0.3);
        dummy.scale.set(
          tree.scale * 0.15 * grow,
          tree.scale * 1.15 * grow,
          tree.scale * 0.15 * grow,
        );
        dummy.updateMatrix();
        trunkMesh.setMatrixAt(index, dummy.matrix);

        blobs.forEach((blob, blobIndex) => {
          dummy.position.set(
            tree.x + blob.x * tree.scale * grow + sway * 1.2,
            -0.05 + blob.y * tree.scale * grow,
            tree.z + blob.z * tree.scale * grow,
          );
          dummy.rotation.set(sway * 0.6, tree.phase + time * 0.015, sway);
          dummy.scale.setScalar(blob.r * tree.scale * grow);
          dummy.updateMatrix();
          canopyMesh.setMatrixAt(index * blobs.length + blobIndex, dummy.matrix);
        });
      });
      trunkMesh.instanceMatrix.needsUpdate = true;
      canopyMesh.instanceMatrix.needsUpdate = true;

      shrubs.forEach((shrub, index) => {
        const sway = Math.sin(time * 0.7 + shrub.phase) * 0.035;
        dummy.position.set(shrub.x, -0.05 + shrub.scale * 0.42 * grow, shrub.z);
        dummy.rotation.set(sway * 0.6, shrub.phase, sway);
        dummy.scale.setScalar(shrub.scale * grow);
        dummy.updateMatrix();
        shrubMesh.setMatrixAt(index, dummy.matrix);
      });
      shrubMesh.instanceMatrix.needsUpdate = true;

      leafMaterial.opacity = 0.9;
      leaves.forEach((leaf, index) => {
        const t = time * leaf.speed + leaf.phase;
        const y = 1 + ((((leaf.y - time * leaf.fall) % 16) + 16) % 16);
        dummy.position.set(
          leaf.x + Math.sin(t * 0.8) * 0.9 + Math.sin(t * 0.27) * 1.8,
          y,
          leaf.z + Math.cos(t * 0.6) * 0.5,
        );
        dummy.rotation.set(t * 0.9, t * 1.2, Math.sin(t) * 0.8);
        dummy.scale.setScalar(leaf.scale);
        dummy.updateMatrix();
        leafMesh.setMatrixAt(index, dummy.matrix);
      });
      leafMesh.instanceMatrix.needsUpdate = true;

      const fireflyAttribute = fireflyGeometry.getAttribute(
        "position",
      ) as THREE.BufferAttribute;
      fireflySeeds.forEach((seed, index) => {
        fireflyAttribute.setXYZ(
          index,
          seed.x + Math.sin(time * 0.4 + seed.phase) * 1.1,
          seed.y + Math.sin(time * 0.7 + seed.phase) * 0.6,
          seed.z + Math.cos(time * 0.3 + seed.phase) * 0.6,
        );
      });
      fireflyAttribute.needsUpdate = true;
      fireflyMaterial.opacity = Math.max(0, current.dusk - 0.35) * 1.4;

      const breathe = reduce ? 0 : Math.sin(time * 0.22) * 0.35;
      const parallax = reduce || !finePointer ? 0 : 1;
      camera.position.set(
        current.x + pointer.x * 0.9 * parallax,
        current.y + pointer.y * 0.35 * parallax + breathe,
        current.z,
      );
      camera.lookAt(current.tx, current.ty, current.tz);

      renderer.render(scene, camera);
      evaluatePerf(dt);
      frameCounter.value += 1;
      (window as unknown as { __forestFrames?: number }).__forestFrames =
        frameCounter.value;
    };

    // ——— Adaptive resolution ———
    // A weak GPU — or a browser that falls back to software rendering — must not
    // turn the page into a slideshow. The frame time is sampled and the pixel
    // ratio steps down; if that is still not enough the scene stops redrawing
    // every frame and draws only while the camera is actually moving.
    const DPR_STEPS = [1, 0.72, 0.55, 0.4];
    const perf = {
      base: baseDpr,
      dpr: baseDpr,
      frames: 0,
      accum: 0,
      step: 0,
      degraded: false,
    };
    let needsRender = true;

    const evaluatePerf = (dt: number) => {
      perf.frames += 1;
      perf.accum += dt;
      if (perf.frames < 90) return;
      const average = perf.accum / perf.frames;
      perf.frames = 0;
      perf.accum = 0;
      if (average > 0.045 && perf.step < DPR_STEPS.length) {
        perf.step += 1;
        perf.dpr = Math.min(perf.base, DPR_STEPS[perf.step - 1]);
        renderer.setPixelRatio(perf.dpr);
        renderer.setSize(window.innerWidth, window.innerHeight);
        needsRender = true;
        return;
      }
      if (average > 0.09) perf.degraded = true;
    };

    let rafId = 0;
    let running = false;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (perf.degraded && !needsRender) return;
      needsRender = false;
      render(clock.elapsedTime);
    };

    const startLoop = () => {
      if (running || reduce) return;
      running = true;
      loop();
    };
    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    // ——— Journey: scroll drives the camera ———
    let ctx: gsap.Context | undefined;
    let observer: IntersectionObserver | undefined;

    if (mode === "journey") {
      if (reduce) {
        // Designed reduced motion: the story is still told, as still frames.
        // Each chapter cuts — no tween, no scrub, no idle drift.
        const setFrame = (chapter: (typeof CHAPTERS)[number]) => {
          cam.x = chapter.camera.x;
          cam.y = chapter.camera.y;
          cam.z = chapter.camera.z;
          cam.tx = chapter.target.x;
          cam.ty = chapter.target.y;
          cam.tz = chapter.target.z;
          cam.fog = chapter.fog;
          cam.dusk = chapter.dusk;
          cam.growth = chapter.growth;
          Object.assign(current, cam);
          applyLight();
          camera.position.set(cam.x, cam.y, cam.z);
          camera.lookAt(cam.tx, cam.ty, cam.tz);
          renderer.render(scene, camera);
          document.documentElement.dataset.chapter = chapter.id;
        };

        setFrame(CHAPTERS[0]);
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const chapter = CHAPTERS.find(
                (item) => item.sectionId === entry.target.id,
              );
              if (chapter) setFrame(chapter);
            }
          },
          { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
        );
        observer = io;
        CHAPTERS.forEach((chapter) => {
          const section = document.getElementById(chapter.sectionId);
          if (section) io.observe(section);
        });
      } else {
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          document.documentElement.dataset.chapter = CHAPTERS[0].id;

          CHAPTERS.forEach((chapter, index) => {
            const section = document.getElementById(chapter.sectionId);
            if (!section) return;
            if (index > 0) {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "top 22%",
                  scrub: 1.1,
                },
              })
              .to(
                cam,
                {
                  x: chapter.camera.x,
                  y: chapter.camera.y,
                  z: chapter.camera.z,
                  tx: chapter.target.x,
                  ty: chapter.target.y,
                  tz: chapter.target.z,
                  fog: chapter.fog,
                  dusk: chapter.dusk,
                  duration: 1,
                  ease: "none",
                  onUpdate: () => {
                    needsRender = true;
                  },
                },
                0,
              );
            }

            // The rail names the chapter the reader is looking at, not the
            // one the camera is travelling toward. The camera is allowed to
            // lead; the label waits until the section owns the middle of the
            // viewport.
            ScrollTrigger.create({
              trigger: section,
              start: "top 55%",
              end: "bottom 45%",
              onToggle: (self) => {
                if (self.isActive) {
                  document.documentElement.dataset.chapter = chapter.id;
                }
              },
            });
          });
        });

        // The interlude owns the growth: the forest fills out as the line reads.
        const growthSection = document.getElementById(GROWTH_SECTION_ID);
        if (growthSection) {
          gsap.to(cam, {
            growth: 1,
            ease: "none",
            onUpdate: () => {
              needsRender = true;
            },
            scrollTrigger: {
              trigger: growthSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
        startLoop();
      }
    } else {
      // Ambient: a slow drift over a fixed framing, used behind the
      // utilitarian pages so the whole site still feels like one place.
      if (reduce) {
        Object.assign(current, cam);
        applyLight();
        camera.position.set(cam.x, cam.y, cam.z);
        camera.lookAt(cam.tx, cam.ty, cam.tz);
        renderer.render(scene, camera);
      } else {
        startLoop();
      }
    }

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!reduce) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const markDirty = () => {
      needsRender = true;
    };
    window.addEventListener("scroll", markDirty, { passive: true });

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer || reduce) return;
      needsRender = true;
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(perf.dpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reduce) {
        camera.position.set(current.x, current.y, current.z);
        camera.lookAt(current.tx, current.ty, current.tz);
        renderer.render(scene, camera);
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stopLoop();
      observer?.disconnect();
      ctx?.revert();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", markDirty);

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) {
          material.forEach((item) => {
            Object.values(item).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            item.dispose();
          });
        } else if (material) {
          Object.values(material).forEach((value) => {
            if (value instanceof THREE.Texture) value.dispose();
          });
          material.dispose();
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  return <div ref={hostRef} className="world-canvas" aria-hidden="true" />;
}
