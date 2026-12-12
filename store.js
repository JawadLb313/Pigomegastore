// Cart store — localStorage-backed, every read/write wrapped in try/catch.
// Shape: [{ id: string, qty: number }]
const KEY = 'pigo-cart';
const listeners = new Set();

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? v.filter((l) => l && typeof l.id === 'string' && l.qty > 0) : [];
  } catch (e) { return memory; }
}
let memory = [];
function write(lines) {
  memory = lines;
  try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* storage blocked: keep in memory */ }
  listeners.forEach((fn) => { try { fn(lines); } catch (e) { console.error(e); } });
}

export const cart = {
  lines: () => read(),
  count: () => read().reduce((n, l) => n + l.qty, 0),
  add(id, qty = 1) {
    const lines = read();
    const line = lines.find((l) => l.id === id);
    if (line) line.qty = Math.min(99, line.qty + qty); else lines.push({ id, qty: Math.min(99, qty) });
    write(lines);
  },
  setQty(id, qty) {
    const lines = read();
    const line = lines.find((l) => l.id === id);
    if (!line) return;
    if (qty <= 0) return cart.remove(id);
    line.qty = Math.min(99, qty);
    write(lines);
  },
  remove(id) { write(read().filter((l) => l.id !== id)); },
  clear() { write([]); },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
};

// Keep tabs in sync
window.addEventListener('storage', (e) => { if (e.key === KEY) listeners.forEach((fn) => fn(read())); });
