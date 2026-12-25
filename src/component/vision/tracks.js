// Une empreinte digitale et un circuit imprimé : les mêmes lignes, sous deux formes.
// tracks.json donne les deux positions de chaque point, la carte graphique les fait glisser de
// l'une à l'autre. L'empreinte est calculée : ce n'est celle de personne.
import { lines, pads } from './tracks.json'

export const TRAIL = 10 // traces laissées par la souris
const STRIDE = 12 // deux bouts (forme humaine x, y ; forme machine x, y), puis épaisseurs, distance, phase

const VERTEX = `#version 300 es
  in vec4 a, b, info;
  uniform vec2 area, tilt;
  uniform float scale, limit, time, drawn;
  uniform vec3 trail[${TRAIL}];
  out vec2 at;
  out float way;
  flat out float size, first, last, hole, phase;
  out float human, front, near;

  // 1 : empreinte, 0 : circuit. La limite passe de gauche à droite, la souris humanise ce qu'elle touche.
  float touched(vec2 p) {
    float rest = 1.0 - smoothstep(-0.26, 0.26, limit - p.x + 0.07 * sin(p.y * 4.0 + time * 0.5));
    for (int i = 0; i < ${TRAIL}; i++) {
      vec2 gap = p - trail[i].xy;
      rest *= 1.0 - trail[i].z * exp(-dot(gap, gap) * 11.0);
    }
    return 1.0 - rest;
  }

  // Position à l'écran en pixels, et proximité.
  vec3 place(vec4 point, float m) {
    vec2 breath = 0.010 * vec2(sin(point.y * 5.0 + time * 0.8), sin(point.x * 4.0 - time * 0.65));
    vec2 spot = mix(point.zw, point.xy + breath, m);
    vec2 dome = spot / vec2(0.9, 1.08);
    vec3 p = vec3(spot, 0.42 * m * sqrt(max(0.0, 1.0 - dot(dome, dome))));
    p = vec3(p.x * cos(tilt.x) + p.z * sin(tilt.x), p.y, p.z * cos(tilt.x) - p.x * sin(tilt.x));
    p = vec3(p.x, p.y * cos(tilt.y) + p.z * sin(tilt.y), p.z * cos(tilt.y) - p.y * sin(tilt.y));
    float lens = 3.6 / (3.6 - p.z);
    return vec3(p.xy * lens * scale, lens);
  }

  void main() {
    float ma = touched(a.xy), mb = touched(b.xy);
    vec3 pa = place(a, ma), pb = place(b, mb);
    bool pad = info.z < 0.0;
    vec2 along = pb.xy - pa.xy;
    size = length(along);
    along = size > 0.001 ? along / size : vec2(1.0, 0.0);

    float track = max(0.55, 0.0027 * scale);
    first = pad ? mix(0.0128 * scale, 0.0, smoothstep(0.0, 0.6, ma)) * smoothstep(0.6, 1.4, drawn) : mix(track, 0.0138 * scale * info.x * pa.z, ma);
    last = pad ? first : mix(track, 0.0138 * scale * info.y * pb.z, mb);
    hole = pad ? first * 0.46 : 0.0;

    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    float reach = max(first, last) + 1.0;
    at = vec2(mix(-reach, size + reach, corner.x), mix(-reach, reach, corner.y));
    human = mix(ma, mb, corner.x);
    // Violet : le passage de l'un à l'autre, et le cœur de l'empreinte.
    float heart = human * smoothstep(0.25, 0.12, length(mix(a.xy, b.xy, corner.x) + vec2(0.0, 0.07)));
    front = max(4.0 * human * (1.0 - human), heart);
    near = mix(pa.z, pb.z, corner.x);
    way = info.z + at.x / scale;
    phase = info.w;
    gl_Position = vec4((pa.xy + along * at.x + vec2(-along.y, along.x) * at.y) / area * vec2(2.0, -2.0), 0.0, 1.0);
  }
`

const FRAGMENT = `#version 300 es
  precision highp float;
  in vec2 at;
  in float way, human, front, near;
  flat in float size, first, last, hole, phase;
  uniform float time, ratio, drawn;
  out vec4 color;

  void main() {
    if (way > drawn) discard; // les pistes se tracent à l'arrivée
    float along = size > 0.001 ? clamp(at.x / size, 0.0, 1.0) : 0.0;
    float thick = mix(first, last, along);
    float gap = length(vec2(at.x - along * size, at.y)) - thick;
    float ink = clamp(0.5 - gap * ratio, 0.0, 1.0) * clamp(thick * ratio * 1.5 - 0.2, 0.0, 1.0);
    // Signal qui court sur les pistes.
    float signal = way < 0.0 ? 0.0 : pow(fract(way * 0.55 - time * 0.2 + phase), 22.0) * (1.0 - human);
    vec3 tint = mix(vec3(0.58), vec3(1.0), smoothstep(0.3, 1.0, human)) * mix(1.0, clamp(near * 4.2 - 3.75, 0.3, 1.0), human);
    tint = mix(tint, vec3(0.62, 0.17, 1.0), clamp(front * 1.15 + signal * 1.4, 0.0, 1.0));
    if (hole > 0.0) tint *= clamp(0.5 + (length(at) - hole) * ratio, 0.0, 1.0);
    color = vec4(tint * ink, ink);
  }
`

const running = (deltas, unit) => {
  let sum = 0
  return deltas.map(delta => (sum += delta) * unit)
}

function geometry() {
  const values = []
  lines.forEach(([mx, my, hx, hy, widths], line) => {
    const [x, y, u, v] = [running(hx, 1 / 512), running(hy, 1 / 512), running(mx, 1 / 64), running(my, 1 / 64)]
    let way = 0
    for (let i = 1; i < x.length; i++) {
      values.push(x[i - 1], y[i - 1], u[i - 1], v[i - 1], x[i], y[i], u[i], v[i], widths[i - 1] / 9, widths[i] / 9, way, (line * 0.618) % 1)
      way += Math.hypot(u[i] - u[i - 1], v[i] - v[i - 1])
    }
  })
  for (const [mx, my, hx, hy, width] of pads) {
    const end = [hx / 512, hy / 512, mx / 64, my / 64]
    values.push(...end, ...end, width / 9, width / 9, -1, 0)
  }
  return new Float32Array(values)
}

function createProgram(gl, points) {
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
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  ;['a', 'b', 'info'].forEach((name, i) => {
    const place = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(place)
    gl.vertexAttribPointer(place, 4, gl.FLOAT, false, STRIDE * 4, i * 16)
    gl.vertexAttribDivisor(place, 1)
  })
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 1)
  return name => gl.getUniformLocation(program, name)
}

// Renvoie null sans WebGL : la page se lit alors sans l'image.
export function createImprint(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false })
  if (!gl) return null

  const points = geometry()
  let uniform = createProgram(gl, points)
  let area = [1, 1]

  canvas.addEventListener('webglcontextlost', event => event.preventDefault())
  canvas.addEventListener('webglcontextrestored', () => {
    uniform = createProgram(gl, points)
  })

  return {
    // Taille d'une unité de la figure, en pixels.
    scale: 1,
    resize(width, height) {
      const ratio = Math.min(window.devicePixelRatio, 2)
      area = [width, height]
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      this.scale = Math.min(width / 1.9, height / 2.14)
    },
    // `drawn` : longueur tracée de chaque piste.
    draw({ limit, time, drawn, tilt, trail }) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniform('area'), ...area)
      gl.uniform2f(uniform('tilt'), ...tilt)
      gl.uniform1f(uniform('scale'), this.scale)
      gl.uniform1f(uniform('ratio'), canvas.width / area[0])
      gl.uniform1f(uniform('limit'), limit)
      gl.uniform1f(uniform('time'), time)
      gl.uniform1f(uniform('drawn'), drawn)
      gl.uniform3fv(uniform('trail'), trail)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, points.length / STRIDE)
    },
  }
}
