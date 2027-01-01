/**
 * Fuego que abre la página como un papel: el borde es ruido, no una línea, así que se quema irregular
 * hasta el detalle fino. Alrededor, papel chamuscado; en el filo, brasas que laten; encima, llamas que
 * suben y chispas. Todo lo pinta la tarjeta gráfica (WebGL); sin ella, `createFire` devuelve null.
 */
const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 size;      // px CSS
uniform float density;
uniform float radius;   // px CSS: avance del fuego
uniform float time;
uniform float unit;     // tamaño del dibujo según la pantalla
uniform sampler2D noiseMap, label;

// Ruido de la textura, suavizado para que no se noten sus píxeles al ampliarla
vec4 tex(vec2 uv){
  vec2 x = uv * 256. + .5, i = floor(x), f = fract(x);
  f = f * f * (3. - 2. * f);
  return texture2D(noiseMap, (i + f - .5) / 256.);
}
// Giro: evita que se adivine la cuadrícula del ruido
const mat2 TURN = mat2(.80, .60, -.60, .80);
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// Distancia al borde quemado: negativa dentro del hueco. El papel manda: no cambia con el tiempo
float burn(vec2 p, float detail){
  vec2 q = (p - size * vec2(.5, .48)) / unit;
  vec2 warp = tex(q * .11 + .37).xy - .5;
  float n = (tex(q * .13 + warp * .12).x - .5) * .80
          + (tex(TURN * q * .42 + warp * .25).y - .5) * .50;
  if (detail > 0.) n += (tex(TURN * TURN * q * 1.7).z - .5) * .16 + (tex(TURN * q * 5.5).w - .5) * .05;
  return length(q * vec2(.94, 1.)) * unit - radius + n * unit;
}

// De brasa a blanco: el color del fuego según su temperatura
vec3 heat(float t){
  t = clamp(t, 0., 1.);
  return vec3(smoothstep(0., .40, t) * 1.05, smoothstep(.14, .92, t) * .90, smoothstep(.68, 1.15, t) * .72);
}

float sparks(vec2 p, float cell, float speed, float seed){
  vec2 q = p; q.y -= time * speed;                       // suben
  q.x += sin(time * 1.7 + p.y / unit * 5. + seed) * unit * .03;
  vec2 id = floor(q / cell), f = fract(q / cell) - .5;
  float h = hash(id + seed);
  if (h < .8) return 0.;
  vec2 o = (vec2(hash(id + seed + 7.), hash(id + seed + 13.)) - .5) * .7;
  vec2 d = (f - o) * cell; d.y *= .38;                   // estela corta
  float twinkle = .55 + .45 * sin(time * (6. + h * 9.) + h * 40.);
  return smoothstep(unit * .0062, 0., length(d)) * twinkle;
}

void main(){
  vec2 p = gl_FragCoord.xy / density;                    // y hacia arriba
  float d = burn(p, 1.);
  float u = unit;

  // Hueco: el fondo de la sección siguiente con su rótulo, tibio junto al borde
  vec4 text = texture2D(label, p / size);
  vec3 hole = mix(vec3(.055, .039, .027), text.rgb / max(text.a, .001), text.a);
  hole += vec3(.20, .055, .010) * exp(d / (u * .09)) * .8;

  // Papel: se tuesta, se ennegrece y se deshace en el filo
  float grain = tex(p / u * 2.6).w - .5;
  float scorch = smoothstep(u * .30, 0., d + grain * u * .10);
  float black = smoothstep(u * .085, u * .012, d + grain * u * .05);
  float alpha = max(scorch * .62, black * .97);
  vec3 color = vec3(.10, .035, .012) * scorch * (1. - black) * .55;

  // Filo de brasa: unas zonas arden y otras casi se apagan
  float pulse = tex(p / u * .55 + vec2(time * .035, -time * .05)).x * .65 + tex(p / u * 2.1 - time * .06).y * .5;
  float live = smoothstep(.38, .78, pulse);
  float edge = exp(-abs(d) / (u * .0042)) * (.45 + live) + exp(-abs(d - u * .008) / (u * .016)) * .55 * live;
  // Motas encendidas en lo negro
  float crumbs = smoothstep(.66, .80, tex(p / u * 7.).z) * smoothstep(u * .075, 0., abs(d - u * .02)) * live;

  // Llamas: se mira hacia abajo si hay borde cerca, con el aire deformado y subiendo
  float flame = 0.;
  vec2 air = p / u;
  vec2 sway = tex(TURN * vec2(air.x * .55, air.y * .42 - time * .42)).xy - .5;
  vec2 lick = tex(TURN * vec2(air.x * 1.7 + sway.x * .3, air.y * .8 - time * .95)).zw - .5;
  for (int i = 0; i < 9; i++) {
    float h = (float(i) + .5) / 9.;
    float rise = h * h * u * .44;
    vec2 q = p - vec2((sway.x * .30 + lick.x * .14) * u * h, rise);
    float b = burn(q, 0.);
    float fuel = smoothstep(.28, .62, tex(TURN * q / u * .5 + vec2(time * .03, 3.1)).y);
    flame += smoothstep(u * (.030 + .030 * h), 0., abs(b)) * (1. - h) * (.35 + fuel);
  }
  flame *= .36;
  float tongues = clamp(.5 + lick.x * 1.9 + lick.y * 1.5, 0., 1.6);
  flame = flame * mix(1., tongues, .78);
  flame = smoothstep(.07, .95, flame);

  // Luz que el fuego echa sobre la escena
  float flicker = .85 + .15 * sin(time * 9.) * sin(time * 5.3 + 1.);
  vec3 warmth = vec3(1., .36, .09) * exp(-max(d, 0.) / (u * .28)) * .20 * flicker * step(0., d);

  // Chispas por encima del borde
  float below = burn(p - vec2(0., u * .24), 0.);
  float zone = smoothstep(u * .42, 0., abs(below)) * smoothstep(u * -.5, u * .1, radius);
  float sp = (sparks(p, u * .085, u * .34, 1.) + sparks(p, u * .13, u * .22, 5.)) * zone;

  vec3 light = heat(edge * .95) + heat(crumbs * .55) * .8 + heat(flame) * 1.15 + vec3(1., .62, .25) * sp;
  float inside = smoothstep(u * .003, -u * .003, d);
  color = mix(color + warmth * (1. - black), hole, inside);
  alpha = mix(alpha, 1., inside);
  // El fuego se suma a lo que haya debajo; lo muy brillante además lo tapa
  float solid = clamp(max(light.r, light.g) * .75, 0., 1.);
  gl_FragColor = vec4(color * (1. - solid * .6) + light, max(alpha, solid * .85));
}`;

/** Textura de ruido que se repite sin costura: cuatro dibujos distintos, uno por canal. */
function noisePixels(size = 256) {
  const out = new Uint8Array(size * size * 4);
  const ease = (t: number) => t * t * (3 - 2 * t);
  for (let c = 0; c < 4; c++) {
    const sum = new Float32Array(size * size);
    let amp = 1;
    for (let cells = 8; cells <= 128; cells *= 2, amp *= 0.5) {
      const grid = Float32Array.from({ length: cells * cells }, () => Math.random());
      const step = cells / size;
      for (let y = 0; y < size; y++) {
        const gy = y * step;
        const y0 = Math.floor(gy);
        const ty = ease(gy - y0);
        const r0 = y0 * cells;
        const r1 = ((y0 + 1) % cells) * cells;
        for (let x = 0; x < size; x++) {
          const gx = x * step;
          const x0 = Math.floor(gx);
          const x1 = (x0 + 1) % cells;
          const tx = ease(gx - x0);
          const a = grid[r0 + x0] + (grid[r0 + x1] - grid[r0 + x0]) * tx;
          const b = grid[r1 + x0] + (grid[r1 + x1] - grid[r1 + x0]) * tx;
          sum[y * size + x] += (a + (b - a) * ty) * amp;
        }
      }
    }
    let lo = Infinity;
    let hi = -Infinity;
    for (const v of sum) {
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    for (let i = 0; i < sum.length; i++) out[i * 4 + c] = ((sum[i] - lo) / (hi - lo)) * 255;
  }
  return out;
}

export interface FireFrame {
  /** Avance de 0 (sin empezar) a 1 (todo abierto). */
  progress: number;
  time: number;
  /** Lo que se lee dentro del hueco. */
  label: HTMLCanvasElement;
}

export function createFire(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let uploaded: HTMLCanvasElement | null = null;
  let ready = false;

  const texture = (unit: number, wrap: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  };
  const setup = () => {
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
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['size', 'density', 'radius', 'time', 'unit', 'noiseMap', 'label'].map((n) => [n, gl.getUniformLocation(program, n)]));
    gl.uniform1i(uniforms.noiseMap, 0);
    gl.uniform1i(uniforms.label, 1);
    texture(0, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noisePixels());
    texture(1, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    uploaded = null;
  };
  setup();
  if (!ready) return null;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    ready = false;
  });
  canvas.addEventListener('webglcontextrestored', setup);

  return {
    clear() {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
    draw({ progress, time, label }: FireFrame) {
      if (!ready) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      // Es un dibujo difuso: no hace falta más densidad, y en pantallas grandes se nota en la fluidez
      const density = Math.min(devicePixelRatio || 1, 1.25, 1700 / Math.max(w, h));
      const pw = Math.round(w * density);
      const ph = Math.round(h * density);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      if (uploaded !== label) {
        gl.activeTexture(gl.TEXTURE1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, label);
        uploaded = label;
      }
      const unit = Math.min(Math.max(w, h), 1100) * 0.55 + Math.min(w, h) * 0.2;
      const from = -unit * 0.42;
      const to = Math.hypot(w, h) * 0.5 + unit * 0.75;
      gl.uniform2f(uniforms.size, w, h);
      gl.uniform1f(uniforms.density, density);
      gl.uniform1f(uniforms.unit, unit);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.radius, from + (to - from) * Math.pow(progress, 1.15));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
