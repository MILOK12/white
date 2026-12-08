import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "MILOK" }] }),
  component: Index,
});

const depth = Array.from({ length: 14 }, (_, i) => {
  const d = i + 1;
  const l = 0.55 - i * 0.025;
  return `${d}px ${d}px 0 oklch(${l} 0.2 265)`;
}).join(", ");

function Index() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState(false);
  const start = useRef({ x: 0, y: 0, px: 0, py: 0 });

  return (
    <div className="relative h-screen overflow-hidden bg-background touch-none">
      <div
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
          setDrag(true);
        }}
        onPointerMove={(e) => {
          if (!drag) return;
          setPos({
            x: start.current.px + e.clientX - start.current.x,
            y: start.current.py + e.clientY - start.current.y,
          });
        }}
        onPointerUp={() => setDrag(false)}
        className="absolute left-1/2 top-1/2 select-none text-[22vw] font-black leading-none tracking-tight text-primary"
        style={{
          transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) perspective(800px) rotateX(${drag ? 8 : 15}deg) rotateY(-12deg) scale(${drag ? 1.05 : 1})`,
          textShadow: `${depth}, 20px 30px 40px oklch(0 0 0 / 0.3)`,
          color: "oklch(0.65 0.22 265)",
          cursor: drag ? "grabbing" : "grab",
          transition: drag ? "none" : "transform 0.2s",
        }}
      >
        MILOK
      </div>
    </div>
  );
}
