// Hairline figure, written with the hairline-create skill and checked with its look.mjs.
// The source of truth for edits: change it here, then re-check it as docs/vizmo-design-system.md says.
import { HL } from "./kernel";

/**
 * Deutschland: Germany as a field of round pillars inside its own border,
 * laid on the ground. At rest Osnabrück stands tall and lit, where vizmo
 * starts, and the seven largest cities rise a little. The pointer picks the
 * nearest of those eight cities; the land rises around it and falls off with
 * distance, spreading out from the city on the lift curve. The read-out names
 * the city. The slider is the reach, in cells.
 *
 * The pattern: one of many over a field. A discrete pick (tweens, a stagger by
 * distance) drives a falloff, and the hit test is the ground plane.
 */
const {
  Cam, fillet, fit, facing, poly, prism, proj, unproj, circ, tween, tset, tval, tdone,
  flatDot, mk, place, pointer, put, register, disposer, solid,
} = HL;

const K = 6, STEP = 10, ROW = 8.66, RP = 3.1, HMAX = 34, BASE = 1.6, Q = Math.SQRT1_2;
/** lon/lat to the map's own axes in world units: e runs east, s runs south. */
const geo = (lon, lat) => [((lon - 10.4) * 70) / K, ((51.2 - lat) * 111) / K];
/** The map turned onto the iso ground so north points up the screen. */
const world = (e, s) => [(e + s) * Q, (s - e) * Q];
const back = (x, y) => [(x - y) * Q, (x + y) * Q];

const BORDER = [
  [8.6, 55.05], [9.45, 54.82], [10.05, 54.45], [11.0, 54.35], [11.65, 54.12], [12.3, 54.22], [13.1, 54.45], [13.75, 54.55],
  [14.25, 53.9], [14.4, 53.3], [14.75, 52.6], [14.62, 51.8], [15.0, 51.1], [14.3, 50.88], [13.5, 50.6], [12.3, 50.25],
  [12.5, 49.7], [13.4, 49.1], [13.8, 48.75], [13.0, 48.3], [12.85, 47.7], [12.2, 47.65], [11.1, 47.4], [10.2, 47.3],
  [9.6, 47.55], [8.6, 47.7], [7.6, 47.6], [7.65, 48.3], [8.2, 48.98], [7.4, 49.15], [6.4, 49.45], [6.4, 49.8],
  [6.1, 50.3], [6.0, 50.8], [6.2, 51.5], [5.95, 51.85], [6.8, 51.95], [7.0, 52.6], [7.2, 53.25], [8.0, 53.65],
  [8.55, 53.5], [8.9, 53.9], [8.75, 54.35], [8.85, 54.7],
].map(([lon, lat]) => geo(lon, lat));

const CITIES = [
  ["Osnabrück", 8.05, 52.28], ["Hamburg", 9.99, 53.55], ["Berlin", 13.4, 52.52], ["Düsseldorf", 6.78, 51.23],
  ["Köln", 6.96, 50.94], ["Frankfurt", 8.68, 50.11], ["Stuttgart", 9.18, 48.78], ["München", 11.58, 48.14],
].map(([name, lon, lat]) => ({ name, at: geo(lon, lat) }));

function inside(e, s) {
  let hit = false;
  for (let i = 0, j = BORDER.length - 1; i < BORDER.length; j = i++) {
    const [ei, si] = BORDER[i], [ej, sj] = BORDER[j];
    if (si > s !== sj > s && e < ((ej - ei) * (s - si)) / (sj - si) + ei) hit = !hit;
  }
  return hit;
}

/** The share of full height at u reaches from the city: 1 → .31 at 42% → .09 at the edge and beyond. */
const falloff = (u) =>
  u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875 : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.78, 2.6);
  const box = BORDER.map(([e, s]) => [...world(e, s), 0]).concat([[...world(...CITIES[2].at), HMAX]]);
  fit(C, box, 200, 166);
  const P = proj(C), front = facing(C);
  let reach = value, chosen = null;

  const g = mk("g", {}, svg);
  // The border on the ground, painted first so every pillar stands over it.
  const flat = BORDER.map(([e, s]) => world(e, s));
  mk("path", { class: "nf lo", d: poly(fillet(flat, flat.map(() => 2.5), 3).map(([x, y]) => P(x, y, 0))) }, g);

  // One pillar per cell of a staggered grid whose centre lies in the country, back to front
  // (by s, then e). Alternate rows shift half a step, so the pillars interleave like a field.
  const pillars = [];
  for (let j = 0; j < 18; j++) for (let i = 0; i < 12; i++) {
    const e = -55 + i * STEP + (j % 2) * STEP / 2, s = -72 + j * ROW;
    if (!inside(e, s)) continue;
    const [x, y] = world(e, s);
    const ring = circ(RP, 16).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
    const inner = circ(RP - 0.9, 16).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
    pillars.push({ e, s, x, y, ring, inner, el: solid(g), h0: BASE, tw: null, drawn: NaN, city: null });
  }
  // Each city takes the pillar nearest to it; Osnabrück stands tall at rest, the others a little.
  CITIES.forEach((c) => {
    const p = pillars.reduce((a, b) => (Math.hypot(b.e - c.at[0], b.s - c.at[1]) < Math.hypot(a.e - c.at[0], a.s - c.at[1]) ? b : a));
    c.p = p; p.city = c;
  });
  const home = CITIES[0];
  for (const p of pillars) {
    const d = Math.hypot(p.e - home.p.e, p.s - home.p.s) / STEP;
    p.h0 = p === home.p ? 22 : p.city ? 7 : BASE + 4 * Math.max(0, 1 - d / 1.6);
    p.tw = tween(p.h0);
  }

  // The pin: one dot on the lid of the lit pillar, moved in paint order to just after it.
  const pin = flatDot(g, C, 0.9, "dot");
  let lit = null;

  function draw(now) {
    let moving = false;
    for (const p of pillars) {
      const h = Math.max(0.6, tval(p.tw, now));
      if (!tdone(p.tw, now)) moving = true;
      if (h === p.drawn) continue;
      p.drawn = h;
      put(p.el, prism(P, front, p.ring, p.inner, 0, h));
    }
    const want = (chosen || home).p;
    if (want !== lit) {
      if (lit) lit.el.sil.classList.remove("hi");
      lit = want; lit.el.sil.classList.add("hi"); lit.el.g.after(pin);
    }
    place(pin, P(lit.x, lit.y, lit.drawn));
    return moving;
  }

  const B = register(stage, (dt, now) => draw(now));
  bag.add(B.unregister);

  function retarget() {
    const now = performance.now(), from = (chosen || home).p;
    for (const p of pillars) {
      const d = Math.hypot(p.e - from.e, p.s - from.s) / STEP;
      const h = chosen ? BASE + (HMAX - BASE) * falloff(d / reach) : p.h0;
      tset(p.tw, h, now, Math.round(d) * 45);
    }
    read.textContent = chosen ? chosen.name : "rest";
    B.wake();
  }

  function pick(pt) {
    const [x, y] = unproj(C, pt[0], pt[1], 0), [e, s] = back(x, y);
    const near = pillars.some((p) => Math.hypot(p.e - e, p.s - s) < STEP);
    if (!near) return null;
    return CITIES.reduce((a, b) => (Math.hypot(b.at[0] - e, b.at[1] - s) < Math.hypot(a.at[0] - e, a.at[1] - s) ? b : a));
  }

  bag.add(pointer(stage, {
    move: (pt) => { const c = pick(pt); if (c !== chosen) { chosen = c; retarget(); } },
    leave: () => { if (chosen) { chosen = null; retarget(); } },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; if (chosen) retarget(); },
    destroy: bag.dispose,
  };
}

export const deutschland = {
  name: "deutschland",
  means: "Germany as a field of pillars: the land rises around the city under the pointer, starting from Osnabrück.",
  rules: [1, 2, 3, 5],
  range: [1.4, 2.4, 3.6],
  tour: [[126, 125], [289, 116], [234, 280], null],
  mount,
};
