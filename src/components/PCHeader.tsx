import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type SectionKey = "vue" | "commandes" | "cuisine" | "livraisons" | "multicanal" | "conformite";

export function PCHeader({
  active,
  onChange,
  palette,
  tabs,
}: {
  active: SectionKey;
  onChange: (k: SectionKey) => void;
  palette: {
    bg: string;
    ink: string;
    muted: string;
    stroke: string;
    brand: string;
    brand2: string;
    ok: string;
    info: string;
    violet: string;
  };
  tabs: Array<{ key: SectionKey; label: string; sub: string }>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeMeta = useMemo(() => tabs.find((t) => t.key === active), [active, tabs]);

  return (
    <div className="sticky top-0 z-50">
      <div
        className="mx-auto max-w-6xl px-4"
        style={{
          backdropFilter: "blur(14px)",
        }}
      >
        <div
          className="mt-3 rounded-2xl px-3 sm:px-4 py-3"
          style={{
            background: "rgba(10,10,16,.55)",
            border: `1px solid ${palette.stroke}`,
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              className="group flex items-center gap-3 rounded-xl px-2 py-2 text-left"
              onClick={() => onChange("vue")}
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${palette.brand}, ${palette.brand2})`,
                  boxShadow: "0 18px 48px rgba(230,0,35,.18)",
                }}
                aria-hidden="true"
              >
                <span className="h-3 w-3 rounded-sm bg-white/95 rotate-12" />
              </span>
              <span className="hidden sm:block">
                <div className="text-sm font-semibold tracking-tight">Pink Corner Ops</div>
                <div className="text-xs" style={{ color: palette.muted }}>
                  Gestion urbaine · livraisons regroupées
                </div>
              </span>
              <span className="sm:hidden">
                <div className="text-sm font-semibold tracking-tight">Pink Corner</div>
                <div className="text-xs" style={{ color: palette.muted }}>
                  Ops
                </div>
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {tabs.map((t) => {
                const isActive = t.key === active;
                return (
                  <button
                    key={t.key}
                    type="button"
                    className="relative rounded-xl px-3 py-2 text-sm font-medium transition"
                    style={{
                      color: "rgba(255,255,255,.92)",
                      background: isActive ? "rgba(255,255,255,.10)" : "transparent",
                      border: `1px solid ${isActive ? "rgba(255,255,255,.20)" : "transparent"}`,
                    }}
                    onClick={() => onChange(t.key)}
                  >
                    <span className="relative z-10">{t.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="pc_active_tab"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background:
                            "radial-gradient(600px 120px at 30% 50%, rgba(0,201,255,.18), transparent 55%), radial-gradient(500px 120px at 80% 50%, rgba(230,0,35,.16), transparent 55%), rgba(255,255,255,.06)",
                          border: `1px solid rgba(255,255,255,.16)`,
                        }}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block text-right">
                <div className="text-xs font-medium" style={{ color: "rgba(255,255,255,.88)" }}>
                  Focus: {activeMeta?.label ?? "—"}
                </div>
                <div className="text-xs" style={{ color: palette.muted }}>
                  {activeMeta?.sub ?? ""}
                </div>
              </div>

              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium"
                style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
              >
                Menu
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                className="lg:hidden mt-3 overflow-hidden rounded-2xl"
                style={{ border: `1px solid ${palette.stroke}`, background: "rgba(255,255,255,.06)" }}
                initial={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                animate={prefersReducedMotion ? undefined : { height: "auto", opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="p-2">
                  {tabs.map((t) => {
                    const isActive = active === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        className="w-full rounded-xl px-3 py-3 text-left"
                        style={{
                          background: isActive ? "rgba(255,255,255,.10)" : "transparent",
                          border: `1px solid ${isActive ? "rgba(255,255,255,.18)" : "transparent"}`,
                        }}
                        onClick={() => {
                          onChange(t.key);
                          setMobileOpen(false);
                        }}
                      >
                        <div className="text-sm font-semibold">{t.label}</div>
                        <div className="mt-0.5 text-xs" style={{ color: palette.muted }}>
                          {t.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="h-3" />
    </div>
  );
}

