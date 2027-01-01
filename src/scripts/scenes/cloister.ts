/**
 * ARCH: un claustro de arcos apuntados en perspectiva, dibujado en canvas. El scroll camina por él
 * (`pos`); cada tramo `z` tiene bóveda, suelo, dos ventanas con su luz, nervios y arco de piedra.
 */
import { clamp, fit, isWide, span, type Scene } from './util';

type Rgb = readonly [number, number, number];
type Point = [number, number];

const BAYS = 7;
const START = 1.35; // profundidad del primer arco al empezar
const NEAR = 0.07;
const K = 0.5; // apuntado del arco: cuánto se separan los centros de sus dos curvas
const TIP = Math.acos(K / (1 + K));

const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t))})`;

export function createCloister(el: HTMLElement): Scene {
  const canvas = el.querySelector('canvas')!;
  const title = el.querySelector('h2')!;
  const lead = el.querySelector<HTMLElement>('.lead')!;

  function paint(p: number) {
    const { ctx: g, w, h } = fit(canvas, isWide() ? 1.5 : 1.2);
    const pos = (0.35 * p + 0.65 * p * p) * (BAYS + 1.45);
    const vx = w / 2; // punto de fuga
    const vy = h * 0.6;
    const half = Math.min(w * 0.43, h * 0.37); // media anchura de la nave
    const floor = h * 0.36;
    const spring = -h * 0.05; // de dónde arranca el arco
    const warm = 1 - span(p, 0.66, 0.9); // la luz se apaga al llegar al nombre
    const haze = (z: number) => clamp((z - 0.6) / (BAYS * 0.7));

    const arch = (z: number, open = false) => {
      const a = half / z;
      const y = vy + spring / z;
      const bottom = vy + floor / z;
      const r = (1 + K) * a;
      g.moveTo(vx - a, bottom);
      g.lineTo(vx - a, y);
      g.arc(vx + K * a, y, r, Math.PI, Math.PI + TIP);
      g.arc(vx - K * a, y, r, -TIP, 0);
      g.lineTo(vx + a, bottom);
      if (!open) g.closePath();
    };
    /** Punto de la curva del arco: f de 0 (arranque) a 1 (clave); side -1 o 1. */
    const onArch = (f: number, z: number, side: number): Point => {
      const a = half / z;
      return [vx + side * ((1 + K) * a * Math.cos(f * TIP) - K * a), vy + spring / z - (1 + K) * a * Math.sin(f * TIP)];
    };
    /** Punto de una pared lateral: y en altos de pantalla, z en profundidad. */
    const onWall = (side: number, y: number, z: number): Point => [vx + (side * half) / z, vy + (y * h) / z];
    const polygon = (points: Point[]) => {
      g.beginPath();
      points.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q)));
      g.closePath();
    };

    const vaultAndWalls = (n: number, far: number, t: number) => {
      g.beginPath();
      arch(n);
      arch(far);
      const q = g.createLinearGradient(0, vy - (h * 0.55) / n, 0, vy + floor / n);
      q.addColorStop(0, mix([3, 6, 17], [34, 46, 100], t));
      q.addColorStop(0.5, mix([9, 20, 54], [66, 82, 146], t));
      q.addColorStop(1, mix([4, 8, 22], [36, 48, 98], t));
      g.fillStyle = q;
      g.fill('evenodd');
    };
    const ground = (n: number, far: number, t: number) => {
      const y1 = vy + floor / n;
      const y2 = vy + floor / far;
      polygon([[vx - half / n, y1], [vx - half / far, y2], [vx + half / far, y2], [vx + half / n, y1]]);
      const q = g.createLinearGradient(0, y2, 0, y1);
      q.addColorStop(0, mix([22, 31, 66], [168, 156, 150], t));
      q.addColorStop(1, mix([6, 11, 29], [92, 98, 142], t));
      g.fillStyle = q;
      g.fill();
    };
    const windowAt = (side: number, a: number, b: number, t: number) => {
      const c = (a + b) / 2;
      // Su luz en el suelo
      g.globalCompositeOperation = 'lighter';
      polygon([onWall(side, 0.36, a), onWall(side, 0.36, b), [vx + (side * half * 0.12) / b, vy + floor / b], [vx + (side * half * 0.05) / a, vy + floor / a]]);
      const beam = g.createLinearGradient(vx + (side * half) / a, 0, vx, 0);
      beam.addColorStop(0, `rgba(255,196,110,${0.5 * (0.35 + 0.65 * t) * warm})`);
      beam.addColorStop(1, 'rgba(255,206,130,0)');
      g.fillStyle = beam;
      g.fill();
      g.globalCompositeOperation = 'source-over';
      // Vidriera apuntada
      const top = (v: number) => -0.03 - (0.15 * Math.sqrt(Math.max(0, 1 - ((1 + Math.abs((v - c) / ((b - a) / 2))) / 2) ** 2))) / 0.866;
      const shape: Point[] = [onWall(side, 0.17, a)];
      for (let k = 0; k <= 30; k++) {
        const v = a + ((b - a) * (1 - Math.cos((Math.PI * k) / 30))) / 2;
        shape.push(onWall(side, top(v), v));
      }
      shape.push(onWall(side, 0.17, b));
      polygon(shape);
      const glass = g.createLinearGradient(0, vy - (0.18 * h) / c, 0, vy + (0.17 * h) / c);
      glass.addColorStop(0, mix([255, 232, 182], [255, 248, 230], t));
      glass.addColorStop(1, mix([222, 150, 74], [255, 226, 176], t));
      g.fillStyle = glass;
      g.globalAlpha = clamp(warm * 1.3) * clamp((a - NEAR) * 5, 0.25, 1);
      g.fill();
      if (c < 3.2) {
        // Emplomado: solo en las cercanas
        g.save();
        g.clip();
        g.strokeStyle = mix([38, 40, 78], [130, 126, 168], t);
        g.lineWidth = clamp(1.1 / c, 0.35, 3.5);
        g.beginPath();
        for (let k = -5; k < 8; k++) {
          g.moveTo(...onWall(side, 0.17 - k * 0.07, a));
          g.lineTo(...onWall(side, 0.17 - (k + 2) * 0.07, b));
          g.moveTo(...onWall(side, 0.17 - (k + 2) * 0.07, a));
          g.lineTo(...onWall(side, 0.17 - k * 0.07, b));
        }
        g.stroke();
        g.lineWidth = clamp(2.4 / c, 0.5, 7);
        g.beginPath();
        g.moveTo(...onWall(side, 0.17, c));
        g.lineTo(...onWall(side, -0.2, c));
        g.stroke();
        g.restore();
      }
      polygon(shape);
      g.globalAlpha = warm;
      g.strokeStyle = mix([150, 112, 58], [236, 212, 166], t);
      g.lineWidth = clamp(4 / c, 0.7, 13);
      g.stroke();
      g.globalAlpha = 1;
    };
    const ribs = (z: number, n: number, far: number, t: number) => {
      g.strokeStyle = mix([150, 120, 74], [252, 232, 190], t);
      g.lineWidth = clamp(3 / Math.max(n, 0.3), 0.7, 9);
      g.lineCap = 'round';
      if (z < 4) {
        g.globalAlpha = 0.55;
        for (const side of [-1, 1])
          for (const [from, to] of [[z + 0.1, far], [far, z + 0.1]]) {
            g.beginPath();
            for (let k = 0; k <= 8; k++) {
              const q = onArch(k / 8, Math.max(n, from + ((to - from) * k) / 16), side);
              if (k) g.lineTo(...q);
              else g.moveTo(...q);
            }
            g.stroke();
          }
      }
      g.globalAlpha = 1;
      g.beginPath();
      g.moveTo(...onArch(1, n, 1));
      g.lineTo(...onArch(1, far, 1));
      g.stroke();
    };
    const stone = (z: number) => {
      const back = z + 0.13;
      if (back <= NEAR) return;
      const a = Math.max(z, NEAR);
      const t = haze(z);
      g.beginPath();
      arch(a);
      arch(back);
      const q = g.createLinearGradient(vx - half / a, 0, vx + half / a, 0);
      const dark = mix([70, 48, 24], [214, 186, 140], t);
      q.addColorStop(0, dark);
      q.addColorStop(0.5, mix([178, 132, 66], [255, 236, 196], t));
      q.addColorStop(1, dark);
      g.fillStyle = q;
      g.fill('evenodd');
      polygon([[vx - half / a, vy + floor / a], [vx - half / back, vy + floor / back], [vx + half / back, vy + floor / back], [vx + half / a, vy + floor / a]]);
      g.fillStyle = mix([15, 21, 46], [130, 126, 146], t);
      g.fill();
    };

    g.fillStyle = '#050b20';
    g.fillRect(0, 0, w, h);
    const light = g.createRadialGradient(vx, vy - h * 0.06, 0, vx, vy - h * 0.06, Math.max(w, h) * (0.12 + 0.55 * p));
    light.addColorStop(0, `rgba(255,232,186,${warm})`);
    light.addColorStop(0.3, `rgba(120,130,190,${0.7 * warm})`);
    light.addColorStop(1, 'rgba(5,11,32,0)');
    g.fillStyle = light;
    g.fillRect(0, 0, w, h);

    for (let i = BAYS; i >= 0; i--) {
      const z = i + START - pos;
      const far = z + 1;
      if (far <= NEAR + 0.02) continue;
      if (i < BAYS) {
        const n = Math.max(z, NEAR);
        const t = haze(far);
        vaultAndWalls(n, far, t);
        ground(n, far, t);
        const a = Math.max(n, z + 0.34);
        const b = Math.max(n, z + 0.8);
        if (b - a > 0.02 && a < 5) [-1, 1].forEach((side) => windowAt(side, a, b, t));
        ribs(z, n, far, t);
      }
      stone(z);
      if (z <= NEAR) continue;
      if (i === 0) {
        // Fuera del primer arco, el fondo de la sección anterior
        g.beginPath();
        g.rect(0, 0, w, h);
        arch(z);
        g.fillStyle = '#0e0a07';
        g.fill('evenodd');
      }
      g.globalAlpha = Math.min(1, (z - NEAR) * 4);
      g.lineJoin = 'round';
      g.beginPath();
      arch(z, true);
      g.strokeStyle = mix([233, 193, 118], [255, 246, 222], haze(z));
      g.lineWidth = clamp((i ? 5 : 9) / z, 0.8, 26);
      g.stroke();
      g.globalAlpha = 1;
    }

    // El nombre viene del fondo de la nave
    const size = Math.pow(span(p, 0.5, 0.92), 1.8);
    title.style.transform = `translateY(${(vy - h / 2 - h * 0.02) * (1 - size) - h * 0.05 * size}px) scale(${0.05 + 0.95 * size})`;
    title.style.opacity = String(span(p, 0.58, 0.68));
    lead.style.opacity = String(span(p, 0.9, 0.97));
    lead.style.transform = `translateY(${(1 - span(p, 0.9, 0.98)) * 24}px)`;
  }

  return { still: 1, draw: paint };
}
