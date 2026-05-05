import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function DonutKpi({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: number;
  tone: string;
  sub: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const r = 26;
  const c = 2 * Math.PI * r;
  const dash = useMemo(() => Math.max(0, Math.min(100, value)) / 100, [value]);

  return (
    <div
      className="rounded-2xl p-3"
      style={{
        background: "rgba(255,255,255,.06)",
        border: "1px solid rgba(255,255,255,.12)",
      }}
    >
      <div className="flex items-center gap-3">
        <svg width="62" height="62" viewBox="0 0 62 62" aria-hidden="true">
          <circle cx="31" cy="31" r={r} stroke="rgba(255,255,255,.12)" strokeWidth="8" fill="none" />
          <motion.circle
            cx="31"
            cy="31"
            r={r}
            stroke={tone}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${c.toFixed(2)} ${c.toFixed(2)}`}
            initial={prefersReducedMotion ? undefined : { strokeDashoffset: c }}
            animate={prefersReducedMotion ? undefined : { strokeDashoffset: c * (1 - dash) }}
            transition={{ duration: 1.05, ease: [0.2, 0.8, 0.2, 1] }}
            transform="rotate(-90 31 31)"
          />
        </svg>
        <div className="min-w-0">
          <div className="text-xs font-medium" style={{ color: "rgba(255,255,255,.88)" }}>
            {label}
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <div className="text-lg font-semibold">{value}%</div>
            <span
              className="inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{ background: `${tone}22`, border: `1px solid ${tone}33`, color: "rgba(255,255,255,.90)" }}
            >
              stable
            </span>
          </div>
          <div className="mt-0.5 text-xs" style={{ color: "rgba(255,255,255,.65)" }}>
            {sub}
          </div>
        </div>
      </div>
    </div>
  );
}

