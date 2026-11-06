"use client";

import { useEffect, useId, useRef } from "react";

type Vertex = [number, number, number];

// Three open faces follow the cut-outs in the approved cube symbol.
const faces: Vertex[][] = [
  [
    [-1, 1, -1],
    [1, 1, -1],
    [1, 1, -0.24],
    [-0.24, 1, -0.24],
    [-0.24, 1, 1],
    [-1, 1, 1],
  ],
  [
    [-1, 0.92, 1],
    [0.94, 0.92, 1],
    [0.94, 0.27, 1],
    [-0.24, 0.27, 1],
    [-0.24, -0.87, 1],
    [0.94, -0.87, 1],
    [0.94, -1, 1],
    [-1, -1, 1],
  ],
  [
    [1, 0.92, 0.94],
    [1, 0.92, -1],
    [1, -1, -1],
    [1, -1, 0.94],
  ],
];

function project(face: Vertex[], angle: number) {
  return (
    face
      .map(([x, y, z], i) => {
        const horizontal = x * Math.cos(angle) - z * Math.sin(angle);
        const depth = x * Math.sin(angle) + z * Math.cos(angle);
        return (
          (i ? "L" : "M") +
          (110 + horizontal * 72).toFixed(2) +
          " " +
          (123 - y * 0.866 * 72 + depth * 0.5 * 72).toFixed(2)
        );
      })
      .join(" ") + "Z"
  );
}

export function Cube() {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const paths = svg.querySelectorAll("path");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      last = 0;
    const draw = (time: number) => {
      if (time - last > 32) {
        const angle = Math.PI / 4 + Math.sin(time / 2900) * 0.16;
        paths.forEach((path, i) =>
          path.setAttribute("d", project(faces[i], angle)),
        );
        last = time;
      }
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
      else
        paths.forEach((path, i) =>
          path.setAttribute("d", project(faces[i], Math.PI / 4)),
        );
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  return (
    <svg
      ref={ref}
      className="cube-art"
      viewBox="0 0 220 246"
      aria-hidden="true"
    >
      <defs>
        {[
          ["#06406f", "#1dc9ff"],
          ["#45586a", "#10283b"],
          ["#21c4ff", "#055bad"],
        ].map(([start, end], i) => (
          <linearGradient
            key={i}
            id={id + i}
            x2={i === 0 ? "1" : "0.7"}
            y2={i === 0 ? "0" : "1"}
          >
            <stop stopColor={start} />
            <stop offset="1" stopColor={end} />
          </linearGradient>
        ))}
      </defs>
      {faces.map((face, i) => (
        <path
          key={i}
          d={project(face, Math.PI / 4)}
          fill={"url(#" + id + i + ")"}
          stroke={["#5dbaf2", "#628198", "#3dacff"][i]}
        />
      ))}
    </svg>
  );
}
