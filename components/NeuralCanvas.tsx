"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive "connected web nodes" animation for the hero.
 *
 * A field of nodes drifts slowly; nearby nodes are linked with lines whose
 * opacity falls off with distance, evoking a digital brain / network. The
 * cursor acts as an attractor — nodes lean toward it and links to the pointer
 * glow brighter — reinforcing the web + AI motif in brand red/blue.
 *
 * Implementation notes:
 *  - Pure canvas 2D for performance; no animation library in the render loop.
 *  - DPR-aware sizing for crisp lines on retina screens.
 *  - Pauses when offscreen (IntersectionObserver) and respects reduced motion.
 */

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: "red" | "blue";
};

const RED: [number, number, number] = [225, 29, 42];
const BLUE: [number, number, number] = [29, 78, 216];

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let raf = 0;
    let running = true;

    // pointer lives in CSS pixels; off-screen by default
    const pointer = { x: -9999, y: -9999, active: false };

    const LINK_DIST = 130;
    const POINTER_DIST = 200;

    function nodeCount() {
      // density scales with area but is capped for performance
      return Math.min(Math.floor((width * height) / 14000), 90);
    }

    function makeNodes() {
      const count = nodeCount();
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 1,
        hue: i % 3 === 0 ? "red" : "blue",
      }));
    }

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeNodes();
    }

    function rgba([r, g, b]: [number, number, number], a: number) {
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }

    function step() {
      if (!running) return;
      ctx!.clearRect(0, 0, width, height);

      for (const n of nodes) {
        // gentle pointer attraction
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < POINTER_DIST && dist > 0.001) {
            const pull = (1 - dist / POINTER_DIST) * 0.35;
            n.vx += (dx / dist) * pull * 0.05;
            n.vy += (dy / dist) * pull * 0.05;
          }
        }

        n.x += n.vx;
        n.y += n.vy;

        // friction keeps velocities from running away after attraction
        n.vx *= 0.99;
        n.vy *= 0.99;

        // wrap around edges for a continuous field
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // links between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.5;
            const color = a.hue === "red" || b.hue === "red" ? RED : BLUE;
            ctx!.strokeStyle = rgba(color, alpha);
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // links from pointer to nearby nodes (the "thinking" highlight)
      if (pointer.active) {
        for (const n of nodes) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < POINTER_DIST) {
            const alpha = (1 - dist / POINTER_DIST) * 0.8;
            ctx!.strokeStyle = rgba(n.hue === "red" ? RED : BLUE, alpha);
            ctx!.lineWidth = 1.1;
            ctx!.beginPath();
            ctx!.moveTo(pointer.x, pointer.y);
            ctx!.lineTo(n.x, n.y);
            ctx!.stroke();
          }
        }
      }

      // nodes on top
      for (const n of nodes) {
        const color = n.hue === "red" ? RED : BLUE;
        ctx!.fillStyle = rgba(color, 0.9);
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fill();
      }

      raf = requestAnimationFrame(step);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }
    function onLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement?.addEventListener("pointermove", onMove);
    canvas.parentElement?.addEventListener("pointerleave", onLeave);

    // pause rendering when the hero scrolls out of view
    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running && !reduce) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    if (reduce) {
      // draw a single static frame for reduced-motion users
      step();
      running = false;
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(step);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
