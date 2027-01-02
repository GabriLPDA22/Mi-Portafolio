/**
 * Mueve la cámara de verdad entre imagen e imagen: con la distancia a la que está cada punto, la tarjeta
 * gráfica recoloca la imagen de detrás y la de delante en la posición exacta del scroll y las mezcla.
 * Sin WebGL por hardware, `createDolly` devuelve null.
 */
const VERTEX = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x, -p.y) * .5; gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
varying vec2 v;           // de -.5 a .5, con la y hacia abajo
uniform vec2 crop;        // parte de la imagen que cabe en pantalla
uniform float horizon;    // altura del punto de fuga
uniform sampler2D before, after, depth;
uniform vec2 tileA, tileB, texel; // casilla de cada imagen en el mapa de profundidad
uniform float stepA, stepB; // metros desde cada imagen hasta la cámara
uniform vec2 grid;        // casillas del mapa, a lo ancho y a lo alto
uniform float mixing, night, enter;
uniform float ignite;     // 1: al salir de la noche se encienden primero las luces
uniform float ground;     // cuánto se funde el pie con la sección de debajo

float near(vec2 uv, vec2 tile){ return texture2D(depth, (tile + clamp(uv, texel, 1. - texel)) / grid).r; }

// Dónde estaba en la imagen lo que ahora se ve en uv
vec2 origin(vec2 uv, vec2 tile, float metres){
  vec2 centre = vec2(.5, horizon), ray = uv - centre, from = uv;
  for (int i = 0; i < 5; i++) from = centre + ray * max(1. - metres * near(from, tile), .05);
  return from;
}

void main(){
  vec2 uv = .5 + v * crop;
  vec2 a = origin(uv, tileA, stepA), b = origin(uv, tileB, stepB);
  // Al retroceder desde la de delante faltan los bordes: ahí manda la de detrás
  vec2 rim = min(b, 1. - b);
  float share = mixing * smoothstep(0., .04, min(rim.x, rim.y));
  vec3 color = mix(texture2D(before, a).rgb, texture2D(after, b).rgb, share);
  color = mix(color, vec3(.055, .039, .027), enter * clamp(-v.y * 2., 0., 1.));
  vec3 navy = vec3(.0196, .0431, .1255);
  float light = max(color.r, max(color.g, color.b)), day = 1. - night;
  day = mix(day, clamp(day * 2. - (1. - light), 0., 1.), ignite);
  color = mix(color, navy, ground * smoothstep(.12, .5, v.y));
  gl_FragColor = vec4(mix(navy, color, day), 1.);
}`;

const TEXTURES = 8; // imágenes que se quedan en la tarjeta gráfica

export interface DollyFrame {
  a: { index: number; image: ImageBitmap; metres: number };
  b: { index: number; image: ImageBitmap; metres: number };
  mix: number;
  depth: ImageBitmap;
  horizon: number;
  /** Casillas del mapa de profundidad. */
  grid: readonly [number, number];
  night: number;
  enter: number;
  ignite: number;
  ground: number;
}

export function createDolly(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;

  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let ready = false;
  const textures = new Map<ImageBitmap, WebGLTexture>();

  const setup = () => {
    textures.clear();
    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    ready = gl.getProgramParameter(program, gl.LINK_STATUS) === true;
    if (!ready) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const names = ['crop', 'horizon', 'before', 'after', 'depth', 'tileA', 'tileB', 'texel', 'stepA', 'stepB', 'mixing', 'night', 'enter', 'grid', 'ignite', 'ground'];
    uniforms = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(program, n)]));
    gl.uniform1i(uniforms.before, 0);
    gl.uniform1i(uniforms.after, 1);
    gl.uniform1i(uniforms.depth, 2);
  };
  setup();
  if (!ready) return null;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    ready = false;
  });
  canvas.addEventListener('webglcontextrestored', setup);

  /** Pone la imagen en una unidad; la sube solo si no estaba. */
  const bind = (unit: number, image: ImageBitmap) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    let texture = textures.get(image);
    if (texture) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      textures.delete(image); // y vuelve al final: la primera de la lista es la menos usada
    } else {
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      if (textures.size >= TEXTURES) {
        const [oldest, old] = textures.entries().next().value!;
        gl.deleteTexture(old);
        textures.delete(oldest);
      }
    }
    textures.set(image, texture);
  };

  return {
    /** Azul liso, mientras no hay imágenes: un lienzo WebGL sin pintar es negro. */
    blank() {
      gl.clearColor(0.0196, 0.0431, 0.1255, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
    /** Sube una imagen con antelación, para no hacerlo justo cuando toca enseñarla. */
    warm(image: ImageBitmap) {
      if (ready && !textures.has(image)) bind(3, image);
    },
    draw({ a, b, mix, depth, grid, horizon, night, enter, ignite, ground }: DollyFrame) {
      if (!ready) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      // Más resolución que las propias imágenes no se vería y cuesta
      const density = Math.min(devicePixelRatio || 1, 1.5, 1600 / Math.max(w, h));
      const pw = Math.round(w * density);
      const ph = Math.round(h * density);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      bind(2, depth);
      bind(0, a.image);
      bind(1, b.image);
      const cover = Math.max(w / a.image.width, h / a.image.height);
      gl.uniform2f(uniforms.crop, w / (a.image.width * cover), h / (a.image.height * cover));
      gl.uniform2f(uniforms.grid, grid[0], grid[1]);
      gl.uniform2f(uniforms.texel, grid[0] / 2 / depth.width, grid[1] / 2 / depth.height);
      gl.uniform2f(uniforms.tileA, a.index % grid[0], Math.floor(a.index / grid[0]));
      gl.uniform2f(uniforms.tileB, b.index % grid[0], Math.floor(b.index / grid[0]));
      gl.uniform1f(uniforms.stepA, a.metres);
      gl.uniform1f(uniforms.stepB, b.metres);
      gl.uniform1f(uniforms.horizon, horizon);
      gl.uniform1f(uniforms.mixing, mix);
      gl.uniform1f(uniforms.night, night);
      gl.uniform1f(uniforms.enter, enter);
      gl.uniform1f(uniforms.ignite, ignite);
      gl.uniform1f(uniforms.ground, ground);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
