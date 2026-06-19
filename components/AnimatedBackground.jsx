"use client";

import { useEffect, useRef } from "react";

const symbols = [
  String.fromCodePoint(0x1f382),
  String.fromCodePoint(0x1f9c1),
  String.fromCodePoint(0x1f370),
  String.fromCodePoint(0x1f380)
];

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let frameId;
    let width = 0;
    let height = 0;
    let items = [];

    function resetItem(item, fromTop = false) {
      item.x = Math.random() * width;
      item.y = fromTop ? Math.random() * height : height + Math.random() * 160;
      item.size = 28 + Math.random() * 42;
      item.opacity = 0.28 + Math.random() * 0.24;
      item.speed = 1 + Math.random() * 2;
      item.sway = 18 + Math.random() * 42;
      item.phase = Math.random() * Math.PI * 2;
      item.rotation = Math.random() * Math.PI * 2;
      item.rotationSpeed = ((0.5 + Math.random() * 1.5) * Math.PI) / 180 * (Math.random() > 0.5 ? 1 : -1);
      item.symbol = symbols[Math.floor(Math.random() * symbols.length)];
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      items = Array.from({ length: 24 }, () => {
        const item = {};
        resetItem(item, true);
        return item;
      });
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      items.forEach((item) => {
        item.y -= item.speed;
        item.phase += 0.018;
        item.rotation += item.rotationSpeed;

        if (item.y < -80) resetItem(item);

        const x = item.x + Math.sin(item.phase) * item.sway;
        context.save();
        context.globalAlpha = item.opacity;
        context.translate(x, item.y);
        context.rotate(item.rotation);
        context.font = `${item.size}px serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(item.symbol, 0, 0);
        context.restore();
      });
      frameId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[2] h-screen w-screen" aria-hidden="true" />;
}
