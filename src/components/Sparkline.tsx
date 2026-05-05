import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Sparkline({ values, tone }: { values: number[]; tone: string }) {
  const prefersReducedMotion = useReducedMotion();
  const { d, min, max } = useMemo(() => {
    const w = 240;
    const h = 56;
    const pad = 6;
    const vmin = Math.min(...values);
    const vmax = Math.max(...values);
    const span = Math.max(1, vmax - vmin);
    const step = (w - pad * 2) / Math.max(1, values.length - 1);
    const points = values.map((v, i) => {
      const x = pad + i * step;
      const y = pad + (h - pad * 2) * (1 - (v - vmin) / span);
      return { x, y };
    });
    const path = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(" ");
    return { d: path, min: vmin, max: vmax };
  }, [values]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <div className="text-[11px]" style={{ color: "rgba(255,255,255,.60)" }}>
          min {min}
        </div>
        <div className="text-[11px]" style={{ color: "rgba(255,255,255,.60)" }}>
          max {max}
        </div>
      </div>
      <svg viewBox="0 0 240 56" className="mt-2 h-14 w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`sp_${tone.replace(/[^a-z0-9]/gi, "")}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={tone} stopOpacity="0.95" />
            <stop offset="1" stopColor="rgba(255,255,255,.85)" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <path d="M 6 50 L 234 50" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
        <motion.path
          d={d}
          fill="none"
          stroke={`url(#sp_${tone.replace(/[^a-z0-9]/gi, "")})`}
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0.7 }}
          animate={prefersReducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
    </div>
  );
}

