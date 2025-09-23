"use client";

import React, { useEffect, useRef } from "react";

const COLORS = [
  "#3b82f6", // blue-500
  "#2563eb", // blue-600
  "#f97316", // orange-500
  "#ea580c", // orange-600
  "#ef4444", // red-500
  "#dc2626", // red-600
];

function createPiece(doc: Document, x: number, y: number) {
  const piece = doc.createElement("span");
  piece.className = "confetti-piece";
  const size = 6 + Math.random() * 6;
  piece.style.left = `${x}px`;
  piece.style.top = `${y}px`;
  piece.style.width = `${size}px`;
  piece.style.height = `${size * (0.7 + Math.random() * 0.6)}px`;
  piece.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
  piece.style.transform = `rotate(${Math.random() * 360}deg)`;
  piece.style.opacity = `${0.8 + Math.random() * 0.2}`;
  return piece;
}

export default function FunBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { innerWidth: W, innerHeight: H } = window;

    function burst(cx?: number, cy?: number) {
      const x = cx ?? (W * (0.2 + Math.random() * 0.6));
      const y = cy ?? (H * (0.15 + Math.random() * 0.3));
      const count = 40 + Math.floor(Math.random() * 25);
      const pieces: HTMLSpanElement[] = [];
      for (let i = 0; i < count; i++) {
        const p = createPiece(document, x, y);
        container.appendChild(p);
        pieces.push(p);
        // schedule cleanup after animation
        setTimeout(() => p.remove(), 3000 + Math.random() * 1000);
      }
    }

    // initial and periodic bursts
    burst();
    const id = setInterval(() => burst(), 6000);

    // tap to celebrate
    function handleClick(e: MouseEvent) {
      burst(e.clientX, e.clientY);
    }
    window.addEventListener("click", handleClick);

    return () => {
      clearInterval(id);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="fun-bg fixed inset-0 -z-10 pointer-events-none" aria-hidden>
      {/* soft gradient blobs */}
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      {/* confetti layer */}
      <div ref={containerRef} className="confetti-layer absolute inset-0 overflow-hidden" />
    </div>
  );
}


