// Pigo Megastore — 3D hero emblem (power-button "o") with LED light trails.
// Vendored three.js, no build step. Falls back silently to the static SVG glow if WebGL is unavailable.
import * as THREE from 'three';
import { RoomEnvironment } from './assets/vendor/RoomEnvironment.js';

// Returns { destroy() }, or null when WebGL 2 is unavailable (no GPU acceleration, blocked driver, or
// disabled by policy): the caller then shows the CSS emblem instead. opts.onFail runs if the GPU context is
// lost later. Reduced motion keeps a calm sway instead of the spin-up and pointer parallax.
export function mountHero3D(host, opts = {}) {
  if (!host) return null;
  try { return build(host, opts); } catch (e) {
    console.warn('Pigo: 3D emblem unavailable, using the CSS emblem.', e);
    host.querySelectorAll('canvas').forEach((c) => c.remove());
    return null;
  }
}

function build(host, opts) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calm = reduce ? 0.4 : 1;
  // three.js needs WebGL 2; check quietly first so PCs without it go straight to the CSS emblem.
  // failIfMajorPerformanceCaveat: software-only WebGL (no GPU driver, remote desktop, VMs) would crawl at
  // ~10-17 fps and drag the photo orbit with it; the CSS emblem is smoother there.
  const probe = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!probe) throw new Error('WebGL 2 unavailable or software-only');
  probe.getExtension('WEBGL_lose_context')?.loseContext();
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  let failed = false;
  // A driver that cannot compile the emblem's shaders would leave an invisible emblem: swap to CSS instead.
  renderer.debug.onShaderError = () => {
    if (failed) return; failed = true;
    renderer.setAnimationLoop(null);
    setTimeout(() => opts.onFail?.(), 0);
  };
  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (failed) return; failed = true;
    renderer.setAnimationLoop(null);
    opts.onFail?.();
  });

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12.5);

  // --- Emblem: ring with a gap at the top + vertical bar (the power-button "o")
  const emblem = new THREE.Group();
  const red = new THREE.MeshPhysicalMaterial({
    color: 0xe3051b, metalness: 0.35, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08,
    emissive: 0x5a0008, emissiveIntensity: 0.6,
  });
  const gap = Math.PI * 0.42;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.36, 48, 160, Math.PI * 2 - gap), red);
  ring.rotation.z = Math.PI / 2 + gap / 2;
  emblem.add(ring);
  // rounded caps on ring ends
  const capGeo = new THREE.SphereGeometry(0.36, 32, 32);
  [Math.PI / 2 + gap / 2, Math.PI / 2 - gap / 2].forEach((a) => {
    const c = new THREE.Mesh(capGeo, red);
    c.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0);
    emblem.add(c);
  });
  const bar = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 1.5, 12, 32), red);
  bar.position.y = 1.05;
  emblem.add(bar);

  // Inner glow disc (LED halo)
  const haloTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,40,60,0.85)');
    grd.addColorStop(0.3, 'rgba(227,5,27,0.32)');
    grd.addColorStop(0.72, 'rgba(227,5,27,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.2),
    new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.z = -1.2;
  emblem.add(halo);
  scene.add(emblem);

  // --- LED light trails: thin glowing lines orbiting the emblem
  const trails = new THREE.Group();
  const trailMats = [0xffffff, 0xe3051b, 0xcfe0ff, 0xff2d55].map((c) =>
    new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
  for (let i = 0; i < 7; i++) {
    const r = 2.5 + i * 0.32;
    const arc = Math.PI * (0.35 + (i % 3) * 0.18);
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012 + (i % 2) * 0.008, 8, 200, arc), trailMats[i % trailMats.length]);
    t.rotation.set(1.15 + i * 0.09, (i * 0.7) % 1.2 - 0.6, i * 0.9);
    t.userData.speed = (0.12 + (i % 4) * 0.05) * (i % 2 ? 1 : -1);
    trails.add(t);
  }
  scene.add(trails);

  // --- Particles (dust in LED light)
  const pCount = 380;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0xffd7dc, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(particles);

  const key = new THREE.PointLight(0xff3344, 30, 20); key.position.set(-3, 2, 4); scene.add(key);
  const rim = new THREE.PointLight(0xbfd4ff, 25, 20); rim.position.set(4, -1, 3); scene.add(rim);

  // --- Interaction
  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  const onMove = (e) => {
    const p = e.touches ? e.touches[0] : e;
    target.x = (p.clientX / innerWidth - 0.5) * 2;
    target.y = (p.clientY / innerHeight - 0.5) * 2;
  };
  if (!reduce) addEventListener('pointermove', onMove, { passive: true });

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    base = w < 640 ? 0.78 : 1;
  };
  let base = 1;
  const ro = new ResizeObserver(resize); ro.observe(host);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }); io.observe(host);

  const clock = new THREE.Clock();
  // Power-on: the emblem spins up from nothing once the intro hands over (or at once without it).
  let bootAt = reduce ? -100 : null;
  const boot = () => { bootAt = clock.getElapsedTime(); };
  if (!reduce) { if (window.__pigoIntro) addEventListener('pigo:intro', boot, { once: true }); else boot(); }
  let last = 0;
  const render = () => {
    // Time-based so 120/144 Hz PC monitors animate at the same speed as 60 Hz phones.
    const now = clock.getElapsedTime();
    const dt = Math.min(now - last, 0.1); last = now;
    const t = now * calm;
    const b = bootAt === null ? 0 : Math.min(1, (t - bootAt) / 1.6);
    const eb = b === 0 ? 0.001 : 1 + 2.4 * (b - 1) ** 3 + 1.4 * (b - 1) ** 2;
    const spin = (1 - (1 - (1 - b) ** 3)) * Math.PI * 2.5;
    emblem.scale.setScalar(base * eb); trails.scale.setScalar(base * Math.max(0.001, 1 - (1 - b) ** 2));
    const ease = 1 - Math.pow(0.95, dt * 60);
    cur.x += (target.x - cur.x) * ease;
    cur.y += (target.y - cur.y) * ease;
    emblem.rotation.y = Math.sin(t * 0.5) * 0.35 + cur.x * 0.45 + spin;
    emblem.rotation.x = Math.cos(t * 0.4) * 0.12 + cur.y * 0.3;
    emblem.position.y = Math.sin(t * 1.1) * 0.12;
    trails.children.forEach((m) => { m.rotation.z += m.userData.speed * 0.96 * dt * calm; });
    trails.rotation.y = cur.x * 0.25;
    particles.rotation.y = t * 0.02 + cur.x * 0.08;
    halo.material.opacity = (0.75 + Math.sin(t * 2.2) * 0.2) * b + (b > 0 && b < 0.35 ? (0.35 - b) * 2.6 : 0);
    renderer.render(scene, camera);
  };
  const destroy = () => {
    renderer.setAnimationLoop(null);
    removeEventListener('pointermove', onMove);
    removeEventListener('pigo:intro', boot);
    ro.disconnect(); io.disconnect();
    scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach((m) => { m.map?.dispose?.(); m.dispose?.(); }); });
    pmrem.dispose(); renderer.dispose();
    renderer.domElement.remove();
  };
  renderer.setAnimationLoop(() => { if (visible && !document.hidden) render(); });
  return { destroy };
}
