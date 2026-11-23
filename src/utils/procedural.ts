import * as THREE from 'three';
import { fbm, mulberry32 } from './noise';

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function finalize(canvas: HTMLCanvasElement, repeat = 1): THREE.Texture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
  return tex;
}

type Palette = { base: string; accent: string; dark?: string };

export function generatePlanetTexture(
  variant: string,
  palette: Palette,
  seed: number,
  resolution = 512
): THREE.Texture {
  const { canvas, ctx } = makeCanvas(resolution, resolution / 2);
  const rand = mulberry32(seed);
  const w = canvas.width;
  const h = canvas.height;
  const base = new THREE.Color(palette.base);
  const accent = new THREE.Color(palette.accent);
  const dark = new THREE.Color(palette.dark ?? palette.base).multiplyScalar(0.35);

  const img = ctx.createImageData(w, h);
  const data = img.data;

  const scaleX = variant === 'rocky' || variant === 'dark' ? 6 : 4;
  const octaves = resolution >= 512 ? 5 : 3;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = (x / w) * scaleX;
      const v = (y / h) * (scaleX / 2);
      const n = fbm(u, v, octaves);
      const n2 = fbm(u * 3 + 10, v * 3 + 10, 3);
      const col = new THREE.Color();

      switch (variant) {
        case 'earth': {
          const land = n > 0.54;
          if (land) {
            col.copy(accent).lerp(dark, Math.min(1, (n - 0.5) * 2.4));
            if (n2 > 0.6) col.lerp(new THREE.Color('#2d6a2d'), 0.4);
          } else {
            col.copy(base).lerp(new THREE.Color('#0a2a5e'), n2 * 0.5);
          }
          if (Math.abs(v - scaleX / 4) < 0.35 && n > 0.45) col.lerp(new THREE.Color('#e8f4e0'), 0.35);
          break;
        }
        case 'tech': {
          col.copy(base).lerp(accent, n * 0.7);
          const gridX = Math.abs(((x / w) * 32) % 1 - 0.5) < 0.04 ? 1 : 0;
          const gridY = Math.abs(((y / h) * 16) % 1 - 0.5) < 0.08 ? 1 : 0;
          if ((gridX || gridY) && n > 0.45) col.lerp(new THREE.Color('#67e8f9'), 0.55);
          if (n2 > 0.72) col.lerp(new THREE.Color('#0f172a'), 0.6);
          break;
        }
        case 'rocky': {
          col.copy(dark).lerp(base, n * 1.4);
          if (n2 > 0.62) col.lerp(accent, 0.45);
          if (n < 0.35) col.multiplyScalar(0.7);
          break;
        }
        case 'ice': {
          col.copy(base).lerp(accent, Math.pow(n, 1.5));
          const band = Math.sin(v * 8 + n * 3) * 0.5 + 0.5;
          col.lerp(new THREE.Color('#ffffff'), band * 0.35);
          break;
        }
        case 'metal': {
          const stripe = Math.sin(u * 14 + n * 6) * 0.5 + 0.5;
          col.copy(base).lerp(accent, stripe * 0.6);
          if (n2 > 0.68) col.lerp(new THREE.Color('#fbbf24'), 0.3);
          break;
        }
        case 'dark': {
          col.copy(dark).lerp(base, n * 1.1);
          if (n > 0.6) col.lerp(accent, 0.35);
          if (n2 > 0.66) col.lerp(new THREE.Color('#78350f'), 0.5);
          break;
        }
        default: {
          // ocean
          const band = Math.sin(v * 6 + n * 5) * 0.5 + 0.5;
          col.copy(base).lerp(accent, band * 0.5 + n * 0.3);
          if (n2 > 0.7) col.lerp(new THREE.Color('#dbeafe'), 0.5);
        }
      }

      const idx = (y * w + x) * 4;
      data[idx] = col.r * 255;
      data[idx + 1] = col.g * 255;
      data[idx + 2] = col.b * 255;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  void rand;
  return finalize(canvas);
}

export function generateCloudTexture(seed: number, resolution = 512): THREE.Texture {
  const { canvas, ctx } = makeCanvas(resolution, resolution / 2);
  const w = canvas.width;
  const h = canvas.height;
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const octaves = resolution >= 512 ? 4 : 3;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = fbm((x / w) * 5, (y / h) * 2.5, octaves);
      const a = Math.max(0, n - 0.5) * 2.6;
      const idx = (y * w + x) * 4;
      data[idx] = 255;
      data[idx + 1] = 255;
      data[idx + 2] = 255;
      data[idx + 3] = Math.min(255, a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  void seed;
  return finalize(canvas);
}

export function generateGlowSprite(color: string, resolution = 128): THREE.Texture {
  const { canvas, ctx } = makeCanvas(resolution, resolution);
  const c = new THREE.Color(color);
  const grad = ctx.createRadialGradient(
    resolution / 2, resolution / 2, 0,
    resolution / 2, resolution / 2, resolution / 2
  );
  grad.addColorStop(0, `rgba(255,255,255,0.9)`);
  grad.addColorStop(0.25, `rgba(${c.r * 255},${c.g * 255},${c.b * 255},0.55)`);
  grad.addColorStop(0.6, `rgba(${c.r * 255},${c.g * 255},${c.b * 255},0.12)`);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, resolution, resolution);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function generateSunTexture(seed: number, resolution = 512): THREE.Texture {
  const { canvas, ctx } = makeCanvas(resolution, resolution / 2);
  const w = canvas.width;
  const h = canvas.height;
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const octaves = resolution >= 512 ? 5 : 3;
  const c1 = new THREE.Color('#ff9d2e');
  const c2 = new THREE.Color('#ffe8b0');
  const c3 = new THREE.Color('#c94f0a');
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = fbm((x / w) * 7, (y / h) * 3.5, octaves);
      const n2 = fbm((x / w) * 18 + 40, (y / h) * 9 + 40, 3);
      const col = c1.clone().lerp(c2, Math.pow(n, 1.6)).lerp(c3, (1 - n) * 0.5);
      if (n2 > 0.68) col.lerp(c2, 0.5);
      const idx = (y * w + x) * 4;
      data[idx] = col.r * 255;
      data[idx + 1] = col.g * 255;
      data[idx + 2] = col.b * 255;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  void seed;
  return finalize(canvas);
}

export function generateRingTexture(color: string, resolution = 256): THREE.Texture {
  const { canvas, ctx } = makeCanvas(resolution, 8);
  const rand = mulberry32(7);
  const c = new THREE.Color(color);
  for (let x = 0; x < resolution; x++) {
    const bandAlpha = 0.25 + rand() * 0.55;
    const shade = 0.6 + rand() * 0.4;
    ctx.fillStyle = `rgba(${c.r * 255 * shade},${c.g * 255 * shade},${c.b * 255 * shade},${bandAlpha})`;
    ctx.fillRect(x, 0, 1, 8);
  }
  return finalize(canvas, 1);
}
