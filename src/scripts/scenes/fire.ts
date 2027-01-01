/** Fuego que se abre como un papel quemado: borde chamuscado, filo de brasa y llamas de partículas. */
import { rand } from './util';

interface Wave { k: number; amp: number; phase: number; speed: number }
export interface Fire { x: number; y: number; waves: Wave[] }
interface Particle { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; seed: number }
interface Flame extends Particle { angle: number; ex: number; ey: number }
type Ctx = CanvasRenderingContext2D;

const EDGE_POINTS = 160;
const AMPLITUDES = [0.11, 0.06, 0.04, 0.022, 0.014, 0.008];
const SPARKS = ['215,173,167', '203,162,143', '190,148,139', '169,136,130', '174,122,112', '159,118,109', '169,110,106', '196,100,76', '235,140,80', '250,170,100'].map((c) => `rgb(${c})`);

export const makeFire = (): Fire => ({
  x: 0,
  y: 0,
  waves: [3, 4, 7, 13, 23, 37].map((k, i) => ({ k, amp: AMPLITUDES[i], phase: rand(0, Math.PI * 2), speed: rand(0.3, 1.1) * (Math.random() < 0.5 ? -1 : 1) })),
});

/** Punto del borde irregular en un ángulo. */
function edge(f: Fire, angle: number, r: number, t: number) {
  let k = 1;
  for (const w of f.waves) k += w.amp * Math.sin(w.k * angle + w.phase + w.speed * t);
  return { x: f.x + Math.cos(angle) * r * k, y: f.y + Math.sin(angle) * r * k };
}
const outline = (f: Fire, r: number, t: number) => Array.from({ length: EDGE_POINTS }, (_, i) => edge(f, (i / EDGE_POINTS) * Math.PI * 2, r, t));
function trace(ctx: Ctx, points: { x: number; y: number }[]) {
  points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
}

/** El hueco quemado, con `inside` dentro, y su borde encendido. */
export function drawFire(ctx: Ctx, f: Fire, r: number, t: number, inside: HTMLCanvasElement, w: number, h: number) {
  const hole = outline(f, r, t);
  const char = 10 + r * 0.06;
  for (const [k, color] of [[2.4, 'rgba(70,32,10,.18)'], [1.5, 'rgba(40,16,6,.4)'], [0.7, 'rgba(16,6,3,.82)']] as const) {
    ctx.beginPath();
    trace(ctx, outline(f, r + char * k, t));
    trace(ctx, hole);
    ctx.fillStyle = color;
    ctx.fill('evenodd');
  }
  ctx.beginPath();
  trace(ctx, hole);
  ctx.fillStyle = '#0e0a07';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.drawImage(inside, 0, 0, w, h);
  ctx.restore();
  ctx.lineJoin = 'round';
  ctx.beginPath();
  trace(ctx, hole);
  for (const [width, color] of [[22, 'rgba(255,90,20,.22)'], [6, 'rgba(255,120,30,.75)'], [1.8, 'rgba(255,236,190,.95)']] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function glow(stops: [number, string][], size = 64) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, c);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

export class Flames {
  private flames: Flame[] = [];
  private sparks: Particle[] = [];
  private readonly max = innerWidth < 700 ? 700 : 1600;
  private readonly hot = glow([[0, 'rgba(255,236,180,.55)'], [0.4, 'rgba(255,170,70,.25)'], [1, 'rgba(255,140,40,0)']]);
  private readonly mid = glow([[0, 'rgba(255,140,40,.45)'], [0.45, 'rgba(240,80,16,.22)'], [1, 'rgba(200,40,8,0)']]);
  private readonly cool = glow([[0, 'rgba(200,50,12,.35)'], [0.5, 'rgba(130,20,6,.15)'], [1, 'rgba(90,10,4,0)']]);

  clear() {
    this.flames.length = this.sparks.length = 0;
  }

  /** Enciende `count` llamas en la parte del borde que se ve. */
  emit(f: Fire, r: number, t: number, count: number, w: number, h: number) {
    const size = 34 + Math.min(r, 900) * 0.07;
    for (let i = 0; i < count && this.flames.length < this.max; i++) {
      for (let tries = 0; tries < 6; tries++) {
        const angle = rand(0, Math.PI * 2);
        const p = edge(f, angle, r, t);
        if (p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 60) continue;
        this.flames.push({ angle, ex: p.x, ey: p.y, x: 0, y: 0, vx: rand(-10, 10), vy: rand(-70, -20), age: 0, life: rand(0.25, 0.55), size: size * rand(0.6, 1.3), seed: rand(0, 100) });
        if (Math.random() < 0.08 && this.sparks.length < 120)
          this.sparks.push({ ...p, vx: rand(-90, 20), vy: rand(-200, -90), age: 0, life: rand(0.45, 0.85), size: rand(0.8, 2.2), seed: rand(0, 100) });
        break;
      }
    }
  }

  private static step(list: Particle[], dt: number, lift: number, sway: number) {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.age += dt;
      if (p.age >= p.life) {
        list.splice(i, 1);
        continue;
      }
      p.vx += Math.sin(p.seed + p.age * 9) * sway * dt;
      p.vy -= lift * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  draw(ctx: Ctx, dt: number, f: Fire, r: number, t: number) {
    Flames.step(this.flames, dt, 160, 120);
    Flames.step(this.sparks, dt, 40, 260);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.flames) {
      const base = edge(f, p.angle, r, t); // la llama sigue al borde mientras se abre
      const k = p.age / p.life;
      const w = p.size * (k < 0.2 ? 0.6 + k * 2 : 1 - (k - 0.2) * 0.9);
      const h = w * (1.5 + k);
      ctx.globalAlpha = Math.min(1, (1 - k) * 1.6);
      ctx.drawImage(k < 0.3 ? this.hot : k < 0.65 ? this.mid : this.cool, base.x + p.x - w / 2, base.y + p.y - h * 0.7, w, h);
    }
    ctx.lineCap = 'round';
    for (const p of this.sparks) {
      const k = 1 - p.age / p.life;
      const v = Math.hypot(p.vx, p.vy) || 1;
      const half = (5 + p.size * 5) / 2;
      const dx = (p.vx / v) * half;
      const dy = (p.vy / v) * half;
      ctx.strokeStyle = SPARKS[Math.floor(p.seed) % SPARKS.length];
      ctx.beginPath();
      ctx.moveTo(p.x - dx, p.y - dy);
      ctx.lineTo(p.x + dx, p.y + dy);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = k * 0.25;
      ctx.lineWidth = p.size * 3;
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = k;
      ctx.lineWidth = p.size;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}
