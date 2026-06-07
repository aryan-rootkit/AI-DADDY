"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  connections: number[];
  pulse: number;
  pulseSpeed: number;
}

export function CircuitNetwork({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let nodes: Node[] = [];
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    const initNodes = () => {
      const cols = Math.ceil(canvas.width / 100);
      const rows = Math.ceil(canvas.height / 100);
      nodes = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (Math.random() > 0.4) continue;
          const x = col * 100 + (Math.random() - 0.5) * 40;
          const y = row * 100 + (Math.random() - 0.5) * 40;
          nodes.push({
            x,
            y,
            connections: [],
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: 0.02 + Math.random() * 0.03,
          });
        }
      }

      nodes.forEach((node, i) => {
        nodes.forEach((other, j) => {
          if (i === j) return;
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && node.connections.length < 3) {
            node.connections.push(j);
          }
        });
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      nodes.forEach((node) => {
        node.pulse += node.pulseSpeed;
        const pulseVal = (Math.sin(node.pulse) + 1) / 2;

        node.connections.forEach((connIdx) => {
          const target = nodes[connIdx];
          if (!target) return;

          const gradient = ctx.createLinearGradient(node.x, node.y, target.x, target.y);
          gradient.addColorStop(0, `rgba(255, 215, 0, ${0.1 + pulseVal * 0.15})`);
          gradient.addColorStop(0.5, `rgba(0, 82, 255, ${0.05 + pulseVal * 0.1})`);
          gradient.addColorStop(1, `rgba(255, 215, 0, ${0.1 + pulseVal * 0.15})`);

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1;
          ctx.stroke();

          const progress = ((time * 0.5 + node.pulse) % 1);
          const px = node.x + (target.x - node.x) * progress;
          const py = node.y + (target.y - node.y) * progress;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 215, 0, ${0.6 + pulseVal * 0.4})`;
          ctx.fill();
        });

        ctx.beginPath();
        ctx.arc(node.x, node.y, 3 + pulseVal * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 0, ${0.3 + pulseVal * 0.5})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 6 + pulseVal * 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 82, 255, ${0.1 + pulseVal * 0.2})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    initNodes();
    draw();

    const handleResize = () => {
      resize();
      initNodes();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
