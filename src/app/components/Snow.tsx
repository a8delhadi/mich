"use client";

import { CSSProperties, useEffect, useState } from "react";

/** Each layer is a repeating tile of dots that slides down by exactly one tile, so the loop has no seam. */
const layers = [
  { size: 420, dots: 11, radius: 0.9, seconds: 34, seed: 3 },
  { size: 560, dots: 10, radius: 1.4, seconds: 26, seed: 11 },
  { size: 700, dots: 9, radius: 1.9, seconds: 20, seed: 29 },
].map(({ size, dots, radius, seconds, seed }) => {
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 4; i++) random(); // The first values of a small seed are all close to zero.
  const images = Array.from({ length: dots }, () => {
    const x = Math.round(random() * size);
    const y = Math.round(random() * size);
    return `radial-gradient(${radius}px ${radius}px at ${x}px ${y}px, rgba(226,235,255,0.95) 55%, transparent 100%)`;
  });
  const style: CSSProperties & { "--tile": string } = {
    "--tile": `${size}px`,
    top: -size,
    backgroundImage: images.join(","),
    backgroundSize: `${size}px ${size}px`,
    animationDuration: `${seconds}s`,
  };
  return { size, style };
});

/** December only. Plain CSS movement: no script runs while it snows. */
export default function Snow() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(new Date().getMonth() === 11 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!show) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div className="sway absolute -inset-x-8 inset-y-0">
        {layers.map(({ size, style }) => (
          <div key={size} className="snow absolute inset-x-0 bottom-0" style={style} />
        ))}
      </div>
    </div>
  );
}
