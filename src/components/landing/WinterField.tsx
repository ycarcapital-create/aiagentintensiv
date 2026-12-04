"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  gold: boolean;
  berry: boolean;
  star: boolean;
};

export function WinterField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    const flakes: Flake[] = [];

    const make = (y?: number): Flake => ({
      x: Math.random() * Math.max(width, window.innerWidth),
      y: y ?? Math.random() * Math.max(height, window.innerHeight),
      r: Math.random() * 1.5 + 0.45,
      vx: Math.random() * 0.22 - 0.11,
      vy: Math.random() * 0.38 + 0.12,
      a: Math.random() * 0.38 + 0.14,
      gold: Math.random() > 0.86,
      berry: Math.random() > 0.88,
      star: Math.random() > 0.93,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (flakes.length === 0) {
        for (let index = 0; index < 52; index += 1) flakes.push(make());
      }
    };

    const drawStar = (x: number, y: number, radius: number) => {
      context.beginPath();
      context.moveTo(x - radius, y);
      context.lineTo(x + radius, y);
      context.moveTo(x, y - radius);
      context.lineTo(x, y + radius);
      context.stroke();
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      const nx = pointer.active ? (pointer.x / width) * 2 - 1 : 0;
      const ny = pointer.active ? (pointer.y / height) * 2 - 1 : 0;
      document.documentElement.style.setProperty("--snow-x", nx.toFixed(3));
      document.documentElement.style.setProperty("--snow-y", ny.toFixed(3));

      for (const flake of flakes) {
        flake.y += flake.vy;
        flake.x += flake.vx;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        if (flake.x < -6) flake.x = width + 6;
        if (flake.x > width + 6) flake.x = -6;

        let shiftX = 0;
        let shiftY = 0;
        if (pointer.active) {
          const dx = flake.x - pointer.x;
          const dy = flake.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 150 && distance > 0.5) {
            const force = (1 - distance / 150) * 16;
            shiftX = (dx / distance) * force;
            shiftY = (dy / distance) * force;
          }
        }

        const x = flake.x + shiftX;
        const y = flake.y + shiftY;
        context.strokeStyle = flake.berry
          ? `rgba(226,61,61,${Math.min(flake.a + 0.2, 0.85)})`
          : flake.gold
            ? `rgba(240,180,41,${flake.a})`
            : `rgba(236,246,255,${flake.a})`;
        context.fillStyle = context.strokeStyle;
        context.lineWidth = 0.8;
        if (flake.star) drawStar(x, y, flake.r + 1.4);
        else {
          context.beginPath();
          context.arc(x, y, flake.r, 0, Math.PI * 2);
          context.fill();
        }
      }

      frame = requestAnimationFrame(paint);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    frame = requestAnimationFrame(paint);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      document.documentElement.style.removeProperty("--snow-x");
      document.documentElement.style.removeProperty("--snow-y");
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}
