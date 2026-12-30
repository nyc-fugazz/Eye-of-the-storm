// One thumb or one hand. Outputs x (left/right), y (climb/dive), boost.
export class Input {
  constructor(stage, ui) {
    Object.assign(this, { x: 0, y: 0, boost: false, stage, ui, id: null, keys: new Set(), mouse: null, boostIds: new Set() });
    const R = this.R = 50;
    const at = (e) => (stage.rotated ? [e.clientY, window.innerWidth - e.clientX] : [e.clientX, e.clientY]);
    const el = stage.el;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') { this.usingKeys = false; if (e.button === 0) this.mouseBoost = true; return; }
      if (e.target.closest?.('button')) return; // menu taps never grab the stick
      e.preventDefault();
      if (e.target.closest?.('#boost')) { this.boostIds.add(e.pointerId); return; }
      if (this.id !== null) return;
      const [x, y] = at(e); Object.assign(this, { id: e.pointerId, ox: x, oy: y, px: x, py: y }); ui.stick(x, y, 0, 0, true);
    });
    window.addEventListener('pointermove', (e) => {
      const [x, y] = at(e);
      if (e.pointerType === 'mouse') { this.mouse = [x, y]; if (Math.hypot(e.movementX, e.movementY) > 2) this.usingKeys = false; return; }
      if (e.pointerId !== this.id) return;
      this.px = x; this.py = y;
      // The base trails the thumb, so reversing direction is always instant.
      const dx = x - this.ox, dy = y - this.oy, d = Math.hypot(dx, dy);
      if (d > R) { this.ox = x - dx / d * R; this.oy = y - dy / d * R; }
    });
    const up = (e) => {
      if (e.pointerType === 'mouse') this.mouseBoost = false;
      this.boostIds.delete(e.pointerId);
      if (e.pointerId === this.id) { this.id = null; ui.stick(0, 0, 0, 0, false); }
    };
    window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true); // capture, so nothing can swallow a release
    window.addEventListener('blur', () => { this.keys.clear(); this.id = null; this.boostIds.clear(); this.mouseBoost = false; ui.stick(0, 0, 0, 0, false); });
    document.addEventListener('mouseleave', () => { this.mouse = null; });
    window.addEventListener('keydown', (e) => { if (/^(Arrow|Space|Key[WASD])/.test(e.code)) { e.preventDefault(); this.keys.add(e.code); if (e.code !== 'Space') this.usingKeys = true; } });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    for (const t of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu']) document.addEventListener(t, (e) => { if (!e.target.closest?.('a')) e.preventDefault(); }, { passive: false });
  }
  /** Forget every touch. Called at the start of each flight. */
  clear() { this.id = null; this.boostIds.clear(); this.mouseBoost = false; this.ui.stick(0, 0, 0, 0, false); }
  update(dt) {
    const k = (...c) => (c.some((v) => this.keys.has(v)) ? 1 : 0), dead = (v, d) => (Math.abs(v) < d ? 0 : (v - Math.sign(v) * d) / (1 - d));
    let x = 0, y = 0;
    if (this.id !== null) {
      x = dead((this.px - this.ox) / this.R, .04); y = dead(-(this.py - this.oy) / this.R, .08);
      this.ui.stick(this.ox, this.oy, this.px - this.ox, this.py - this.oy, true);
    } else if (this.usingKeys) {
      x = k('ArrowRight', 'KeyD') - k('ArrowLeft', 'KeyA'); y = k('ArrowUp', 'KeyW') - k('ArrowDown', 'KeyS');
    } else if (this.mouse) {
      const h = this.stage.h * .42; x = dead(Math.max(-1, Math.min(1, (this.mouse[0] - this.stage.w / 2) / h)), .08); y = dead(Math.max(-1, Math.min(1, -(this.mouse[1] - this.stage.h / 2) / h)), .1);
    }
    const e = this.usingKeys ? 1 - Math.exp(-dt * 9) : 1;
    this.x += (x - this.x) * e; this.y += (y - this.y) * e;
    this.boost = this.boostIds.size > 0 || !!this.mouseBoost || this.keys.has('Space');
    this.ui.boost(this.boost);
  }
}
