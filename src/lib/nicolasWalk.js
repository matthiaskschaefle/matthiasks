import {
  CanvasTexture,
  CatmullRomCurve3,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Vector3,
} from "three";

/*
 * Nicolas, the dog, walks from his place beside the table to the front of it
 * as the page scrolls, and back when it scrolls up.
 *
 * The scroll only says where on the path he should be. He gets up, turns, trots
 * there at his own pace and sits down facing the reader once he arrives or the
 * scroll stops. His idle loop (breathing, tail, ears, blinking) comes from the
 * model's clip and runs on inner nodes, so the two never fight over a node.
 *
 * Lengths are in units of the Blender file (table top is 3.3 wide). Blender's
 * x, y, z are x, -z, y here; `place` does the conversion.
 */

const SCALE = 1.1;
const FLOOR = -0.56;
/** From his place, around the right corner, along the front edge. */
const PATH = [
  [1.6, 0.84],
  [2.18, 0.08],
  [2.52, -0.95],
  [2.42, -2.0],
  [1.72, -2.72],
  [0.8, -3.06],
  [-0.15, -3.14],
];
const SIT_YAW = 0.64; // facing the reader
const STRIDE = 0.5; // path covered by one full cycle of the legs
const MAX_SPEED = 2.8;
const FOLLOW = 5; // damping towards the point the scroll asks for
const TURN = 9;
const STAND_SECONDS = 0.38;
const SIT_AFTER = 0.35; // seconds of standing still before he sits
const STANCE = 0.56; // share of the cycle a paw stays on the floor
const LIFT = 0.075;

// Diagonal pairs move together, the hind paw a little later: a small dog's trot.
const LEGS = [
  { id: "FE", side: 1, phase: 0 },
  { id: "TD", side: -1, phase: 0.06 },
  { id: "FD", side: -1, phase: 0.5 },
  { id: "TE", side: 1, phase: 0.56 },
];

const smooth = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const mix = (a, b, t) => a + (b - a) * t;
const place = (node, x, y, z) => node.position.set(x, z, -y);
const nearestTurn = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

function softShadow() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (let i = 0; i <= 10; i += 1) {
    const r = i / 10;
    glow.addColorStop(r, `rgba(26, 24, 18, ${0.5 * (1 - smooth(r))})`);
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  const mesh = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({
      map: new CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.004;
  mesh.renderOrder = -1;
  return mesh;
}

export function createNicolas(model) {
  const node = (name) => model.getObjectByName(name);
  const root = node("NICOLAS");
  const trunk = node("NICOLAS_TRONCO");
  const neck = node("NICOLAS_PESCOCO");
  const tail = node("NICOLAS_RABO");
  const thighs = { 1: node("NICOLAS_COXA_E"), [-1]: node("NICOLAS_COXA_D") };
  const legs = LEGS.map((leg) => {
    const paw = node(`NICOLAS_PERNA_${leg.id}`);
    let mesh = null;
    paw.traverse((child) => {
      if (child.isMesh) mesh = child;
    });
    return { ...leg, front: leg.id[0] === "F", paw, mesh };
  });
  root.scale.setScalar(SCALE);
  const shadow = softShadow();
  root.add(shadow);

  const curve = new CatmullRomCurve3(
    PATH.map(([x, y]) => new Vector3(x, y, 0)),
    false,
    "centripetal",
  );
  curve.arcLengthDivisions = 400;
  const length = curve.getLength();

  const state = { s: 0, speed: 0, yaw: SIT_YAW, stand: 0, gait: 0, stride: 0, still: 1 };
  const point = new Vector3();
  const tangent = new Vector3();

  const pose = () => {
    const { yaw, gait, stride } = state;
    const up = smooth(state.stand);
    const step = stride * up;
    curve.getPointAt(state.s / length, point);
    place(root, point.x, point.y, FLOOR);
    root.rotation.y = yaw;

    const bounce = 0.016 * step * Math.cos(4 * Math.PI * gait);
    // Leans into getting up, so the change of pose has some weight.
    const push = Math.sin(Math.PI * state.stand);
    place(trunk, 0, 0.12 + 0.04 * up, 0.25 + 0.225 * up + bounce - 0.02 * push);
    trunk.rotation.x = 0.977 * up;
    trunk.rotation.y = 0.05 * step * Math.sin(2 * Math.PI * gait);
    place(neck, 0, -0.03 - 0.045 * up, 0.66 + 0.02 * up);
    neck.rotation.x = -0.907 * up + 0.05 * push + 0.03 * step * Math.sin(4 * Math.PI * gait);
    tail.rotation.x = -0.384 * up;

    for (const { side, phase, front, paw, mesh } of legs) {
      const cycle = (((gait + phase) % 1) + 1) % 1;
      const reach = (STRIDE * STANCE) / SCALE;
      let ahead;
      let lift = 0;
      if (cycle < STANCE) {
        ahead = reach * (0.5 - cycle / STANCE);
      } else {
        const swing = (cycle - STANCE) / (1 - STANCE);
        ahead = reach * (smooth(swing) - 0.5);
        lift = LIFT * Math.sin(Math.PI * swing);
      }
      const dy = -ahead * step;
      const x = front ? mix(0.115, 0.125, up) : mix(0.265, 0.165, up);
      const y = front ? mix(-0.262, -0.27, up) : mix(-0.135, 0.245, up);
      place(paw, side * x, y + dy, lift * step + 0.03 * push * (front ? 0 : 1));
      const lean = front ? -0.1 * up - dy : (-0.2 * up - dy) * 1.6;
      mesh.morphTargetInfluences[0] = lean / 0.1;
      if (!front) {
        const thigh = thighs[side];
        place(thigh, side * (0.225 - 0.065 * up), 0.07 + 0.15 * up + dy * 0.35, 0.185 + 0.115 * up);
        thigh.scale.set(1 - 0.14 * up, 1 - 0.06 * up, 1 - 0.24 * up); // Blender x, z, y
        thigh.rotation.x = -1.05 * dy;
      }
    }
    shadow.scale.set(1.05, 1.15 + 0.15 * up, 1);
  };

  pose();

  return {
    /** `target` runs from 0 (his place) to 1 (front of the table). */
    update(target, delta) {
      const goal = clamp01(target) * length;
      const gap = goal - state.s;
      const far = Math.abs(gap) > (state.still > 0 ? 0.05 : 0.012);
      state.still = far ? 0 : state.still + delta;
      const wantsUp = far || state.still < SIT_AFTER;
      state.stand = clamp01(state.stand + ((wantsUp ? 1 : -1) * delta) / STAND_SECONDS);

      curve.getTangentAt(state.s / length, tangent);
      const way = gap < 0 ? -1 : 1;
      const heading = far ? Math.atan2(tangent.x * way, -tangent.y * way) : SIT_YAW;
      const off = nearestTurn(state.yaw, heading);
      const turned = off * (1 - Math.exp(-TURN * delta));
      state.yaw += turned;

      // He walks once he is up and faces the way he is going.
      const ready = smooth(clamp01((state.stand - 0.6) / 0.4)) * Math.max(0, Math.cos(off)) ** 2;
      const pace = far ? Math.min(MAX_SPEED, Math.abs(gap) * FOLLOW) * ready : 0;
      state.speed += (pace - state.speed) * (1 - Math.exp(-14 * delta));
      const walked = Math.min(state.speed * delta, Math.abs(gap));
      state.s = Math.min(length, Math.max(0, state.s + way * walked));

      state.gait += (walked + Math.abs(turned) * 0.16) / STRIDE;
      const moving = clamp01(state.speed / 0.7 + Math.abs(off) * 0.8);
      state.stride += (moving - state.stride) * (1 - Math.exp(-10 * delta));
      pose();
    },
    /** A fixed moment, for the poster and for reviews. */
    set(values) {
      Object.assign(state, values);
      if (values.progress !== undefined) {
        state.s = clamp01(values.progress) * length;
        if (values.yaw === undefined) {
          curve.getTangentAt(state.s / length, tangent);
          state.yaw = state.stand ? Math.atan2(tangent.x, -tangent.y) : SIT_YAW;
        }
      }
      pose();
    },
  };
}
