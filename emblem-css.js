// Pigo Megastore — CSS 3D stand-in for the WebGL power emblem.
// Used when WebGL 2 is unavailable (common on PCs without graphics acceleration), when three.js
// fails to load, or when the GPU context is lost. Layered SVGs in a preserve-3d stack give it real
// depth as it sways; styles live in css/home.css (.ecss).

// The power "o": a ring with a 76° gap at the top, plus the bar (matches hero3d.js proportions).
const ARC = 'M22.06 -28.45 A36 36 0 1 1 -22.06 -28.45';
const BAR = 'M0 -50 V-8';
const LAYERS = 9;

// Front layer is the glossy face; layers behind it get darker to read as an extruded edge.
const shade = (i) => {
  const k = (i - 1) / (LAYERS - 2);
  const mix = (a, b) => Math.round(a + (b - a) * k);
  return `rgb(${mix(150, 52)},${mix(4, 0)},${mix(20, 8)})`;
};

function layer(i) {
  const front = i === 0;
  const defs = front ? `<defs>
      <linearGradient id="ecssFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff6b76"/><stop offset=".42" stop-color="#e3051b"/><stop offset="1" stop-color="#8c0012"/>
      </linearGradient>
    </defs>` : '';
  const shine = front ? `<g fill="none" stroke-linecap="round">
      <path d="M-30.5 -12 A32 32 0 0 0 -17 25" stroke="rgba(255,255,255,.55)" stroke-width="3"/>
      <path d="M-2.6 -45 V-22" stroke="rgba(255,255,255,.5)" stroke-width="2.6"/>
    </g>` : '';
  return `<svg class="ecss-layer${front ? ' front' : ''}" style="--z:${(-i * 2.6).toFixed(1)}px" viewBox="-60 -60 120 120" aria-hidden="true">${defs}
    <g fill="none" stroke-linecap="round" stroke-width="14" stroke="${front ? 'url(#ecssFace)' : shade(i)}"><path d="${ARC}"/><path d="${BAR}"/></g>${shine}
  </svg>`;
}

/** Returns { destroy() }. The emblem powers on (scales and spins in) right after mounting. */
export function mountEmblemCSS(host) {
  if (!host) return { destroy() {} };
  host.querySelectorAll('canvas').forEach((c) => c.remove());
  const el = document.createElement('div');
  el.className = 'ecss';
  el.setAttribute('aria-hidden', 'true');
  let layers = '';
  for (let i = LAYERS - 1; i >= 0; i--) layers += layer(i);
  el.innerHTML = `<span class="ecss-halo"></span>
    <span class="ecss-trail tr1"><i></i></span>
    <span class="ecss-trail tr3"><i></i></span>
    <div class="ecss-float"><div class="ecss-rot">${layers}</div></div>
    <span class="ecss-trail tr2"><i></i></span>`;
  host.appendChild(el);
  // two frames so the power-on transition starts from the collapsed state
  let r2 = 0;
  const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => el.classList.add('on')); });
  return {
    destroy() { cancelAnimationFrame(r1); cancelAnimationFrame(r2); el.remove(); },
  };
}
