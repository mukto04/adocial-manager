import { LAND_B64, LAND_H, LAND_W } from "./land-mask";

/** Unit vector on the sphere. x: east, y: north, z: toward the viewer at lon 0. */
export type Vec3 = [number, number, number];

const RAD = Math.PI / 180;

export function toVec(lon: number, lat: number): Vec3 {
  const la = lat * RAD,
    lo = lon * RAD;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

/** Turn the globe so longitude `yaw` faces the viewer, then tip it by `tilt` (north toward the viewer). */
export function rotate(v: Vec3, yaw: number, tilt: number): Vec3 {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    ct = Math.cos(tilt),
    st = Math.sin(tilt);
  const x1 = v[0] * cy - v[2] * sy;
  const z1 = v[0] * sy + v[2] * cy;
  return [x1, v[1] * ct - z1 * st, v[1] * st + z1 * ct];
}

/** Spherical interpolation along the great circle from a to b. */
export function slerp(a: Vec3, b: Vec3, u: number): Vec3 {
  const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d);
  if (w < 1e-6) return a;
  const s = Math.sin(w),
    ka = Math.sin((1 - u) * w) / s,
    kb = Math.sin(u * w) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

let mask: Uint8Array | null = null;
function isLand(lon: number, lat: number) {
  if (!mask) {
    const bin = atob(LAND_B64);
    mask = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) mask[i] = bin.charCodeAt(i);
  }
  const r = Math.min(LAND_H - 1, Math.max(0, Math.floor(90 - lat)));
  const c = (Math.floor(lon + 180) + LAND_W) % LAND_W;
  const i = r * LAND_W + c;
  return (mask[i >> 3] >> (i & 7)) & 1;
}

/**
 * Evenly spread `n` points over the sphere (Fibonacci lattice) and keep those on
 * land. Returned flat as x, y, z triples.
 */
export function landDots(n: number): Float32Array {
  const out: number[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const x = Math.cos(th) * rad,
      z = Math.sin(th) * rad;
    const lat = Math.asin(y) / RAD;
    const lon = Math.atan2(x, z) / RAD;
    if (isLand(lon, lat)) out.push(x, y, z);
  }
  return new Float32Array(out);
}

type View = { cx: number; cy: number; r: number; yaw: number; tilt: number };

/** Soft halo, then the visible hemisphere's land dots, fading toward the limb. */
export function drawGlobe(
  ctx: CanvasRenderingContext2D,
  dots: Float32Array,
  { cx, cy, r, yaw, tilt }: View,
  color: string,
  size: number,
  glow: string,
) {
  const g = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.35);
  g.addColorStop(0, glow);
  g.addColorStop(1, "transparent");
  ctx.globalAlpha = 1;
  ctx.fillStyle = g;
  ctx.fillRect(cx - r * 1.4, cy - r * 1.4, r * 2.8, r * 2.8);

  const cyw = Math.cos(yaw),
    syw = Math.sin(yaw),
    ct = Math.cos(tilt),
    st = Math.sin(tilt);
  const half = size / 2;
  ctx.fillStyle = color;
  for (let i = 0; i < dots.length; i += 3) {
    const x = dots[i],
      y = dots[i + 1],
      z = dots[i + 2];
    const x1 = x * cyw - z * syw;
    const z1 = x * syw + z * cyw;
    const z2 = y * st + z1 * ct;
    if (z2 <= 0) continue;
    const y2 = y * ct - z1 * st;
    ctx.globalAlpha = 0.15 + 0.85 * z2;
    ctx.fillRect(cx + x1 * r - half, cy - y2 * r - half, size, size);
  }
  ctx.globalAlpha = 1;
}
