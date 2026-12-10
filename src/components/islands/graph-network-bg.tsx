"use client";

import { useEffect, useRef } from "react";

import * as tokens from "@/design/tokens";

class NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;

  constructor(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.22;
    this.vy = (Math.random() - 0.5) * 0.22;
    this.size = Math.random() * 2 + 1;
  }

  update(w: number, h: number) {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = w;
    if (this.x > w) this.x = 0;
    if (this.y < 0) this.y = h;
    if (this.y > h) this.y = 0;
  }
}

export function GraphNetworkBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    let animId: number;
    let particles: NodeParticle[] = [];
    let lastWidth = window.innerWidth;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 60 : 140;
    const maxDistance = isMobile ? 150 : 230;
    const maxDistanceSq = maxDistance * maxDistance;

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      if (Math.abs(w - lastWidth) > 50 || particles.length === 0) {
        lastWidth = w;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
          particles.push(new NodeParticle(w, h));
        }
      }
    };

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const styles = getComputedStyle(document.documentElement);
      const canvasBg = styles.getPropertyValue("--bg-canvas").trim() || "rgb(255, 255, 255)";
      const edgeLine = styles.getPropertyValue("--border-default").trim() || "rgb(209, 217, 224)";
      const nodeInk = styles.getPropertyValue("--fg-subtle").trim() || "rgb(129, 139, 152)";

      ctx.fillStyle = canvasBg;
      ctx.fillRect(0, 0, w, h);

      ctx.beginPath();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = nodeInk;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update(w, h);
        ctx.rect(p.x, p.y, p.size, p.size);
      }
      ctx.fill();

      ctx.lineWidth = 0.5;
      ctx.strokeStyle = edgeLine;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          if (Math.abs(dx) > maxDistance) continue;
          const dy = p1.y - p2.y;
          if (Math.abs(dy) > maxDistance) continue;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistanceSq) {
            ctx.globalAlpha = (1 - Math.sqrt(distSq) / maxDistance) * 0.45;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={tokens.overrides["graph-network-canvas"]}
    />
  );
}
