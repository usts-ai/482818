import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type EventTone = "ok" | "info" | "warn";
type Event = { t: string; title: string; desc: string; tone: EventTone };

export function LiveTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);

  const events = useMemo<Event[]>(
    () => [
      { t: "12:18", title: "Regroupement créé", desc: "Zone B · 4 commandes · fenêtre 12:25–12:45", tone: "info" },
      { t: "12:19", title: "Cuisine: lot lancé", desc: "Priorités recalculées · allergènes mis en évidence", tone: "warn" },
      { t: "12:20", title: "Triporteur TP-07 assigné", desc: "ETA hub 4 min · charge 2/5", tone: "ok" },
      { t: "12:21", title: "Message multicanal envoyé", desc: "Confirmation + suivi · WhatsApp & SMS", tone: "info" },
      { t: "12:22", title: "Créneau dynamique ajusté", desc: "Fenêtre affinée · surcharge évitée", tone: "ok" },
    ],
    []
  );

  const tone = (k: EventTone) => {
    if (k === "ok") return { dot: "#4CAF50", bg: "rgba(76,175,80,.14)", br: "rgba(76,175,80,.28)" };
    if (k === "warn") return { dot: "#FF6F00", bg: "rgba(255,111,0,.14)", br: "rgba(255,111,0,.30)" };
    return { dot: "#00C9FF", bg: "rgba(0,201,255,.12)", br: "rgba(0,201,255,.28)" };
  };

  return (
    <div className="space-y-2">
      {events.map((e, idx) => {
        const s = tone(e.tone);
        const is = hover === idx;
        return (
          <motion.div
            key={e.t + e.title}
            className="rounded-2xl px-4 py-3"
            style={{
              background: is ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.06)",
              border: `1px solid ${is ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.12)"}`,
            }}
            onMouseEnter={() => setHover(idx)}
            onMouseLeave={() => setHover(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: "rgba(0,0,0,.30)", border: "1px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.75)" }}>
                    {e.t}
                  </span>
                  <div className="text-sm font-semibold truncate">{e.title}</div>
                </div>
                <div className="mt-1 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.68)" }}>
                  {e.desc}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: s.bg, border: `1px solid ${s.br}` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: s.dot }} />
                Signal
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

