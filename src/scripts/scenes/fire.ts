/**
 * Fuego que abre la página como un papel: borde irregular, papel chamuscado, un filo fino de brasa y
 * llamas bajas. Lo pinta la tarjeta gráfica (WebGL); sin ella, `createFire` devuelve null y entra fire-soft.ts. Solo se
 * calcula la franja del borde, y si el equipo va justo baja la resolución.
 */
const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 size;      // px CSS del lienzo
uniform float middle;   // altura del centro del fuego y del rótulo, desde abajo
uniform float density;
uniform float radius;   // px CSS: avance del fuego
uniform float time;
uniform float unit;     // tamaño del dibujo según la pantalla
uniform sampler2D noiseMap, label;

const mat2 TURN = mat2(.80, .60, -.60, .80);
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// Ruido simplex: da la forma grande. Con una textura de 8 bits saldría a escalones
vec3 permute(vec3 x){ return mod((x * 34. + 1.) * x, 289.); }
float simplex(vec2 v){
  const vec4 C = vec4(.211324865, .366025404, -.577350269, .024390244);
  vec2 i = floor(v + dot(v, C.yy)), x0 = v - i + dot(i, C.xx);
  vec2 i1 = x0.x > x0.y ? vec2(1., 0.) : vec2(0., 1.);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.);
  vec3 p = permute(permute(i.y + vec3(0., i1.y, 1.)) + i.x + vec3(0., i1.x, 1.));
  vec3 m = max(.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.); m *= m; m *= m;
  vec3 x = 2. * fract(p * C.www) - 1., h = abs(x) - .5, a0 = x - floor(x + .5);
  m *= 1.79284291 - .85373472 * (a0 * a0 + h * h);
  return 130. * dot(m, vec3(a0.x * x0.x + h.x * x0.y, a0.yz * x12.xz + h.yz * x12.yw));
}

// Distancia al borde quemado: negativa dentro del hueco
float shape(vec2 q){ return length(q * vec2(.88, 1.)) * unit - radius + (simplex(q * 1.25 + 3.7) * .13 + simplex(q * 3.3 - 8.1) * .05) * unit; }
float fray(vec2 q){ return ((texture2D(noiseMap, q * 1.1).x - .5) * .11 + (texture2D(noiseMap, TURN * q * 3.1).y - .5) * .035) * unit; }

// De brasa a amarillo: el color del fuego según su temperatura
vec3 heat(float t){ return vec3(smoothstep(0., .45, t), smoothstep(.18, 1., t) * .80, smoothstep(.75, 1.3, t) * .50); }

float sparks(vec2 p, float cell, float speed){
  vec2 q = p; q.y -= time * speed;
  q.x += sin(time * 1.3 + p.y / unit * 7.) * unit * .012;
  vec2 id = floor(q / cell);
  float h = hash(id);
  if (h < .84) return 0.;
  vec2 o = (vec2(hash(id + 7.), hash(id + 13.)) - .5) * .8;
  vec2 d = (fract(q / cell) - .5 - o) * cell; d.y *= .6;
  return smoothstep(1.7, .2, length(d)) * (.5 + .5 * sin(time * (5. + h * 8.) + h * 40.));
}

void main(){
  vec2 p = gl_FragCoord.xy / density;                    // y hacia arriba
  vec2 q = (p - vec2(size.x * .5, middle)) / unit;
  float u = unit, rise = min(u * .115, size.x * .10);
  float coarse = shape(q);

  // Lejos del borde no hay nada que calcular: fuera, transparente; dentro, fondo y rótulo
  if (coarse > u * .34) { gl_FragColor = vec4(0.); return; }
  vec4 text = texture2D(label, p / size);
  vec3 hole = vec3(.055, .039, .027) * (1. - text.a) + text.rgb;
  if (coarse < -u * .34) { gl_FragColor = vec4(hole, 1.); return; }

  float d = coarse + fray(q);
  vec4 slow = texture2D(noiseMap, q * vec2(1.5, .85) - vec2(0., time * .42));
  vec4 fast = texture2D(noiseMap, q * vec2(3.0, 1.6) - vec2(.3, time * .85));
  float grain = texture2D(noiseMap, q * 4.7).z - .5;
  float live = smoothstep(.34, .68, texture2D(noiseMap, q * .8 + vec2(time * .02, -time * .03)).w);

  // Papel: se tuesta, se ennegrece y se deshace en el filo
  float scorch = smoothstep(u * .17, 0., d + grain * u * .05);
  float black = smoothstep(u * .050, u * .006, d + grain * u * .030);
  float inside = smoothstep(.8, -.8, d);
  float flicker = .88 + .12 * sin(time * 8.) * sin(time * 5.1 + 1.);
  vec3 glow = vec3(1., .34, .08) * exp(-abs(d) / (u * .085)) * .17 * flicker;
  vec3 paper = vec3(.09, .034, .012) * scorch * (1. - black) * .6 + glow * (1. - black * .7);
  vec3 color = mix(paper, hole + glow * .7, inside);
  float alpha = mix(max(scorch * .6, black * .97), 1., inside);

  // Filo de brasa: fino, con zonas vivas y otras casi apagadas
  float edge = exp(-abs(d) / 1.5) * (.42 + .75 * live) + exp(-abs(d - u * .005) / (u * .010)) * .42 * live;

  // Llamas: nacen en el filo que queda justo debajo y se afinan al subir
  vec2 below = q - vec2((slow.x - .5) * .07 + (fast.y - .5) * .03, rise / u);
  float under = shape(below) + fray(below);
  float flame = 0.;
  if (d * under < 0.) {
    float height = d / (d - under);                      // 0 en el filo, 1 en lo más alto
    float lick = slow.z * .62 + fast.w * .38;
    flame = smoothstep(0., .42, lick * (.55 + .75 * live) - height * .62 - .10) * (1. - height);
  }
  flame = max(flame, exp(-abs(d) / (u * .012)) * smoothstep(.45, .8, slow.z) * live * .7);

  float sp = sparks(p, u * .10, u * .16) * smoothstep(u * .26, 0., abs(d - u * .06));
  vec3 light = heat(max(edge, flame * (.85 + .45 * fast.z))) + vec3(1., .55, .2) * sp * .8;
  float solid = clamp(light.r, 0., 1.);
  gl_FragColor = vec4(color * (1. - solid * .6) + light, max(alpha, solid * .85));
}`;

/** Textura de ruido que se repite sin costura: cuatro dibujos distintos, uno por canal. */
export function noisePixels(size = 256) {
  const out = new Uint8Array(size * size * 4);
  const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  for (let c = 0; c < 4; c++) {
    const sum = new Float32Array(size * size);
    let amp = 1;
    for (let cells = 8; cells <= 64; cells *= 2, amp *= 0.5) {
      const angles = Float32Array.from({ length: cells * cells }, () => Math.random() * Math.PI * 2);
      const gx = angles.map(Math.cos);
      const gy = angles.map(Math.sin);
      const step = cells / size;
      for (let y = 0; y < size; y++) {
        const v = y * step;
        const y0 = Math.floor(v);
        const fy = v - y0;
        const ty = ease(fy);
        const r0 = y0 * cells;
        const r1 = ((y0 + 1) % cells) * cells;
        for (let x = 0; x < size; x++) {
          const h = x * step;
          const x0 = Math.floor(h);
          const x1 = (x0 + 1) % cells;
          const fx = h - x0;
          const tx = ease(fx);
          const dot = (i: number, dx: number, dy: number) => gx[i] * dx + gy[i] * dy;
          const top = dot(r0 + x0, fx, fy) * (1 - tx) + dot(r0 + x1, fx - 1, fy) * tx;
          const bottom = dot(r1 + x0, fx, fy - 1) * (1 - tx) + dot(r1 + x1, fx - 1, fy - 1) * tx;
          sum[y * size + x] += (top * (1 - ty) + bottom * ty) * amp;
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
  /** Segundos desde la imagen anterior. */
  dt: number;
  /** Alto de la pantalla: el lienzo es algo más largo. */
  height: number;
  /** Lo que se lee dentro del hueco. */
  label: HTMLCanvasElement;
}

export function createFire(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;

  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let uploaded: HTMLCanvasElement | null = null;
  let ready = false;
  let quality = 1;
  let pace = 1 / 60;
  let frames = 0;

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
    uniforms = Object.fromEntries(['size', 'middle', 'density', 'radius', 'time', 'unit', 'noiseMap', 'label'].map((n) => [n, gl.getUniformLocation(program, n)]));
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
    draw({ progress, time, dt, height, label }: FireFrame) {
      if (!ready) return;
      // Si no llega a unas 45 imágenes por segundo, menos resolución
      if (dt > 0 && ++frames > 8) pace += (dt - pace) * 0.12;
      if (frames > 24 && pace > 1 / 45 && quality > 0.6) {
        quality = Math.max(0.6, quality * 0.8);
        pace = 1 / 60;
        frames = 0;
      }
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const density = Math.min(devicePixelRatio || 1, 1.5, 1920 / Math.max(w, h)) * quality;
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
      const from = -unit * 0.2;
      const to = Math.hypot(w * 0.44, h * 0.56) + unit * 0.42;
      gl.uniform2f(uniforms.size, w, h);
      gl.uniform1f(uniforms.middle, h - height / 2);
      gl.uniform1f(uniforms.density, pw / w);
      gl.uniform1f(uniforms.unit, unit);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.radius, from + (to - from) * Math.pow(progress, 1.15));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
