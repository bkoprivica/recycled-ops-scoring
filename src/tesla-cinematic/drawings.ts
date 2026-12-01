// Ported from Tesla DG Diagram.tsx at 5e96228e75e349be3fc08170649955ad70e30b3d.
// Drawing functions unchanged; only the React/requestAnimationFrame wrapper is removed.
import { a, type Pal } from "./palette";

// All drawings use a virtual 800×450 coordinate space.
const W = 800, H = 450, TAU = Math.PI * 2;
type C = CanvasRenderingContext2D;
type Draw = (ctx: C, t: number, p: Pal) => void;

function label(ctx: C, text: string, x: number, y: number, color: string, size = 16, align: CanvasTextAlign = "center") {
  ctx.save();
  ctx.shadowBlur = 0;
  ctx.font = `italic ${size}px "Playfair Display", serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
}
function caps(ctx: C, text: string, x: number, y: number, color: string, size = 12) {
  ctx.save();
  ctx.font = `600 ${size}px "Cinzel", serif`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.fillText(text.toUpperCase(), x, y);
  ctx.restore();
}
function glowDot(ctx: C, x: number, y: number, r: number, color: string) {
  ctx.beginPath();
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.shadowBlur = 0;
}
function orb(ctx: C, x: number, y: number, r: number, inner: string, outer: string) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
  g.addColorStop(0, inner);
  g.addColorStop(0.4, a(outer, 0.6));
  g.addColorStop(1, a(outer, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = inner;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
function arrow(ctx: C, x1: number, y1: number, x2: number, y2: number, color: string, w = 2) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 10 * Math.cos(ang - 0.4), y2 - 10 * Math.sin(ang - 0.4));
  ctx.lineTo(x2 - 10 * Math.cos(ang + 0.4), y2 - 10 * Math.sin(ang + 0.4));
  ctx.closePath(); ctx.fill();
}

const fieldlines: Draw = (ctx, t, p) => {
  const cx = W / 2, cy = H / 2, sep = 120;
  // dipole lines: parametric loops
  for (let k = 1; k <= 7; k++) {
    for (const s of [-1, 1]) {
      const R = 40 * k;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * Math.PI;
        const r = R * Math.sin(th) ** 2 * 1.6;
        const x = cx + r * Math.cos(th) * (sep / 120) * 1.4;
        const y = cy - s * r * Math.sin(th) * 0.9;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = a(k % 2 ? p.gold : p.cyan, 0.5 - k * 0.04);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // flowing sparks along line
      for (let j = 0; j < 2; j++) {
        const th = ((t * 0.00012 * (8 - k) + j * 0.5 + k * 0.13) % 1) * Math.PI;
        const r = R * Math.sin(th) ** 2 * 1.6;
        glowDot(ctx, cx + r * Math.cos(th) * 1.63, cy - s * r * Math.sin(th) * 0.9, 2.2, k % 2 ? p.gold : p.cyan);
      }
    }
  }
  orb(ctx, cx, cy, 16, p.parchment, p.amber);
  label(ctx, "E  — strain", 120, 60, p.gold, 18, "left");
  label(ctx, "B  — circulation", 680, 60, p.cyan, 18, "right");
  caps(ctx, "a real field of force", cx, H - 24, a(p.parchment, 0.7));
};

const medium: Draw = (ctx, t, p) => {
  // flow field streaks
  for (let i = 0; i < 260; i++) {
    const x0 = ((i * 97.13) % W), y0 = ((i * 53.71) % H);
    const ph = t * 0.0004 + i;
    const ang = Math.sin(x0 * 0.01 + t * 0.0003) + Math.cos(y0 * 0.013 - t * 0.0002);
    const len = 14;
    const ox = Math.cos(ang) * len, oy = Math.sin(ang) * len;
    const dx = ((t * 0.02 + i * 7) % 40) * Math.cos(ang) * 0.3;
    ctx.strokeStyle = a(i % 4 === 0 ? p.cyan : p.gold, 0.18 + 0.2 * (0.5 + 0.5 * Math.sin(ph)));
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0 + dx, y0); ctx.lineTo(x0 + dx + ox, y0 + oy); ctx.stroke();
  }
  const vars: [string, string, number, number][] = [
    ["ρₐ", "density", 140, 120], ["u", "velocity", 400, 90], ["P", "polarization", 660, 120],
    ["s", "entropy", 230, 330], ["Πₐ", "pressure", 570, 330],
  ];
  vars.forEach(([sym, name, x, y], i) => {
    const pulse = 1 + 0.08 * Math.sin(t * 0.002 + i);
    ctx.beginPath();
    ctx.strokeStyle = a(p.gold, 0.7);
    ctx.fillStyle = a(p.cosmic, 0.85);
    ctx.lineWidth = 1.5;
    ctx.arc(x, y, 38 * pulse, 0, TAU); ctx.fill(); ctx.stroke();
    label(ctx, sym, x, y + 8, p.parchment, 26);
    caps(ctx, name, x, y + 62, a(p.gold, 0.85), 11);
  });
};

const vortex: Draw = (ctx, t, p) => {
  const cx = W / 2, cy = H / 2;
  for (let arm = 0; arm < 5; arm++) {
    ctx.beginPath();
    for (let i = 0; i < 160; i++) {
      const r = 6 + i * 1.35;
      const th = arm * (TAU / 5) + i * 0.06 - t * 0.0012 * (1 + 40 / (r + 10));
      const x = cx + r * Math.cos(th) * 1.5, y = cy + r * Math.sin(th) * 0.8;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = a(arm % 2 ? p.cyan : p.gold, 0.55);
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  for (let i = 0; i < 90; i++) {
    const r = ((i * 37) % 210) + 10;
    const th = i * 2.39 - t * 0.0015 * (1 + 60 / (r + 10));
    glowDot(ctx, cx + r * Math.cos(th) * 1.5, cy + r * Math.sin(th) * 0.8, 1.4, i % 3 ? p.gold : p.cyan);
  }
  orb(ctx, cx, cy, 14 + 2 * Math.sin(t * 0.003), p.parchment, p.amber);
  label(ctx, "ω = ∇ × u", 110, 70, p.cyan, 20, "left");
  label(ctx, "Density proxy: ρₘ = α|ω|² + βρₐχ", 690, 400, p.gold, 18, "right");
};

const poynting: Draw = (ctx, t, p) => {
  const y = H / 2;
  // conductor
  ctx.fillStyle = a(p.amber, 0.25); ctx.fillRect(40, y - 8, W - 80, 16);
  ctx.strokeStyle = a(p.amber, 0.7); ctx.strokeRect(40, y - 8, W - 80, 16);
  // slow charge drift
  for (let i = 0; i < 30; i++) {
    const x = 40 + ((i * 26 + t * 0.004) % (W - 80));
    glowDot(ctx, x, y, 2, p.amber);
  }
  // E arrows (vertical) and H loops; S flows along in the field
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 78;
    const ph = Math.sin(t * 0.002 - i * 0.7);
    arrow(ctx, x, y - 30, x, y - 30 - 50 * (0.6 + 0.4 * ph), a(p.gold, 0.85), 1.6);
    ctx.beginPath(); ctx.strokeStyle = a(p.cyan, 0.6); ctx.lineWidth = 1.4;
    ctx.ellipse(x, y + 60, 16, 30 * (0.6 + 0.4 * ph), 0, 0, TAU); ctx.stroke();
  }
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 14; i++) {
      const x = ((i * 60 + t * 0.12 * (1 + r * 0.2)) % (W + 40)) - 20;
      const yy = y - 140 - r * 28;
      arrow(ctx, x, yy, x + 22, yy, a(p.parchment, 0.5 + 0.15 * r), 1.4);
    }
  }
  label(ctx, "E", 60, y - 70, p.gold, 22);
  label(ctx, "H", 60, y + 70, p.cyan, 22);
  label(ctx, "S = E × H   (fast energy flow)", W / 2, 40, p.parchment, 20);
  caps(ctx, "slow charge drift  J_m", W / 2, y + 140, a(p.amber, 0.9));
};

const stress: Draw = (ctx, t, p) => {
  const cx = W / 2, cy = H / 2 + 10;
  // pressure gradient background (higher pressure far away)
  for (let r = 220; r > 40; r -= 18) {
    ctx.beginPath(); ctx.strokeStyle = a(p.cosmic, 0.9); ctx.lineWidth = 1;
    ctx.setLineDash([3, 6]); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  }
  // inward arrows: −∇Π
  for (let i = 0; i < 16; i++) {
    const th = (i / 16) * TAU;
    const k = (t * 0.0006 + i * 0.07) % 1;
    const r1 = 210 - k * 120, r2 = r1 - 26;
    arrow(ctx, cx + r1 * Math.cos(th), cy + r1 * Math.sin(th) * 0.85, cx + r2 * Math.cos(th), cy + r2 * Math.sin(th) * 0.85, a(p.gold, 1 - k * 0.6), 1.8);
  }
  orb(ctx, cx, cy, 30, p.parchment, p.amber);
  // balance bar
  const bx = 600, by = 70;
  const terms: [string, string, number][] = [["−∇Πₐ", p.gold, 0.8], ["∇·T_em", p.cyan, 0.35 + 0.15 * Math.sin(t * 0.0015)], ["∇·τₐ", p.amber, 0.25]];
  terms.forEach(([n, c, v], i) => {
    ctx.fillStyle = a(c, 0.85); ctx.fillRect(bx, by + i * 34, v * 160, 14);
    label(ctx, n, bx - 10, by + i * 34 + 13, c, 16, "right");
  });
  label(ctx, "Qgrav ≃ −∇Πₐ + ∇·T_em + ∇·τₐ", 40, 40, p.parchment, 18, "left");
};

const entropy: Draw = (ctx, t, p) => {
  const cx = 300, cy = H / 2;
  for (let i = 0; i < 9; i++) {
    const r = ((t * 0.05 + i * 40) % 360);
    ctx.beginPath(); ctx.strokeStyle = a(i % 2 ? p.cyan : p.gold, Math.max(0, 0.7 - r / 400)); ctx.lineWidth = 1.5;
    ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
  }
  glowDot(ctx, cx, cy, 6, p.amber);
  label(ctx, "Σ ≥ 0", cx, cy + 34, p.amber, 18);
  // fading clock
  const kx = 640, ky = 170, fade = 0.35 + 0.25 * Math.sin(t * 0.001);
  ctx.beginPath(); ctx.strokeStyle = a(p.parchment, fade); ctx.lineWidth = 2; ctx.arc(kx, ky, 60, 0, TAU); ctx.stroke();
  for (let i = 0; i < 12; i++) { const th = i * TAU / 12; ctx.beginPath(); ctx.moveTo(kx + 52 * Math.cos(th), ky + 52 * Math.sin(th)); ctx.lineTo(kx + 58 * Math.cos(th), ky + 58 * Math.sin(th)); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + 40 * Math.cos(t * 0.0008), ky + 40 * Math.sin(t * 0.0008)); ctx.stroke();
  caps(ctx, "common monotonic clock", kx, ky + 95, a(p.parchment, 0.8));
  label(ctx, "∂t = σ̇ ∂σ  (σ̇ > 0)", 640, 360, p.cyan, 20);
};

const transport: Draw = (ctx, t, p) => {
  const streams: [string, string, number][] = [["J_s  entropy", p.cyan, 90], ["E × H  Poynting", p.gold, 225], ["q_h  heat flux", p.amber, 360]];
  const mx = 560, my = H / 2;
  streams.forEach(([n, c, y0]) => {
    ctx.beginPath(); ctx.strokeStyle = a(c, 0.45); ctx.lineWidth = 2;
    ctx.moveTo(40, y0); ctx.bezierCurveTo(300, y0, 380, my, mx, my); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const k = (t * 0.00025 + i / 6) % 1;
      const u = 1 - k;
      const x = u ** 3 * 40 + 3 * u * u * k * 300 + 3 * u * k * k * 380 + k ** 3 * mx;
      const y = u ** 3 * y0 + 3 * u * u * k * y0 + 3 * u * k * k * my + k ** 3 * my;
      glowDot(ctx, x, y, 2.6, c);
    }
    label(ctx, n, 50, y0 - 12, c, 16, "left");
  });
  ctx.lineWidth = 4; ctx.strokeStyle = a(p.parchment, 0.8);
  ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(W - 40, my); ctx.stroke();
  for (let i = 0; i < 8; i++) glowDot(ctx, mx + ((t * 0.08 + i * 30) % (W - 40 - mx)), my, 3, p.parchment);
  orb(ctx, mx, my, 10, p.parchment, p.gold);
  label(ctx, "F", W - 60, my - 18, p.parchment, 28);
  label(ctx, "→ Πₐ  → g_T", W - 60, my + 40, p.gold, 16, "right");
};

const tubes: Draw = (ctx, t, p) => {
  const mid = W / 2;
  ctx.strokeStyle = a(p.gold, 0.35); ctx.setLineDash([4, 6]);
  ctx.beginPath(); ctx.moveTo(mid, 30); ctx.lineTo(mid, H - 30); ctx.stroke(); ctx.setLineDash([]);
  // isotropic: blob spreading and fading, cycles
  const k = (t * 0.00025) % 1;
  for (let i = 0; i < 120; i++) {
    const ang = i * 2.39, rr = Math.sqrt((i * 13) % 100) * (10 + k * 14);
    glowDot(ctx, 200 + rr * Math.cos(ang), H / 2 + rr * Math.sin(ang), 1.6, a(p.amber, 1 - k));
  }
  caps(ctx, "isotropic diffusion", 200, H - 30, a(p.parchment, 0.8));
  label(ctx, "ψ̂ ∝ e^(−D|k|²t)", 200, 50, p.amber, 18);
  // anisotropic tubes
  for (let tube = 0; tube < 3; tube++) {
    const y = 130 + tube * 95;
    const wob = (x: number) => y + 6 * Math.sin(x * 0.03 + t * 0.002 + tube);
    const g = ctx.createLinearGradient(0, y - 12, 0, y + 12);
    g.addColorStop(0, a(p.cyan, 0)); g.addColorStop(0.5, a(p.cyan, 0.4)); g.addColorStop(1, a(p.cyan, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let x = mid + 30; x <= W - 30; x += 6) ctx.lineTo(x, wob(x) - 12);
    for (let x = W - 30; x >= mid + 30; x -= 6) ctx.lineTo(x, wob(x) + 12);
    ctx.fill();
    for (let i = 0; i < 10; i++) {
      const x = mid + 30 + ((t * 0.09 + i * 34 + tube * 11) % (W - 60 - mid));
      glowDot(ctx, x, wob(x), 2.2, p.parchment);
    }
  }
  for (const y of [130, 225, 320]) {
    for (const x of [480, 560, 640, 720]) {
      arrow(ctx, x, y - 35, x, y - 15, a(p.gold, 0.75), 1.3);
      arrow(ctx, x, y + 35, x, y + 15, a(p.gold, 0.75), 1.3);
    }
  }
  caps(ctx, "anisotropy + transverse confinement", 600, H - 30, a(p.parchment, 0.8));
  label(ctx, "ℓ⊥ = √(D⊥ / κ_F)", 600, 50, p.cyan, 20);
};

const earthsun: Draw = (ctx, t, p) => {
  const sx = 130, sy = H / 2, ex = 560, ey = H / 2;
  orb(ctx, sx, sy, 46, p.parchment, p.amber);
  caps(ctx, "Π_sol", sx, sy + 110, a(p.amber, 0.9));
  // radiant streams sun → earth
  for (let i = 0; i < 26; i++) {
    const k = (t * 0.0002 + i / 26) % 1;
    const yy = sy + Math.sin(i * 1.7) * 60 * (1 - k);
    glowDot(ctx, sx + 50 + k * (ex - sx - 110), yy, 1.8, a(p.amber, 0.4 + 0.6 * (1 - k)));
  }
  // earth atmospheric shells
  for (let r = 0; r < 4; r++) {
    ctx.beginPath(); ctx.strokeStyle = a(p.cyan, 0.5 - r * 0.1); ctx.lineWidth = 1.2;
    ctx.arc(ex, ey, 70 + r * 22 + 3 * Math.sin(t * 0.002 + r), 0, TAU); ctx.stroke();
  }
  const g = ctx.createRadialGradient(ex - 15, ey - 15, 5, ex, ey, 55);
  g.addColorStop(0, p.cyan); g.addColorStop(1, p.cosmic);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 52, 0, TAU); ctx.fill();
  // rotation marks
  const rot = t * 0.0008;
  ctx.strokeStyle = a(p.parchment, 0.6);
  ctx.beginPath(); ctx.ellipse(ex, ey, 52, 14, 0, rot % TAU, (rot % TAU) + 2); ctx.stroke();
  // inward pressure arrows
  for (let i = 0; i < 12; i++) {
    const th = i * TAU / 12, k = (t * 0.0007 + i * 0.09) % 1;
    const r1 = 175 - k * 50;
    arrow(ctx, ex + r1 * Math.cos(th), ey + r1 * Math.sin(th), ex + (r1 - 22) * Math.cos(th), ey + (r1 - 22) * Math.sin(th), a(p.gold, 0.9 - k * 0.5), 1.6);
  }
  caps(ctx, "Π_geo", ex, ey + 6, p.parchment, 12);
  caps(ctx, "Π_atm", ex + 120, ey - 110, a(p.cyan, 0.9));
  caps(ctx, "Π_rot", ex + 150, ey + 120, a(p.parchment, 0.8));
  label(ctx, "Πₐ⁽ᴱ⁾ = Π_geo + Π_atm + Π_sol + Π_rot", W / 2, 34, p.gold, 18);
};

const parallels: Draw = (ctx, t, p) => {
  const cx = W / 2, cy = H / 2 + 10;
  orb(ctx, cx, cy, 22, p.parchment, p.gold);
  caps(ctx, "Tesla reconstruction", cx, cy + 62, p.gold, 12);
  const nodes: [string, string, string][] = [
    ["Verlinde", "F Δx = T ΔS", p.cyan], ["Connes–Rovelli", "thermal time", p.cyan],
    ["Dehghani", "Brans-Dicke-Maxwell", p.amber], ["Alfvén", "magnetohydrodynamics", p.amber],
  ];
  nodes.forEach(([n, d, c], i) => {
    const th = i * TAU / 4 + t * 0.00015 + 0.6;
    const x = cx + 290 * Math.cos(th), y = cy + 150 * Math.sin(th);
    ctx.strokeStyle = a(c, 0.35); ctx.setLineDash([2, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    const k = (t * 0.0005 + i * 0.25) % 1;
    glowDot(ctx, x + (cx - x) * k, y + (cy - y) * k, 2, c);
    glowDot(ctx, x, y, 7, c);
    caps(ctx, n, x, y - 18, p.parchment, 13);
    label(ctx, d, x, y + 26, c, 14);
  });
};

const regimes: Draw = (ctx, t, p) => {
  const x0 = 90, y0 = 390, x1 = 740, y1 = 50;
  ctx.strokeStyle = a(p.gold, 0.6); ctx.lineWidth = 1.2;
  arrow(ctx, x0, y0, x1, y0, a(p.gold, 0.7), 1.2);
  arrow(ctx, x0, y0, x0, y1, a(p.gold, 0.7), 1.2);
  label(ctx, "Λ_F  (anisotropy)", x1, y0 + 30, p.gold, 16, "right");
  ctx.save(); ctx.translate(50, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); label(ctx, "Re_a · Ξ_em", 0, 0, p.gold, 16); ctx.restore();
  const cells: [string, number, number, string][] = [
    ["Weak stress / low flow", x0 + 10, y0 - 170, p.cosmic], ["Directional transport", x0 + 330, y0 - 170, p.cyan],
    ["Field-active", x0 + 10, y1 + 10, p.amber], ["Anisotropic & field-active", x0 + 330, y1 + 10, p.gold],
  ];
  cells.forEach(([n, x, y, c]) => {
    ctx.fillStyle = a(c, 0.18); ctx.strokeStyle = a(c, 0.6);
    ctx.fillRect(x, y, 310, 160); ctx.strokeRect(x, y, 310, 160);
    caps(ctx, n, x + 155, y + 86, p.parchment, 15);
  });
  // trajectory point
  const k = (Math.sin(t * 0.0004) + 1) / 2;
  const px = x0 + 60 + k * 560, py = y0 - 60 - k * k * 260;
  ctx.beginPath(); ctx.strokeStyle = a(p.parchment, 0.4); ctx.setLineDash([3, 4]);
  for (let i = 0; i <= 40; i++) { const kk = i / 40; const xx = x0 + 60 + kk * 560, yy = y0 - 60 - kk * kk * 260; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
  ctx.stroke(); ctx.setLineDash([]);
  orb(ctx, px, py, 6, p.parchment, p.gold);
};


/** New chapter diagrams use the existing 800 × 450 stage and Lovable palette. */
const memory: Draw = (ctx, t, p) => {
  const cx=205, cy=205;
  const halo=ctx.createRadialGradient(cx,cy,8,cx,cy,165);
  halo.addColorStop(0,a(p.cyan,.35)); halo.addColorStop(1,a(p.cyan,0));
  ctx.fillStyle=halo; ctx.fillRect(20,25,370,360);
  for(let j=0;j<4;j++){
    ctx.beginPath();
    for(let i=0;i<160;i++){
      const r=5+i*.92, th=j*TAU/4+i*.034+t*.00006;
      const x=cx+r*Math.cos(th), y=cy+.65*r*Math.sin(th);
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.strokeStyle=a(j%2?p.gold:p.cyan,.7); ctx.lineWidth=3;ctx.stroke();
  }
  for(let i=0;i<105;i++){
    const r=12+(i*37)%150,th=i*2.39+t*.000035;
    glowDot(ctx,cx+r*Math.cos(th),cy+r*.65*Math.sin(th),1.15,i%4?p.gold:p.cyan);
  }
  orb(ctx,cx,cy,9,p.parchment,p.amber);
  caps(ctx,"persistent medium memory",cx,402,p.gold,14);
  const x0=446,y0=343,ww=310,hh=220;
  arrow(ctx,x0,y0,x0+ww,y0,a(p.parchment,.7),1.2);
  arrow(ctx,x0,y0,x0,y0-hh,a(p.parchment,.7),1.2);
  for(let k=0;k<2;k++){
    ctx.beginPath();
    for(let i=0;i<=120;i++){
      const r=1+4*i/120;
      const val=k===0?1/r:Math.exp(1-r)*(1+r)/(2*r*r);
      const x=x0+5+(ww-12)*i/120,y=y0-10-val*(hh-27);
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.strokeStyle=k===0?p.cyan:p.gold;ctx.lineWidth=2.6;ctx.stroke();
  }
  caps(ctx,"schematic acceleration",600,83,p.parchment,12);
  label(ctx,"required 1/r",650,180,p.cyan,17);
  label(ctx,"screened memory",630,302,p.gold,16);
  label(ctx,"radius",600,374,p.parchment,14);
  caps(ctx,"model comparison, not data",600,410,a(p.parchment,.65),10);
};
const interference: Draw = (ctx,t,p) => {
  const sy=225, slitX=240, ys=[165,285], screen=620;
  orb(ctx,55,sy,6,p.parchment,p.gold);
  arrow(ctx,72,sy,slitX-18,sy,a(p.gold,.75),1.5);
  ctx.strokeStyle=a(p.parchment,.7);ctx.lineWidth=7;
  ([[30,154],[176,274],[296,420]] as [number,number][]).forEach(([a0,b0])=>{ctx.beginPath();ctx.moveTo(slitX,a0);ctx.lineTo(slitX,b0);ctx.stroke();});
  ctx.save();ctx.beginPath();ctx.rect(slitX+3,20,screen-slitX-8,400);ctx.clip();
  ys.forEach((y,j)=>{
    glowDot(ctx,slitX,y,3,j?p.gold:p.cyan);
    for(let k=0;k<13;k++){
      const r=8+((k*35+t*.045)%435);
      ctx.beginPath();ctx.arc(slitX,y,r,-Math.PI/2,Math.PI/2);
      ctx.strokeStyle=a(j?p.gold:p.cyan,.30);ctx.lineWidth=1.4;ctx.stroke();
    }
  });
  ctx.restore();
  ctx.strokeStyle=a(p.parchment,.75);ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(screen,30);ctx.lineTo(screen,420);ctx.stroke();
  const intensity=(y:number)=>Math.pow(Math.cos((y-sy)*.043),2)*Math.exp(-Math.pow((y-sy)/145,2));
  for(let i=0;i<180;i++){
    const y=35+(i*137.5)%380;
    if((i*73%100)/100<intensity(y)) glowDot(ctx,screen+7+(i*19)%37,y,1.5,a(p.gold,.8));
  }
  ctx.beginPath();
  for(let y=30;y<=420;y+=2){const x=665+100*intensity(y);y===30?ctx.moveTo(x,y):ctx.lineTo(x,y);}
  ctx.strokeStyle=p.cyan;ctx.lineWidth=2;ctx.stroke();
  caps(ctx,"source",65,430,p.gold,12);caps(ctx,"two slits",240,430,p.gold,12);
  caps(ctx,"detector",680,430,p.gold,12);
  caps(ctx,"coherent alternatives",415,32,p.parchment,12);
};
const entanglement: Draw = (ctx,t,p) => {
  const cx=400,cy=220;
  const g=ctx.createRadialGradient(cx,cy,20,cx,cy,310);
  g.addColorStop(0,a(p.cyan,.16));g.addColorStop(1,a(p.cyan,0));
  ctx.fillStyle=g;ctx.fillRect(25,30,750,390);
  ctx.strokeStyle=a(p.cyan,.45);ctx.setLineDash([5,7]);ctx.lineWidth=1.3;
  ctx.beginPath();ctx.ellipse(cx,cy,325,145,0,0,TAU);ctx.stroke();ctx.setLineDash([]);
  for(const [i,x] of [150,650].entries()){
    orb(ctx,x,cy,18,p.parchment,i?p.gold:p.cyan);
    const ang = i ? 0.65 : -0.65;
    arrow(ctx,x-55*Math.cos(ang),cy-55*Math.sin(ang),x+55*Math.cos(ang),cy+55*Math.sin(ang),i?p.gold:p.cyan,2);
    caps(ctx,i?"station B":"station A",x,90,p.gold,16);
    label(ctx,"local measurement",x,345,p.parchment,16);
    ctx.beginPath();ctx.strokeStyle=a(p.gold,.3);ctx.arc(x,cy,48+3*Math.sin(t*.002+i),0,TAU);ctx.stroke();
  }
  caps(ctx,"joint quantum state",cx,185,p.cyan,15);
  label(ctx,"Nonseparable correlations",cx,221,p.parchment,21);
  label(ctx,"No controllable signal",cx,252,p.gold,17);
  caps(ctx,"Bell-local bound: 2",cx,406,p.parchment,13);
};
const topology: Draw = (ctx,t,p) => {
  for(const [side,x0] of [55,435].entries()){
    const cy=282;
    for(let i=0;i<4;i++){
      ctx.strokeStyle=a(p.parchment,.3);ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(x0+i*75,cy-20);ctx.lineTo(x0+75+i*75,cy+50);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x0+i*25,cy-20+i*23.3);ctx.lineTo(x0+225+i*25,cy-20+i*23.3);ctx.stroke();
    }
    for(let j=0;j<3;j++)for(let i=0;i<3;i++){
      const x=x0+38+i*75+j*25,y=cy-10+j*23;
      ctx.strokeStyle=a(side?p.gold:p.cyan,.75);ctx.lineWidth=1.3;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-30);ctx.stroke();
      ctx.beginPath();
      if(side){ctx.arc(x,y-48,18,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y-48,8,18,t*.0003+(i+j)*.4,0,TAU);}
      else {ctx.ellipse(x,y-56,9,26,0,0,TAU);}
      ctx.stroke();
      glowDot(ctx,x,y,1.8,p.parchment);
    }
    caps(ctx,side?"internal state space":"compact extra dimension",x0+150,85,side?p.gold:p.cyan,15);
    label(ctx,side?"internal modes":"geometric modes",x0+150,383,p.parchment,17);
  }
  ctx.strokeStyle=a(p.gold,.35);ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(400,35);ctx.lineTo(400,410);ctx.stroke();ctx.setLineDash([]);
};
const mass: Draw = (ctx,t,p) => {
  const cx=400,cy=220,rad=105;
  const pts=Array.from({length:3},(_,i)=>({x:cx+rad*Math.cos(i*TAU/3-Math.PI/2),y:cy+rad*Math.sin(i*TAU/3-Math.PI/2)}));
  const bg=ctx.createRadialGradient(cx,cy,12,cx,cy,190);
  bg.addColorStop(0,a(p.gold,.2));bg.addColorStop(1,a(p.cyan,0));ctx.fillStyle=bg;ctx.fillRect(180,10,440,420);
  for(let j=0;j<3;j++){
    const v=pts[j]!,w=pts[(j+1)%3]!,dx=w.x-v.x,dy=w.y-v.y,len=Math.hypot(dx,dy);
    for(let k=0;k<4;k++){
      ctx.beginPath();
      for(let i=0;i<=100;i++){
        const u=i/100,amp=(7+5*k)*Math.sin(Math.PI*u)*Math.sin(u*TAU*3-t*.002+k);
        const x=v.x+dx*u-dy/len*amp,y=v.y+dy*u+dx/len*amp;
        i?ctx.lineTo(x,y):ctx.moveTo(x,y);
      }
      ctx.strokeStyle=a(k%2?p.gold:p.cyan,.58);ctx.lineWidth=1.4;ctx.stroke();
    }
  }
  pts.forEach((v,i)=>{orb(ctx,v.x,v.y,17,p.parchment,i===0?p.amber:i===1?p.cyan:p.gold);label(ctx,"q",v.x,v.y+6,p.cosmic,20);});
  ctx.beginPath();ctx.strokeStyle=a(p.parchment,.28);ctx.setLineDash([3,5]);ctx.arc(cx,cy,166,0,TAU);ctx.stroke();ctx.setLineDash([]);
  caps(ctx,"interacting quarks & gluon fields",cx,32,p.gold,15);
  label(ctx,"QCD dynamics",cx,cy+9,p.parchment,20);
  caps(ctx,"illustrative hadron",cx,425,p.cyan,13);
};

export const draws = {
  fieldlines, medium, vortex, poynting, stress, entropy, transport, tubes, earthsun, parallels, regimes,
  memory, interference, entanglement, topology, mass,
};
export type DiagramKind = keyof typeof draws;
export const DIAGRAM_WIDTH = W;
export const DIAGRAM_HEIGHT = H;
