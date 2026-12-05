// Hairline figure, written with the hairline-create skill and checked with its look.mjs.
// The source of truth for edits: change it here, then re-check it as docs/vizmo-design-system.md says.
import { HL } from "./kernel";

/**
 * Wohnung: a small flat as a cutaway plan, tall walls at the back and the
 * near walls cut low, with a bed, a kitchen counter and a table. The front
 * door sits in the back wall with a smartlock on its leaf. The pointer is the
 * visitor: the closer it comes to the door, the further the door swings open
 * (one spring), and the room it stands in takes the bright edge. At rest the
 * door stands ajar and the lock is lit. The slider is how far the door reaches.
 *
 * The pattern: a field with one moving part. A spring follows the pointer's
 * distance, the hit test is the floor plane, and rooms are static rectangles.
 */
const {
  Cam, clamp, fit, facing, poly, prism, proj, rad, rrect, rings, unproj, spring, stepS,
  mk, pointer, put, register, disposer, solid,
} = HL;

const T = 1.5, HF = 24, HN = 5, HI = 16, DOOR = [12, 28], DH = 20, REST = 14, OPEN = 86;

const ROOMS = [
  { name: "Flur", box: [0, 0, 42, 36] },
  { name: "Wohnen", box: [42, 0, 120, 54] },
  { name: "Küche", box: [0, 36, 42, 90] },
  { name: "Bad", box: [42, 54, 74, 90] },
  { name: "Schlafen", box: [74, 54, 120, 90] },
];

// Walls and furniture as [x0, y0, x1, y1, z0, z1]. Back walls first, near walls last; the
// rest is sorted by its centre, back to front.
const FAR = [
  [-T, -T, T, 90 + T, 0, HF], [-T, -T, DOOR[0], T, 0, HF], [DOOR[1], -T, 120 + T, T, 0, HF], [DOOR[0], -T, DOOR[1], T, DH, HF],
];
const MID = [
  [42 - T, 0, 42 + T, 12, 0, HI], [42 - T, 26, 42 + T, 90, 0, HI], [0, 36 - T, 14, 36 + T, 0, HI], [28, 36 - T, 42, 36 + T, 0, HI],
  [42, 54 - T, 50, 54 + T, 0, HI], [62, 54 - T, 88, 54 + T, 0, HI], [100, 54 - T, 120, 54 + T, 0, HI], [74 - T, 54, 74 + T, 90, 0, HI],
  [4, 44, 13, 86, 0, 9], [80, 62, 114, 84, 0, 5], [70, 14, 94, 32, 0, 7],
].sort((a, b) => a[0] + a[2] + a[1] + a[3] - (b[0] + b[2] + b[1] + b[3]));
const NEAR = [[120 - T, -T, 120 + T, 90 + T, 0, HN], [-T, 90 - T, 120 + T, 90 + T, 0, HN]];

/** A ring turned by `a` radians about the hinge (hx, hy), normals included. */
const turn = (ring, a, hx, hy) => {
  const c = Math.cos(a), s = Math.sin(a);
  return ring.map((q) => ({ u: hx + q.u * c - q.v * s, v: hy + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 2.3);
  fit(C, [[-5, -5, -4], [125, -5, -4], [125, 95, -4], [-5, 95, -4], [0, 0, HF], [120, 0, HF], [0, 90, HF]], 200, 166);
  const P = proj(C), front = facing(C);
  let reach = value, over = null;

  const g = mk("g", {}, svg);
  const block = ([x0, y0, x1, y1, z0, z1], r = 1.4, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b), el = solid(g);
    put(el, prism(P, front, ring, inner, z0, z1));
    return el;
  };
  block([-5, -5, 125, 95, -4, 0], 7, 2.2);
  // The rooms' floors: a dim outline each, lit when the visitor stands in it.
  for (const r of ROOMS) {
    const [x0, y0, x1, y1] = r.box;
    r.el = mk("path", { class: "nf lo", d: poly(rrect(x0 + 4, y0 + 4, x1 - 4, y1 - 4, 3, 4).map((q) => P(q.u, q.v, 0))) }, g);
  }
  FAR.forEach((w) => block(w));

  // The door: a thin leaf hinged at the jamb, with the lock near its free edge, both turned by one spring.
  const leaf = solid(g), lock = solid(g);
  const LEAF = rrect(0, 0, DOOR[1] - DOOR[0], 1.2, 0.6, 3), LEAFI = rrect(0.4, 0.4, DOOR[1] - DOOR[0] - 0.4, 0.8, 0.3, 3);
  const LOCK = rrect(11.5, 1.2, 14.5, 3.2, 0.8, 3), LOCKI = rrect(12, 1.6, 14, 2.8, 0.4, 3);
  const angle = spring(REST, { eps: 0.05 });
  let drawn = NaN;
  function drawDoor() {
    if (angle.x === drawn) return;
    drawn = angle.x;
    const a = rad(angle.x);
    put(leaf, prism(P, front, turn(LEAF, a, DOOR[0], T), turn(LEAFI, a, DOOR[0], T), 0, DH));
    put(lock, prism(P, front, turn(LOCK, a, DOOR[0], T), turn(LOCKI, a, DOOR[0], T), 9, 13));
  }

  MID.forEach((w) => block(w, w[5] === HI ? 1.4 : 2, w[5] === HI ? 0.6 : 1));
  NEAR.forEach((w) => block(w));

  let room = null;
  function light() {
    for (const r of ROOMS) r.el.setAttribute("class", r === room ? "nf hi" : "nf lo");
    lock.sil.classList.toggle("hi", !room);
    read.textContent = room ? room.name : "rest";
  }

  const B = register(stage, (dt) => {
    const m = stepS(angle, dt);
    drawDoor();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    if (!over) { angle.t = REST; room = null; }
    else {
      const d = Math.hypot(over[0] - (DOOR[0] + DOOR[1]) / 2, over[1] - T);
      angle.t = REST + (OPEN - REST) * clamp(1 - d / reach, 0, 1);
      room = ROOMS.find((r) => over[0] >= r.box[0] && over[0] < r.box[2] && over[1] >= r.box[1] && over[1] < r.box[3]) || null;
    }
    light();
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  light();

  return {
    set: (v) => { reach = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

export const wohnung = {
  name: "wohnung",
  means: "A flat as a cutaway plan: the door swings open as the pointer comes near, and the room it stands in lights up.",
  rules: [1, 3, 4, 8],
  range: [32, 55, 85],
  tour: [[185, 125], [270, 186], [216, 234], null],
  mount,
};
