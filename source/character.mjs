import { ball, box, join3, lathe, mat, pill, ring, rod } from './kit.mjs'
import { moves, states, once, things } from './own.mjs'
const PI = Math.PI
const toes = (r, up) => s => join3([[ball(r, 14, 10)], ...[-0.9, -0.3, 0.3, 0.9].map(a => [ball(r * 0.5, 10, 8), up ? [Math.sin(a) * r * 1.25, -Math.cos(a) * r * 1.25, 0.01] : [Math.sin(a) * 1.05, -0.2, Math.cos(a) * 1.05]])])
export default {
  name: 'Cicak', description: 'A house gecko who sticks to the glass and drops its tail when it is scared, with baby geckos as subagents.', moves, states, once, things,
  view: { zoom: 0.98, x: 0.06, y: 0 }, sounds: { ask: [[1568, 0, 1319], [1568, 0.11, 1319], [1568, 0.22, 1319], [1568, 0.33, 1319]], done: [[784, 0], [1047, 0.1], [1319, 0.2], [1568, 0.3, 1760]], 'oh-no': [[880, 0, 659], [659, 0.14, 494], [494, 0.28, 262]] }, tone: 1.8,
  measures: {
    headY: 0.72, headZ: 0.03, top: 1.4, faceInHead: true, keepHead: true, front: 0.34, face: { at: [0, 0.22, 0], eye: [0.25, 0.2, 0.175, 0.15], eyeTurn: 0.35, white: true, pupil: 0.62, pupilWide: 0.62, smile: [0, -0.075, 0.392], smileLean: 0.15, smileSize: 1.7, mouth: [0, -0.085, 0.36], cheek: [0.31, -0.06, 0.235, 0.8], browUp: 1.2, browOut: 0.1 },
    shoulder: [0.25, 0.55, 0.08], rest: [0.45, 0.32, 0.18], arm: 0.3, hand: 0.075, limb: 0.055, limbColor: '#f5c84f', handColor: '#ffe08f', handShape: () => toes(0.075, true)(), handUp: true, foot: [0.18, 0.075, 0.08, 0.12, 0.08, 0.16], footColor: '#ffe08f'
  },
  helperMeasures: { face: { at: [0, 0.22, 0], eye: [0.25, 0.2, 0.175, 0.17], eyeTurn: 0.35, white: true, pupil: 0.62, pupilWide: 0.7, smile: [0, -0.075, 0.392], smileLean: 0.15, smileSize: 1.5, mouth: [0, -0.085, 0.36], cheek: [0.31, -0.06, 0.235, 0.8], browUp: 1.2, browOut: 0.11 }, limbColor: '#ffe9b8', handColor: '#fff3d6', footColor: '#fff3d6' },
  shape({ o, put, chain, helper, D, status, type }) {
    const skin = helper ? type : mat('Skin', '#f5c84f'), belly = mat('Belly', '#fff3d6'), spot = mat('NoOutline Spot', helper ? '#fff3d6' : '#dd8a2f')
    put('Torso', o.Body, lathe([[0, 0.1], [0.18, 0.11], [0.28, 0.2], [0.32, 0.33], [0.3, 0.48], [0.245, 0.62], [0.19, 0.74], [0, 0.78]]), skin)
    put('Belly', o.Body, ball(1, 22, 14), belly, [0, 0.36, 0.155], [0.06, 0, 0], [0.215, 0.24, 0.175])
    put('Skull', o.Head, join3([[ball(1, 30, 20), [0, 0.2, 0.02], [0, 0, 0], [0.44, 0.25, 0.35]], [ball(1, 20, 14), [0, 0.33, -0.03], [0, 0, 0], [0.3, 0.2, 0.26]]]), skin)
    put('Jaw', o.Head, ball(1, 26, 14), belly, [0, 0.1, 0.06], [0, 0, 0], [0.4, 0.165, 0.325])
    put('Spots', o.Head, join3([[0, 0.525, 0.06, 0.05], [-0.09, 0.515, -0.04, 0.045], [0.1, 0.51, -0.03, 0.04], [0, 0.375, 0.285, 0.035], [-0.09, 0.34, 0.31, 0.024], [0.09, 0.34, 0.31, 0.024]].map(([x, y, z, r]) => [ball(r, 10, 8), [x, y, z], [0, 0, 0], [1, 0.6, 0.8]])), spot)
    put('SideSpots', o.Body, join3([[-0.27, 0.45, 0.1, 0.05], [-0.3, 0.33, 0.06, 0.04], [0.27, 0.45, 0.1, 0.05], [0.3, 0.33, 0.06, 0.04]].map(([x, y, z, r]) => [ball(r, 10, 8), [x, y, z], [0, 0, 0], [0.6, 1, 1]])), spot)
    chain('Tail', o.Body, [[0.05, 0.22, -0.2], [0.3, 0.12, -0.3], [0.58, 0.13, -0.26], [0.76, 0.32, -0.2], [0.72, 0.54, -0.16], [0.58, 0.55, -0.14]], s => 0.13 - 0.085 * s, 5, skin)
    put('Tongue1', o.Head, pill(0.034, 1).rotateX(PI / 2).translate(0, 0, 0.5), mat('Tongue', '#f0708a'), [0, 0.13, 0.33], [0, 0, 0], 0)
    put('Scarf', o.Body, join3([[ring(0.215, 0.055), [0, 0.7, 0.01], [PI / 2, 0, 0]], [box(0.1, 0.24, 0.05, 0.02), [0.13, 0.58, 0.235], [-0.25, 0.2, 0.25]]]), status)
    return {
      lid: skin,
      chains: [{ name: 'Tail', pose: p => [0, 1, 2, 3, 4].map(i => [0, 0.05 * Math.sin(p.u * PI * 4 - i * 0.7), (p.wag ?? 0.1) * Math.sin(p.u * PI * 2 * Math.max(1, Math.round(p.wagSpeed ?? 2)) - i * 0.8) + (p.tail ?? 0) * 0.25]) }], springs: [{ chain: 'Tail', on: 'body', tip: [0.7, 0.45, -0.2], dir: [0.8, 0.3, 0], gain: 0.5, most: 0.3 }],
      // tongue: how far out, and where to: [length, side, up]
      extra: (p, add) => { const s = Math.max(0, p.tailSize ?? 1); add('Tail0.scale', s < 0.05 ? [0.001, 0.001, 0.001] : [s, s, s]); const [l, side, up] = p.tongue ?? [0, 0, 0]; add('Tongue1.scale', l < 0.03 ? [0, 0, 0] : [1, 1, l]); const q = [Math.sin(-up / 2), Math.sin(side / 2)]; add('Tongue1.quaternion', [q[0] * Math.cos(side / 2), Math.cos(up / 2) * q[1], -q[0] * q[1], Math.cos(up / 2) * Math.cos(side / 2)]) }
    }
  }
}
