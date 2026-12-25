// Nuage de points en WebGL. Chaque point glisse de sa place actuelle vers la suivante, calculé par
// la carte graphique : on peut changer de disposition à tout moment, sans saut.
const FIELDS = ['from', 'to', 'extra']
const STRIDE = 12 // from : x, y, taille, opacité. to : idem. extra : ton de départ, ton d'arrivée, délai, fixe

const VERTEX = `
  attribute vec4 from;
  attribute vec4 to;
  attribute vec4 extra;
  uniform vec2 area;
  uniform vec3 sweep; // bord gauche, largeur, durée
  uniform float elapsed, duration, ratio;
  varying float alpha, tone, size;

  void main() {
    float t = clamp((elapsed - extra.z) / duration, 0.0, 1.0);
    t = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(2.0 - 2.0 * t, 3.0) / 2.0;
    vec4 dot = mix(from, to, t);
    float glow = elapsed < sweep.z ? (1.0 - extra.w) * max(0.0, 1.0 - abs((dot.x - sweep.x) / sweep.y - elapsed / sweep.z) * 14.0) : 0.0;
    alpha = max(dot.w, glow);
    tone = max(mix(extra.x, extra.y, t), glow);
    size = dot.z * ratio * (1.0 + glow * 0.4);
    gl_Position = vec4(dot.x / area.x * 2.0 - 1.0, 1.0 - dot.y / area.y * 2.0, 0.0, 1.0);
    gl_PointSize = size + 1.0;
  }
`

const FRAGMENT = `
  precision mediump float;
  varying float alpha, tone, size;

  void main() {
    float edge = length(gl_PointCoord - 0.5) * (size + 1.0) - size * 0.5;
    float ink = alpha * clamp(0.5 - edge, 0.0, 1.0);
    gl_FragColor = vec4(mix(vec3(0.957, 0.957, 0.965), vec3(0.604, 0.157, 1.0), tone) * ink, ink);
  }
`

const ease = t => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  FIELDS.forEach((name, i) => {
    const place = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(place)
    gl.vertexAttribPointer(place, 4, gl.FLOAT, false, STRIDE * 4, i * 16)
  })
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 1)
  return name => gl.getUniformLocation(program, name)
}

// Une disposition : { place(i) → [x, y, taille, opacité, ton], duration, delay(i) → ms, sweep, still(i) }
// Renvoie null sans WebGL : le récit se lit alors sans le nuage.
export function createDots(canvas, count) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return null

  const dots = new Float32Array(count * STRIDE)
  let uniform = createProgram(gl)
  let layout = null
  let started = 0
  let ends = 0
  let frame = 0
  let area = [1, 1]

  const draw = elapsed => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uniform('area'), ...area)
    gl.uniform3f(uniform('sweep'), ...(layout.sweep ?? [0, 1, 0]))
    gl.uniform1f(uniform('elapsed'), elapsed)
    gl.uniform1f(uniform('duration'), layout.duration)
    gl.uniform1f(uniform('ratio'), canvas.width / area[0])
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, count)
  }

  const tick = time => {
    const elapsed = time - started
    draw(elapsed)
    frame = elapsed < ends ? requestAnimationFrame(tick) : 0
  }

  // Fige les points là où ils sont, au milieu d'un trajet ou non.
  const settle = elapsed => {
    for (let at = 0; at < dots.length; at += STRIDE) {
      const t = ease(Math.min(Math.max((elapsed - dots[at + 10]) / layout.duration, 0), 1))
      for (let k = 0; k < 4; k++) dots[at + k] += (dots[at + 4 + k] - dots[at + k]) * t
      dots[at + 8] += (dots[at + 9] - dots[at + 8]) * t
    }
  }

  const upload = () => gl.bufferData(gl.ARRAY_BUFFER, dots, gl.DYNAMIC_DRAW)

  canvas.addEventListener('webglcontextlost', event => event.preventDefault())
  canvas.addEventListener('webglcontextrestored', () => {
    uniform = createProgram(gl)
    upload()
    draw(ends)
  })

  return {
    resize(width, height) {
      const ratio = Math.min(window.devicePixelRatio, 2)
      area = [width, height]
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
    },
    // `jump` : va droit à la disposition, sans animation.
    show(next, jump) {
      if (layout) settle(performance.now() - started)
      layout = next
      ends = next.sweep?.[2] ?? 0
      for (let i = 0; i < count; i++) {
        const at = i * STRIDE
        const [x, y, size, alpha, tone] = next.place(i)
        const delay = next.delay?.(i) ?? 0
        dots.set([x, y, size, alpha], at + 4)
        dots[at + 9] = tone
        dots[at + 10] = delay
        dots[at + 11] = next.still?.(i) ? 1 : 0
        if (jump) {
          dots.set([x, y, size, alpha], at)
          dots[at + 8] = tone
        }
        ends = Math.max(ends, delay + next.duration)
      }
      upload()
      cancelAnimationFrame(frame)
      started = jump ? -Infinity : performance.now()
      if (jump) draw(ends)
      else frame = requestAnimationFrame(tick)
    },
    // Point au repos le plus proche, parmi les `among` premiers.
    nearest(x, y, among, reach) {
      let best = null
      let bestGap = reach * reach
      for (let index = 0; index < among; index++) {
        const [left, top] = dots.subarray(index * STRIDE + 4, index * STRIDE + 6)
        const gap = (left - x) ** 2 + (top - y) ** 2
        if (gap < bestGap) [best, bestGap] = [{ index, x: left, y: top }, gap]
      }
      return best
    },
    stop() {
      cancelAnimationFrame(frame)
    },
  }
}
