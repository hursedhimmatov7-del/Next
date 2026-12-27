"use client";

import { useEffect, useRef } from "react";

const words = "html css tailwind sass javascript typescript react next zustand jotai rtkq tanstack query c++ ";
const colors = ["#2b130b", "#48190a", "#6b240a", "#92350c", "#b94a0f", "#d96616", "#ee8526", "#f8a63d", "#fdc563", "#ffdd92", "#ffefc4", "#fffaea"];
const letters = [...new Set(words.replaceAll(" ", ""))];

// Плавный шум: из него получаются пятна на поверхности и лучи короны
function hash(x: number, y: number, z: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function noise(x: number, y: number, z: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = (x - ix) ** 2 * (3 - 2 * (x - ix));
  const fy = (y - iy) ** 2 * (3 - 2 * (y - iy));
  const fz = (z - iz) ** 2 * (3 - 2 * (z - iz));
  const layer = (k: number) => mix(
    mix(hash(ix, iy, k), hash(ix + 1, iy, k), fx),
    mix(hash(ix, iy + 1, k), hash(ix + 1, iy + 1, k), fx),
    fy,
  );
  return mix(layer(iz), layer(iz + 1), fz);
}

export default function Sun() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    const atlas = document.createElement("canvas");
    let width = 0;
    let height = 0;
    let cellX = 7;
    let cellY = 10;
    let ratio = 1;
    let frame = 0;
    let last = 0;
    let visible = true;
    const start = performance.now();

    // Каждая буква один раз рисуется во всех цветах, потом копируется из этой картинки
    function drawAtlas() {
      const paint = atlas.getContext("2d");
      if (!paint) return;
      atlas.width = letters.length * cellX * ratio;
      atlas.height = colors.length * cellY * 2 * ratio;
      paint.scale(ratio, ratio);
      paint.font = `600 ${cellY - 0.5}px ui-monospace, Consolas, monospace`;
      paint.textAlign = "center";
      colors.forEach((color, row) => {
        paint.fillStyle = color;
        letters.forEach((letter, col) => paint.fillText(letter, (col + 0.5) * cellX, (row * 2 + 0.74) * cellY));
      });
    }

    function draw(now: number) {
      if (!ctx || !width) return;
      const time = calm ? 8 : (now - start) / 1000;
      const rise = calm ? 1 : 1 - (1 - Math.min(Math.max(time, 0) / 2, 1)) ** 4;
      const wide = window.innerWidth >= 1024;
      const radius = wide ? Math.min(width * 0.27, height * 0.4) : Math.min(width * 0.42, height * 0.23);
      const centerX = wide ? width * 0.73 : width * 0.62;
      const centerY = (wide ? height * 0.53 : height * 0.32) + (1 - rise) * height * 0.5;
      const reach = radius * 1.22;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = Math.max(rise, 0);

      const firstRow = Math.max(0, Math.floor((centerY - reach) / cellY));
      const lastRow = Math.min(Math.ceil(height / cellY), Math.ceil((centerY + reach) / cellY));
      const firstCol = Math.max(0, Math.floor((centerX - reach) / cellX));
      const lastCol = Math.min(Math.ceil(width / cellX), Math.ceil((centerX + reach) / cellX));
      const turn = time * 0.07;

      for (let row = firstRow; row <= lastRow; row++) {
        for (let col = firstCol; col <= lastCol; col++) {
          const letter = words[(col + row * 17) % words.length];
          if (letter === " ") continue;

          const x = (col + 0.5) * cellX;
          const y = (row + 0.5) * cellY;
          const dx = (x - centerX) / radius;
          const dy = (y - centerY) / radius;
          const distance = Math.hypot(dx, dy);
          let light: number;

          if (distance < 1) {
            const dz = Math.sqrt(1 - distance * distance);
            const sx = dx * Math.cos(turn) + dz * Math.sin(turn);
            const sz = dz * Math.cos(turn) - dx * Math.sin(turn);
            const big = noise(sx * 2.4 + 20, dy * 2.4 + 20, sz * 2.4 + 20 + time * 0.03);
            const fine = noise(sx * 9 + 40, dy * 9 + 40, sz * 9 + 40 + time * 0.1);
            light = 0.2 + dz * 0.5 + (big - 0.5) * 0.75 + (fine - 0.5) * 0.4;
            light = Math.max(light, 0.12);
          } else {
            const rays = noise(dx / distance * 7 + 20, dy / distance * 7 + 20, distance * 2 - time * 0.15 + 100);
            light = rays * 0.3 - (distance - 1) * 1.3;
            if (light < 0.02) continue;
          }

          const near = Math.hypot(x - pointer.x, y - pointer.y) / (radius * 0.4);
          if (near < 1 && distance < 1) light += (1 - near) ** 2 * 0.45;

          const level = Math.min(colors.length - 1, Math.floor(light * colors.length));
          ctx.drawImage(atlas, letters.indexOf(letter) * cellX * ratio, level * cellY * 2 * ratio, cellX * ratio, cellY * ratio, col * cellX, row * cellY, cellX, cellY);
        }
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      ratio = window.devicePixelRatio > 1 ? 2 : 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      cellX = width < 640 ? 5 : 7;
      cellY = width < 640 ? 8 : 11;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
      drawAtlas();
      draw(performance.now());
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < 40) return;
      last = now;
      draw(now);
    }

    function move(event: PointerEvent) {
      if (!canvas || event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    }

    const sizes = new ResizeObserver(resize);
    const screen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    sizes.observe(canvas);
    screen.observe(canvas);
    if (!calm) {
      window.addEventListener("pointermove", move);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      sizes.disconnect();
      screen.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />;
}
