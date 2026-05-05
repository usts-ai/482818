import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Lane = "À faire" | "En cours" | "À emballer" | "Prêt";

type Ticket = {
  id: string;
  title: string;
  meta: string;
  lane: Lane;
  tone: "rush" | "normal" | "allergene";
};

export function DispatchBoard() {
  const prefersReducedMotion = useReducedMotion();
  const [focus, setFocus] = useState<Lane>("En cours");

  const lanes: Lane[] = ["À faire", "En cours", "À emballer", "Prêt"];
  const tickets = useMemo<Ticket[]>(
    () => [
      { id: "PC-1842", title: "Bowl saumon x2", meta: "Allergène: arachide", lane: "À faire", tone: "allergene" },
      { id: "PC-1843", title: "Burger + frites", meta: "Sans oignon", lane: "À faire", tone: "normal" },
      { id: "PC-1844", title: "Menus x3", meta: "Regroupement Zone B", lane: "En cours", tone: "rush" },
      { id: "PC-1845", title: "Salade + dessert", meta: "Créneau 12:45", lane: "En cours", tone: "normal" },
      { id: "PC-1846", title: "Wrap + boisson", meta: "Priorité", lane: "À emballer", tone: "rush" },
      { id: "PC-1847", title: "Bowl veggie", meta: "Créneau 12:35", lane: "Prêt", tone: "normal" },
    ],
    []
  );

  const toneStyle = (t: Ticket["tone"]) => {
    if (t === "allergene") return { bg: "rgba(230,0,35,.14)", br: "rgba(230,0,35,.28)", dot: "#E60023", tag: "Allergène" };
    if (t === "rush") return { bg: "rgba(255,111,0,.14)", br: "rgba(255,111,0,.30)", dot: "#FF6F00", tag: "Rush" };
    return { bg: "rgba(0,201,255,.10)", br: "rgba(255,255,255,.14)", dot: "rgba(0,201,255,.90)", tag: "Standard" };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8">
        <div className="flex flex-wrap gap-2">
          {lanes.map((l) => {
            const is = focus === l;
            return (
              <button
                key={l}
                type="button"
                className="relative rounded-xl px-3 py-2 text-sm font-medium"
                style={{
                  background: is ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.06)",
                  border: `1px solid ${is ? "rgba(255,255,255,.20)" : "rgba(255,255,255,.12)"}`,
                }}
                onClick={() => setFocus(l)}
              >
                <span className="relative z-10">{l}</span>
                {is && (
                  <motion.span
                    layoutId="lane_focus"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        "radial-gradient(400px 80px at 30% 50%, rgba(0,201,255,.18), transparent 55%), radial-gradient(360px 80px at 80% 50%, rgba(230,0,35,.16), transparent 55%), rgba(255,255,255,.06)",
                      border: "1px solid rgba(255,255,255,.18)",
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {tickets
              .filter((t) => t.lane === focus)
              .map((t) => {
                const s = toneStyle(t.tone);
                return (
                  <motion.div
                    key={t.id}
                    layout
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    className="rounded-2xl p-4"
                    style={{ background: "rgba(0,0,0,.34)", border: "1px solid rgba(255,255,255,.12)" }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">#{t.id}</div>
                        <div className="mt-1 text-sm" style={{ color: "rgba(255,255,255,.86)" }}>
                          {t.title}
                        </div>
                        <div className="mt-1 text-xs" style={{ color: "rgba(255,255,255,.65)" }}>
                          {t.meta}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: s.bg, border: `1px solid ${s.br}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: s.dot }} />
                        {s.tag}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="text-xs" style={{ color: "rgba(255,255,255,.65)" }}>
                        Estimation: <span className="font-semibold text-white/90">{t.tone === "rush" ? "5–7 min" : "7–10 min"}</span>
                      </div>
                      <button
                        type="button"
                        className="rounded-xl px-3 py-2 text-xs font-medium"
                        style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)" }}
                      >
                        Détails
                      </button>
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)" }}>
          <div className="text-sm font-semibold">Transitions de poste</div>
          <div className="mt-1 text-sm" style={{ color: "rgba(255,255,255,.70)" }}>
            Démo visuelle: les lots se déplacent selon votre focus.
          </div>

          <div className="mt-4 space-y-3">
            {lanes.map((l) => {
              const count = tickets.filter((t) => t.lane === l).length;
              return (
                <div key={l} className="rounded-2xl px-4 py-3" style={{ background: "rgba(0,0,0,.34)", border: "1px solid rgba(255,255,255,.12)" }}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-medium">{l}</div>
                    <div className="text-sm font-semibold">{count}</div>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.10)" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, rgba(230,0,35,.92), rgba(255,111,0,.92), rgba(0,201,255,.9))" }}
                      initial={prefersReducedMotion ? undefined : { width: "0%" }}
                      animate={prefersReducedMotion ? undefined : { width: `${Math.min(96, 18 + count * 18)}%` }}
                      transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

