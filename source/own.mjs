// What only the gecko does: walls, flies, and a tail that comes off.
import { ball, box, INK, join3, lathe, pill, ring, rod } from './kit.mjs'
const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs
const tail = c => () => [[ball(1, 14, 10), c, [-0.12, 0.07, 0], [0, 0, 0], [0.1, 0.075, 0.075]], [ball(1, 14, 10), c, [0.0, 0.08, 0], [0, 0, 0.3], [0.12, 0.06, 0.06]], [ball(1, 14, 10), c, [0.13, 0.14, 0], [0, 0, 0.8], [0.11, 0.045, 0.045]], [ball(1, 12, 8), c, [0.2, 0.24, 0], [0, 0, 1.3], [0.08, 0.034, 0.034]]]
const chirp = () => [[box(0.13, 0.035, 0.03, 0.012), '#fffaf0', [0.07, 0, 0]]]
export const things = {
  lost: tail('#f5c84f'), lostBaby: tail('#ffe9b8'),
  clock: () => [[rod(0.36, 0.08, 0.36, 30), '#e23b3b', [0, 0, 0], [PI / 2, 0, 0]], [rod(0.3, 0.02, 0.3, 30), '#fffaf0', [0, 0, 0.045], [PI / 2, 0, 0]], ...[...Array(12)].map((_, i) => [box(0.018, i % 3 ? 0.03 : 0.06, 0.012, 0.005), INK, [sin(i * PI / 6) * 0.25, cos(i * PI / 6) * 0.25, 0.06], [0, 0, -i * PI / 6]])],
  long: () => [[box(0.022, 0.23, 0.014, 0.006), INK, [0, 0.1, 0]]], short: () => [[box(0.03, 0.15, 0.014, 0.006), INK, [0, 0.06, 0]], [ball(0.03, 8, 6), INK]],
  lamp: () => [[rod(0.014, 0.4), '#4b5563', [0, 0.36, 0]], [rod(0.2, 0.15, 0.06, 20), '#4b5563', [0, 0.1, 0]], [ball(0.095, 14, 10), '#fde047', [0, 0.0, 0]]],
  ceiling: () => [[box(2.8, 0.14, 0.8, 0.03), '#a8a29e', [0, 0.07, 0]]],
  brick1: () => [[box(0.36, 0.17, 0.1, 0.03), '#c2643f']], brick2: () => [[box(0.36, 0.17, 0.1, 0.03), '#d97757']], brick3: () => [[box(0.36, 0.17, 0.1, 0.03), '#c2643f']], brick4: () => [[box(0.36, 0.17, 0.1, 0.03), '#d97757']],
  c1: chirp, c2: chirp, c3: chirp,
  dish: () => [[lathe([[0, 0], [0.16, 0], [0.27, 0.05], [0.26, 0.065], [0, 0.03]], 22), '#ffffff'], [ball(1, 14, 8), '#5cb544', [0.02, 0.045, 0], [0, 0, 0], [0.18, 0.02, 0.11]]],
  sweat: () => [[ball(0.045, 10, 8), '#7dd3fc'], [rod(0.04, 0.09, 0.003), '#7dd3fc', [0, 0.055, 0]]]
}
export const once = ['Faint']
export function moves(D, { k, on, pop, blink, hop, wave, mod, jumpSq, breathe, puff, notes, zeds, spin, mix, clamp }) {
  const RL = [-D.rest[0], D.rest[1], D.rest[2]], RR = D.rest, f = D.front + 0.2, own = D.helper ? 'lostBaby' : 'lost'
  return {
    // Flat against the glass, slowly sliding down.
    Stick: [5, (t, u) => {
      const a = k(t, [0.1, 0], [0.6, 1], [4.2, 1], [4.8, 0]), y = k(t, [0.6, 0], [0.75, 0.1], [1.6, 0.1], [2.6, -0.12], [2.9, 0.1, 'snap'], [3.4, 0.1], [4.2, 0.0]), kn = on(t, 1, 1.15, 0.06) + on(t, 1.25, 1.4, 0.06)
      return { root: [0, y * a, 0.55 * a], sq: 0.05 * a, hL: mix(RL, [-0.52, 0.98 + y * a, 1.62 ].map((v, i) => (i === 2 ? 0.75 : v)), a), hR: mix(RR, [0.52, 0.98 + y * a, 0.75 + 0.1 * kn], a), palm: 2.6 * a, fL: [-0.1 * a, 0.03 * a, 0.12 * a, 0.9 * a], fR: [0.1 * a, 0.03 * a, 0.12 * a, 0.9 * a], look: [k(t, [1.6, 0], [1.9, -0.4], [2.3, 0.4], [2.7, 0]), 0.1], brow: [a, 0], mouth: 0.6 * on(t, 2.95, 4, 0.15), smile: 1.2, eye: blink(t, 1.7, 3.3), wag: 0.25, big: 1 + 0.15 * a, big2: 1 + 0.15 * a }
    }],
    // Scared: the tail stays behind, and a new one grows.
    DropTail: [6, (t, u) => {
      const off = t > 1 && t < 5.7, s = k(t, [0.98, 1], [1, 0], [4, 0], [4.6, 1.15, 'snap'], [5, 1]), a = on(t, 0.85, 2.2, 0.08, 0.4), wr = 0.5 * sin(t * 24) * k(t, [1, 1], [3.4, 0.7], [4.2, 0])
      return { root: [-0.06, hop(t, 0.95, 0.4, 0.2), 0], sq: jumpSq(t, 0.95, 0.4), tailSize: s, look: [k(t, [1.6, 0], [2, 0.6], [3.8, 0.6], [4.2, 0.4], [5, 0]), -0.25 * on(t, 1.8, 5, 0.3)], twist: 0.4 * on(t, 1.8, 4.9, 0.3), head: [0.08 * on(t, 1.8, 4), 0, 0], mouth: 0.9 * a, brow: [on(t, 0.9, 5), -0.8 * on(t, 0.9, 4)], smile: 1 - 1.9 * on(t, 0.9, 4.3, 0.2), happy: +(t > 4.8 && t < 5.6), eye: (1 + 0.15 * a) * blink(t, 2.6, 3.7), hL: mix(RL, [-0.52, 0.86, 0.3], a), hR: mix(RR, [0.52, 0.86, 0.3], a), wag: 0.3, p: { [own]: [0.5 + 0.03 * sin(t * 24), 0.02 + hop(t, 1, 0.35, 0.3), 0.45, off ? k(t, [4.4, 1.2], [5.2, 0]) : 0, 0, 0, wr] } }
    }],
    // Fast tongue, slow fly.
    Catch: [4, (t, u) => {
      const got = t > 1.72, l = k(t, [1.55, 0], [1.7, 0.62, 'out'], [1.74, 0.62], [1.95, 0, 'in']), fx = 0.62 + 0.12 * sin(t * 3), fy = 1.12 + 0.08 * sin(t * 5), n = k(t, [3.2, 0], [3.9, 1])
      const at = got && t < 1.95 ? mix([0.6, 1.1, 0.72], [0.05, 0.82, 0.45], (t - 1.74) / 0.21) : t < 1.75 ? mix([fx, fy, 0.6], [0.6, 1.1, 0.72], clamp((t - 1.3) * 3)) : [1.3 - 0.68 * n, 1.3 - 0.18 * n, 0.6]
      return { tongue: [l * 1.1, 0.95, 0.42], look: [0.5 * (1 - on(t, 1.9, 3.3, 0.2)), 0.15 * (1 - on(t, 1.9, 3.3, 0.2))], head: [0, 0.16 * (1 - on(t, 1.9, 3.3, 0.2)), 0], lean: 0.05, mouth: l > 0.05 ? 0.7 : t > 2 && t < 2.8 ? 0.15 + 0.2 * abs(sin(t * 14)) : 0, happy: +(t > 2.1 && t < 3.3), smile: 1.4, sq: -0.05 * on(t, 1.1, 1.6, 0.2) + breathe(u, 2), wag: 0.12 + 0.25 * on(t, 0.4, 1.6), wagSpeed: 3, eye: blink(t, 0.4), p: { fly: [...at, t > 1.95 && t < 3.2 ? 0 : 1.15 * (t < 1.95 ? 1 : Math.min(1, n * 5)), 0, PI, 0.2 * sin(t * 30)] } }
    }],
    // It has no eyelids to wipe them with.
    LickEye: [5, (t, u) => {
      const a = on(t, 0.8, 1.7, 0.2), b = on(t, 2.5, 3.4, 0.2), w = 0.12 * sin(t * 12)
      return { tongue: [0.5 * (a + b), a > 0 ? 0.95 + w : -0.95 - w, 1.0], eyeR: a > 0.5 ? 0.1 : 1, eyeL: b > 0.5 ? 0.1 : 1, eye: blink(t, 2.1, 4.4), look: [0.35 * a - 0.35 * b, 0.3 * (a + b)], head: [0, 0, -0.12 * a + 0.12 * b], mouth: a + b > 0.1 ? 0.3 : 0, smile: 1.3, happy: +(t > 3.6 && t < 4.3), sq: breathe(u, 2) }
    }],
    // Lives behind the clock.
    Clock: [6, (t, u) => {
      const x = k(t, [0.2, 0], [0.9, 1], [2.4, 1], [3, 0], [3.4, 0], [4, -1], [5.2, -1], [5.8, 0])
      return { root: [0.36 * x, 0.1 + 0.04 * abs(x), -0.3], size: 0.88, tilt: -0.3 * x, look: [-0.4 * x, -0.15], brow: [0.5, 0.4], smile: 0.4, eye: blink(t, 1.6, 3.2, 4.7), hL: [-0.36 , 0.68, 0.36], hR: [0.36, 0.68, 0.36], wag: 0.2, p: { clock: [0, 0.6, 0.42, 1.15], long: [0, 0.6, 0.5, 1.15, 0, 0, -u * PI * 2], short: [0, 0.6, 0.5, 1.15, 0, 0, -0.9 - u * PI / 6 * 0] } }
    }],
    // The ceiling is a floor too.
    Ceiling: [5, (t, u) => {
      const w = wave(u, 5), x = 0.2 * wave(u, 1)
      return { roll: PI, size: 0.84, root: [x, 1.36, 0], turn: 0, tilt: 0.05 * w, fL: [0, 0.07 * Math.max(0, w), 0], fR: [0, 0.07 * Math.max(0, -w), 0], look: [0.3 * wave(u, 1, 0.25), 0.1], smile: 1.3, eye: blink(t, 1.3, 3.6), rL: [-0.5, 0.66, 0.2], rR: [0.5, 0.66, 0.2], wag: 0.2, p: { ceiling: [0, 1.38, 0, 1] } }
    }],
    CeilingNap: [5, (t, u) => {
      const b = 0.5 + 0.5 * wave(u, 1, -0.25)
      return { roll: PI, size: 0.84, root: [0.06, 1.36, 0], sq: 0.03 * b, tilt: 0.05 * wave(u, 1), eye: 0.07, smile: 0.7, mouth: 0.14 * b, rL: [-0.44, 0.82 + 0.03 * b, 0.12], rR: [0.44, 0.82 + 0.03 * b, 0.12], wag: 0.05, p: { ceiling: [0, 1.38, 0, 1], zed1: zeds(u).zed1.map((v, i) => (i === 1 ? v - 0.62 : i === 0 ? v + 0.02 : v)), zed2: zeds(u).zed2.map((v, i) => (i === 1 ? v - 0.62 : i === 0 ? v + 0.02 : v)) } }
    }],
    // Up the wall without a rope.
    Climb: [3, (t, u) => {
      const w = wave(u, 3), c = Math.max(0, w), d = Math.max(0, -w), row = i => { const v = mod(u * 1 + i / 4); return [[-0.62, 0.2, 0.66, -0.16][i], 1.75 - 1.9 * v, -0.5, Math.min(1, v * 10, (1 - v) * 10)] }
      return { turn: PI - 0.5, size: 0.84, roll: 0.1 * w, root: [0.14, 0.12 + 0.05 * abs(w), 0], hL: [-0.42, 0.86 + 0.24 * w, 0.3], hR: [0.42, 0.86 - 0.24 * w, 0.3], palm: 2.8, fL: [-0.08, 0.12 + 0.14 * d, 0.06, 0.8], fR: [0.08, 0.12 + 0.14 * c, 0.06, 0.8], head: [-0.1, -0.75, 0], look: [-0.5, 0.1], smile: 1, eye: blink(t, 1.5), wag: 0.35, wagSpeed: 3, p: { brick1: row(0), brick2: row(1), brick3: row(2), brick4: row(3) } }
    }],
    // Cak, cak, cak.
    Chirp: [3, (t, u) => {
      const h = [0.35, 0.65, 0.95, 1.75, 2.05, 2.35].reduce((s, a) => s + on(t, a - 0.1, a + 0.15, 0.06), 0)
      return { mouth: 0.95 * h, head: [-0.16 * h, 0, 0], sq: 0.08 * h, look: [0, 0.08], brow: [1, 0], smile: 1.3, eye: blink(t, 1.4), hL: [-0.24, 0.66, 0.5], hR: [0.24, 0.66, 0.5], palm: 0.6, wag: 0.2, wagSpeed: 3, p: Object.fromEntries([[-0.35, 1], [0, 2], [0.35, 3]].map(([a, i]) => [`c${i}`, [0.6 + 0.05 * h, 0.92 + a * 0.55, 0.5, 1.3 * h, 0, 0, a]])) }
    }],
    Chase: [3, (t, u) => {
      const s = k(t, [0.2, 0], [1.9, PI * 6], [2.1, PI * 6]), g = on(t, 0.2, 1.95, 0.2), e = on(t, 2, 2.85, 0.15)
      return { turn: -s, root: [0, 0.05 * abs(sin(t * 18)) * g, 0], lean: 0.16 * g, tilt: 0.14 * sin(t * 9) * e, fL: [0, 0.12 * Math.max(0, sin(t * 18)) * g, 0], fR: [0, 0.12 * Math.max(0, -sin(t * 18)) * g, 0], rL: mix(RL, [-0.5, 0.5, 0.3], g), rR: mix(RR, [0.58, 0.46, -0.1], g), tail: 0.5 * g, happy: +(g > 0.3 || e > 0.3), smile: 1.4, mouth: 0.4 * e }
    }],
    Gift: [5, (t, u) => {
      const a = k(t, [0.3, 0], [0.8, 1, 'snap'], [4, 1], [4.5, 0]), y = 0.32 + 0.02 * wave(u, 4)
      return { lean: 0.08 * a, tilt: 0.05 * wave(u, 2) * a, happy: +(t > 1.2 && t < 3.8), smile: 1.4, brow: [0.8 * a, 0], look: [0, -0.1], eye: blink(t, 0.6, 4.2), hL: mix(RL, [-0.26, y, f], a), hR: mix(RR, [0.26, y, f], a), palm: 0.5, wag: 0.3, wagSpeed: 3, p: { dish: [0, y - 0.01, f + 0.05, 1.15 * clamp(a, 0, 1.1)], fly: [0, y + 0.15, f + 0.07, 1.2 * clamp(a, 0, 1.1), 0, -0.6, 0.1 * sin(t * 22) * on(t, 1.8, 2.8)], star1: [-0.62, 0.72, 0.6, 0.9 * on(t, 1.1, 2), 0, 0, t], star2: [0.5, 0.8, 0.75, on(t, 1.7, 2.8), 0, 0, -t] } }
    }],
    // The tail has the hammer; the hands are free.
    TailHammer: [2.4, (t, u) => {
      const v = mod(t, 0.8), a = k(v, [0, 0], [0.42, 1, 'out'], [0.5, 1], [0.6, 0, 'in'], [0.8, 0]), hit = on(v, 0.57, 0.78, 0.05)
      return { b: [-0.2, 0, 0], fL: [-0.2, 0, 0], fR: [-0.2, 0, 0], tail: -0.05 - 0.5 * (1 - a) + 0.25 * a, wag: 0, look: [0.4, -0.1], head: [0, 0.15, 0], smile: 1.3, happy: +(t > 1.7), brow: [0.5, 0], eye: hit > 0.4 ? 0.1 : 1, hL: [-0.08, 0.5, 0.46], hR: [-0.32, 0.44, 0.46], sq: -0.03 * hit, atTip: { bone: 'Tail4', at: [-0.12, 0.02, 0.02], things: { hammer: [0, -0.03, 0.06, 0.85, 0, 0, mix(-1.5, -0.35, a)] } }, p: { block: [0.6, 0, 0.35, 0.8], star1: [0.66, 0.34, 0.6, hit, 0, 0, t], star2: [0.88, 0.28, 0.55, 0.7 * hit, 0, 0, -t] } }
    }],
    // Each eye has its own opinion.
    TwoViews: [5, (t, u) => ({ lookL: [0.7 * wave(u, 1), 0.4 * wave(u, 2, 0.2)], lookR: [-0.7 * wave(u, 1, 0.1), 0.4 * wave(u, 2, 0.6)], eyeL: blink(t, 1.6), eyeR: blink(t, 2.9), smile: 0, mouth: 0.1, sq: 0.006 * wave(u, 2), wag: 0.03, rL: [-0.4, 0.24, 0.12], rR: [0.4, 0.24, 0.12] })],
    Warm: [5, (t, u) => ({
      root: [-0.05, -0.06, 0], size: 0.92, sq: -0.06 + 0.03 * wave(u, 1), look: [0.1, 0.3], head: [-0.16, 0, 0.05 * wave(u, 1)], happy: +(t > 0.8 && t < 4.2), eye: blink(t, 0.5), smile: 1.4, rL: [-0.44, 0.62 + 0.03 * wave(u, 2), 0.34], rR: [0.44, 0.62 - 0.03 * wave(u, 2), 0.34], palm: 1.8, wag: 0.12, wagSpeed: 1, p: { lamp: [0.02 * wave(u, 1), 1.4, 0.12, 1, 0, 0, 0.06 * wave(u, 1)] }
    })]
  }
}
export const states = {
  idle: ['Sit', 'LickEye', 'Warm', 'Look', 'Yawn', 'Ceiling'], thinking: ['Ponder', 'Idea', 'Pace', 'Ceiling'],
  running_tool: ['Climb', 'Type', 'TailHammer', 'Catch', 'Frenzy', 'Juggle', 'Sprint', 'Lift'], waiting_subagent: ['Clock', 'Tap', 'Watch', 'Whistle', 'LickEye'],
  needs_approval: ['Stick', 'Chirp', 'Wave', 'Sign', 'Hop', 'Bell'], your_turn: ['Gift', 'Cheer', 'Tada', 'Dance', 'Chase'],
  failed: ['DropTail', 'Rain', 'Dizzy', 'Sulk', 'Faint'], unresponsive: ['TwoViews', 'Droop', 'Doze', 'Stare'], ended: ['CeilingNap', 'Sleep', 'Flop'],
  planning: ['Blueprint', 'Checklist', 'Ponder', 'Idea'], typing: ['Type', 'Frenzy', 'Peck', 'Groove'], hammering: ['TailHammer', 'Hammer', 'Saw', 'Bonk', 'Lift'],
  searching: ['Catch', 'Magnify', 'Spyglass', 'Climb', 'Look'], completed: ['Chase', 'AllDone', 'Twirl', 'Tada', 'Cheer'], stopped: ['CeilingNap', 'Sleep', 'Flop']
}
