import React, { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { PCHeader } from "../components/PCHeader";
import { PCFooter } from "../components/PCFooter";
import { GlassCard } from "../components/GlassCard";
import { Sparkline } from "../components/Sparkline";
import { DonutKpi } from "../components/DonutKpi";
import { DispatchBoard } from "../components/DispatchBoard";
import { LiveTimeline } from "../components/LiveTimeline";

type SectionKey = "vue" | "commandes" | "cuisine" | "livraisons" | "multicanal" | "conformite";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555992336-03a23c9b0f0a?auto=format&fit=crop&w=2400&q=80";
const CARGO_IMAGE =
  "https://images.unsplash.com/photo-1520975958225-85f4b1f4c7e4?auto=format&fit=crop&w=2400&q=80";
const KITCHEN_IMAGE =
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=2400&q=80";

export function PinkCornerDashboard() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<SectionKey>("vue");
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.6 });
  const bgY = useTransform(smooth, [0, 1], ["0%", "28%"]);
  const glow = useTransform(smooth, [0, 1], [1, 0.25]);

  const palette = useMemo(
    () => ({
      bg: "#07060C",
      ink: "#FFFFFF",
      muted: "rgba(255,255,255,.72)",
      stroke: "rgba(255,255,255,.12)",
      brand: "#E60023",
      brand2: "#FF6F00",
      ok: "#4CAF50",
      info: "#00C9FF",
      violet: "#7B1FA2",
    }),
    []
  );

  const kpis = useMemo(
    () => [
      {
        title: "Commandes en file",
        value: "38",
        delta: "+12%",
        hint: "Pics de midi anticipés",
        accent: palette.brand,
        series: [12, 15, 14, 18, 22, 19, 26, 24, 27, 31, 29, 38],
      },
      {
        title: "Temps cuisine médian",
        value: "7m 40s",
        delta: "-9%",
        hint: "Dispatch optimisé",
        accent: palette.brand2,
        series: [10, 9, 10, 9, 8, 8, 9, 8, 7, 8, 8, 7],
      },
      {
        title: "Triporteurs actifs",
        value: "12",
        delta: "+2",
        hint: "Couverture hyper-centre",
        accent: palette.info,
        series: [7, 8, 8, 9, 10, 9, 10, 11, 11, 12, 12, 12],
      },
      {
        title: "Créneaux dynamiques",
        value: "94%",
        delta: "+6%",
        hint: "Charge équilibrée",
        accent: palette.ok,
        series: [78, 80, 82, 83, 84, 85, 86, 88, 90, 91, 92, 94],
      },
    ],
    [palette]
  );

  const tabs: Array<{ key: SectionKey; label: string; sub: string }> = [
    { key: "vue", label: "Vue 360°", sub: "Signal temps réel" },
    { key: "commandes", label: "Commandes", sub: "Flux multicanal" },
    { key: "cuisine", label: "Cuisine", sub: "Dispatch & cadence" },
    { key: "livraisons", label: "Livraisons", sub: "Triporteurs & GPS" },
    { key: "multicanal", label: "Multicanal", sub: "WhatsApp · SMS · Social" },
    { key: "conformite", label: "Conformité", sub: "RGPD & profils" },
  ];

  return (
    <div
      className="min-h-screen text-white selection:bg-white/20"
      style={{
        background: `radial-gradient(1200px 700px at 10% 10%, rgba(230,0,35,.22), transparent 60%),
radial-gradient(1100px 600px at 90% 20%, rgba(255,111,0,.20), transparent 55%),
radial-gradient(900px 560px at 50% 100%, rgba(0,201,255,.18), transparent 52%),
linear-gradient(180deg, ${palette.bg}, #0B0A12 52%, #05050A)`,
      }}
    >
      <PCHeader
        active={active}
        onChange={setActive}
        palette={palette}
        tabs={tabs}
      />

      <div ref={heroRef} className="relative overflow-hidden">
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            y: prefersReducedMotion ? 0 : bgY,
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.68), rgba(0,0,0,.35), rgba(0,0,0,.78)), url(${HERO_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.05) contrast(1.05)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-20 sm:pt-24 pb-10 sm:pb-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium backdrop-blur"
                style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: palette.ok, boxShadow: `0 0 0 3px rgba(76,175,80,.18)` }}
                />
                Signal temps réel · Démo visuelle
              </span>
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur"
                style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
              >
                Pink Corner Urban Food
              </span>
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur"
                style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
              >
                Dispatch · Cuisine · Livraisons regroupées
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <motion.h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.04]"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  Une interface de gestion sur mesure qui transforme chaque commande en{" "}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${palette.brand}, ${palette.brand2}, ${palette.info})`,
                    }}
                  >
                    parcours maîtrisé
                  </span>
                  .
                </motion.h1>

                <motion.p
                  className="mt-4 text-base sm:text-lg leading-relaxed"
                  style={{ color: palette.muted }}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  Pilotage temps réel des commandes multicanales, dispatch cuisine, triporteurs et créneaux
                  dynamiques — avec des micro-interactions qui rendent l’opérationnel agréable, même en rush.
                </motion.p>
              </div>

              <div className="lg:col-span-5">
                <motion.div
                  className="rounded-2xl p-4 sm:p-5 backdrop-blur"
                  style={{ background: "rgba(10,10,16,.55)", border: `1px solid ${palette.stroke}` }}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium" style={{ color: "rgba(255,255,255,.9)" }}>
                      Santé opérationnelle
                    </div>
                    <div className="text-xs" style={{ color: palette.muted }}>
                      Dernière synchro: il y a 9 secondes
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <DonutKpi
                      label="SLA livraisons"
                      value={92}
                      tone={palette.ok}
                      sub="Dans la fenêtre annoncée"
                    />
                    <DonutKpi
                      label="Charge cuisine"
                      value={68}
                      tone={palette.brand2}
                      sub="Capacité actuelle"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      className="group relative inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
                      style={{
                        background: `linear-gradient(90deg, rgba(230,0,35,.96), rgba(255,111,0,.92))`,
                        boxShadow: "0 16px 50px rgba(230,0,35,.18)",
                      }}
                      onClick={() => setActive("commandes")}
                    >
                      Ouvrir la file de commandes
                      <span className="opacity-85 transition group-hover:translate-x-0.5" aria-hidden="true">
                        →
                      </span>
                    </button>
                    <button
                      type="button"
                      className="hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium backdrop-blur transition"
                      style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
                      onClick={() => setActive("livraisons")}
                    >
                      Suivi triporteurs
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-1/2 h-[260px] w-[860px] -translate-x-1/2 rounded-full blur-3xl"
              style={{
                opacity: prefersReducedMotion ? 0.4 : glow,
                background: `radial-gradient(circle at 50% 50%, rgba(0,201,255,.20), transparent 55%),
radial-gradient(circle at 30% 40%, rgba(230,0,35,.20), transparent 55%),
radial-gradient(circle at 70% 50%, rgba(255,111,0,.16), transparent 55%)`,
              }}
            />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-14">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 -mt-8 sm:-mt-10">
          {kpis.map((k) => (
            <GlassCard key={k.title} className="lg:col-span-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-medium" style={{ color: "rgba(255,255,255,.92)" }}>
                    {k.title}
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <div className="text-2xl font-semibold tracking-tight">{k.value}</div>
                    <div
                      className="text-xs font-medium"
                      style={{
                        color: k.delta.startsWith("-") ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.9)",
                        background: "rgba(255,255,255,.08)",
                        border: `1px solid ${palette.stroke}`,
                      }}
                    >
                      <span className="inline-flex rounded-lg px-2 py-1">{k.delta}</span>
                    </div>
                  </div>
                  <div className="mt-1 text-xs" style={{ color: palette.muted }}>
                    {k.hint}
                  </div>
                </div>
                <div className="h-10 w-10 rounded-xl" style={{ background: `${k.accent}22`, border: `1px solid ${k.accent}33` }} />
              </div>
              <div className="mt-4">
                <Sparkline values={k.series} tone={k.accent} />
              </div>
            </GlassCard>
          ))}
        </section>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            {active === "vue" && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard className="md:col-span-2">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                      <div className="text-base sm:text-lg font-semibold tracking-tight">
                        Carte opérationnelle — regroupements & fenêtres de livraison
                      </div>
                      <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                        Démo visuelle: zones chaudes, créneaux, et assignations triporteurs.
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium backdrop-blur" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.brand }} />
                        Rush
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium backdrop-blur" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.info }} />
                        Créneau
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium backdrop-blur" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.ok }} />
                        Assigné
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 relative overflow-hidden rounded-2xl" style={{ border: `1px solid ${palette.stroke}` }}>
                    <div
                      className="absolute inset-0 opacity-85"
                      style={{
                        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.65)), url(${CARGO_IMAGE})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="relative p-4 sm:p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl px-4 py-3 backdrop-blur" style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}>
                          <div className="text-xs" style={{ color: palette.muted }}>
                            Créneau recommandé
                          </div>
                          <div className="mt-1 text-sm font-semibold">
                            12:25 → 12:45
                          </div>
                        </div>
                        <div className="rounded-xl px-4 py-3 backdrop-blur" style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}>
                          <div className="text-xs" style={{ color: palette.muted }}>
                            Charge triporteurs
                          </div>
                          <div className="mt-1 text-sm font-semibold">
                            61% (stable)
                          </div>
                        </div>
                        <div className="rounded-xl px-4 py-3 backdrop-blur" style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}>
                          <div className="text-xs" style={{ color: palette.muted }}>
                            Distance moyenne
                          </div>
                          <div className="mt-1 text-sm font-semibold">
                            1,9 km
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { label: "Zone A", pct: 82, tone: palette.brand },
                          { label: "Zone B", pct: 63, tone: palette.brand2 },
                          { label: "Zone C", pct: 48, tone: palette.info },
                          { label: "Zone D", pct: 29, tone: palette.ok },
                        ].map((z) => (
                          <div key={z.label} className="rounded-xl px-3 py-3 backdrop-blur" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                            <div className="flex items-center justify-between">
                              <div className="text-xs font-medium">{z.label}</div>
                              <div className="text-xs" style={{ color: palette.muted }}>{z.pct}%</div>
                            </div>
                            <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.10)" }}>
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: z.tone }}
                                initial={prefersReducedMotion ? undefined : { width: "0%" }}
                                animate={prefersReducedMotion ? undefined : { width: `${z.pct}%` }}
                                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard>
                  <div className="text-base font-semibold tracking-tight">Flux minute par minute</div>
                  <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                    Activité simulée: commandes, cuisine, départs.
                  </div>
                  <div className="mt-4">
                    <LiveTimeline />
                  </div>
                </GlassCard>

                <GlassCard>
                  <div className="text-base font-semibold tracking-tight">Qualité de service</div>
                  <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                    Indicateurs “wow” lisibles au premier coup d’œil.
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <DonutKpi label="Rétention" value={74} tone={palette.violet} sub="Ré-commande 7j" />
                    <DonutKpi label="Satisfaction" value={89} tone={palette.info} sub="Après livraison" />
                  </div>
                </GlassCard>
              </section>
            )}

            {active === "commandes" && (
              <section className="grid grid-cols-1 gap-6">
                <GlassCard>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-base sm:text-lg font-semibold tracking-tight">
                        File multicanale — unifiée et lisible
                      </div>
                      <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                        WhatsApp, SMS, web app et réseaux sociaux: même rythme, même priorité, même langage.
                      </div>
                    </div>
                    <div className="hidden sm:flex gap-2">
                      {[
                        { label: "WhatsApp", tone: palette.ok },
                        { label: "SMS", tone: palette.info },
                        { label: "Web", tone: palette.brand2 },
                        { label: "Social", tone: palette.violet },
                      ].map((c) => (
                        <span key={c.label} className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                          <span className="h-2 w-2 rounded-full" style={{ background: c.tone }} />
                          {c.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Commande #PC-1842",
                        sub: "2 bowls · 1 boisson · Allergie: arachide",
                        tone: palette.brand,
                        tag: "À confirmer",
                        eta: "Créneau: 12:25",
                      },
                      {
                        title: "Commande #PC-1843",
                        sub: "1 burger · 1 frites · Option: sans oignon",
                        tone: palette.brand2,
                        tag: "Payée",
                        eta: "Créneau: 12:35",
                      },
                      {
                        title: "Commande #PC-1844",
                        sub: "3 menus · Adresse: Rue de la République",
                        tone: palette.info,
                        tag: "Priorité",
                        eta: "Créneau: 12:30",
                      },
                      {
                        title: "Commande #PC-1845",
                        sub: "1 salade · 1 dessert · Message: “merci”",
                        tone: palette.ok,
                        tag: "Regroupable",
                        eta: "Créneau: 12:45",
                      },
                    ].map((o) => (
                      <motion.div
                        key={o.title}
                        className="rounded-2xl p-4 sm:p-5"
                        style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold">{o.title}</div>
                            <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                              {o.sub}
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium" style={{ background: `${o.tone}22`, border: `1px solid ${o.tone}33`, color: "rgba(255,255,255,.92)" }}>
                            {o.tag}
                          </span>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <div className="text-xs" style={{ color: palette.muted }}>
                            {o.eta}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              className="rounded-xl px-3 py-2 text-xs font-medium transition"
                              style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}
                            >
                              Préparer
                            </button>
                            <button
                              type="button"
                              className="rounded-xl px-3 py-2 text-xs font-medium"
                              style={{ background: `${o.tone}`, boxShadow: `0 10px 28px ${o.tone}22` }}
                              onClick={() => setActive("cuisine")}
                            >
                              Dispatcher
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </section>
            )}

            {active === "cuisine" && (
              <section className="grid grid-cols-1 gap-6">
                <GlassCard>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                      <div className="text-base sm:text-lg font-semibold tracking-tight">Dispatch cuisine — cadence & priorités</div>
                      <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                        Une vue “stress-free” en rush: regroupements, temps estimés et points de friction.
                      </div>
                    </div>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium"
                      style={{ background: "rgba(255,255,255,.08)", border: `1px solid ${palette.stroke}` }}
                      onClick={() => setActive("livraisons")}
                    >
                      Passer en mode livraisons →
                    </button>
                  </div>

                  <div className="mt-5 relative overflow-hidden rounded-2xl" style={{ border: `1px solid ${palette.stroke}` }}>
                    <div
                      className="absolute inset-0 opacity-85"
                      style={{
                        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.22), rgba(0,0,0,.72)), url(${KITCHEN_IMAGE})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="relative p-4 sm:p-6">
                      <DispatchBoard />
                    </div>
                  </div>
                </GlassCard>
              </section>
            )}

            {active === "livraisons" && (
              <section className="grid grid-cols-1 gap-6">
                <GlassCard>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                      <div className="text-base sm:text-lg font-semibold tracking-tight">Triporteurs — suivi & assignations</div>
                      <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                        GPS simulé, créneaux dynamiques, et regroupements urbains: le tout lisible d’un regard.
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.ok }} />
                        En course
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.brand2 }} />
                        À charger
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: palette.info }} />
                        Disponible
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 rounded-2xl overflow-hidden" style={{ border: `1px solid ${palette.stroke}` }}>
                      <div className="relative aspect-[16/10] sm:aspect-[16/8]">
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "radial-gradient(900px 420px at 30% 35%, rgba(0,201,255,.22), transparent 55%), radial-gradient(900px 520px at 70% 55%, rgba(230,0,35,.18), transparent 60%), linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",
                          }}
                        />
                        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
                          <defs>
                            <linearGradient id="route" x1="0" x2="1" y1="0" y2="1">
                              <stop offset="0" stopColor={palette.brand} stopOpacity="0.9" />
                              <stop offset="0.5" stopColor={palette.brand2} stopOpacity="0.9" />
                              <stop offset="1" stopColor={palette.info} stopOpacity="0.9" />
                            </linearGradient>
                            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation="6" result="blur" />
                              <feColorMatrix
                                in="blur"
                                type="matrix"
                                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.8 0"
                                result="glow"
                              />
                              <feMerge>
                                <feMergeNode in="glow" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                          </defs>
                          <motion.path
                            d="M70,520 C160,420 210,390 320,350 C460,300 520,250 610,220 C710,190 790,170 920,120"
                            fill="none"
                            stroke="url(#route)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            filter="url(#softGlow)"
                            initial={prefersReducedMotion ? undefined : { pathLength: 0 }}
                            animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
                            transition={{ duration: 1.25, ease: [0.2, 0.8, 0.2, 1] }}
                          />
                          {[
                            { x: 70, y: 520, label: "Cuisine", tone: palette.brand2 },
                            { x: 610, y: 220, label: "Hub", tone: palette.info },
                            { x: 920, y: 120, label: "Client", tone: palette.ok },
                          ].map((p) => (
                            <g key={p.label}>
                              <circle cx={p.x} cy={p.y} r="14" fill={p.tone} opacity="0.95" />
                              <circle cx={p.x} cy={p.y} r="26" fill={p.tone} opacity="0.12" />
                            </g>
                          ))}
                        </svg>
                        <div className="absolute left-3 top-3 rounded-xl px-3 py-2 text-xs font-medium backdrop-blur" style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}>
                          Vue GPS simulée · regroupements urbains
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                      <div className="text-sm font-semibold">Assignations proposées</div>
                      <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                        Basé sur charge, distance et fenêtre.
                      </div>
                      <div className="mt-4 flex flex-col gap-3">
                        {[
                          { id: "TP-07", name: "Triporteur 07", eta: "4m", load: "2/5", tone: palette.ok },
                          { id: "TP-12", name: "Triporteur 12", eta: "6m", load: "3/5", tone: palette.info },
                          { id: "TP-03", name: "Triporteur 03", eta: "8m", load: "4/5", tone: palette.brand2 },
                        ].map((t) => (
                          <motion.button
                            key={t.id}
                            type="button"
                            className="text-left rounded-2xl p-3 transition"
                            style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}` }}
                            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="text-sm font-semibold">{t.name}</div>
                                <div className="mt-1 text-xs" style={{ color: palette.muted }}>
                                  ETA: {t.eta} · Charge: {t.load}
                                </div>
                              </div>
                              <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium" style={{ background: `${t.tone}22`, border: `1px solid ${t.tone}33` }}>
                                Suggéré
                              </span>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </section>
            )}

            {active === "multicanal" && (
              <section className="grid grid-cols-1 gap-6">
                <GlassCard>
                  <div className="text-base sm:text-lg font-semibold tracking-tight">Expérience multicanale — cohérente et fluide</div>
                  <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                    Même ton, même promesse, même suivi — quel que soit le canal d’entrée.
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { title: "WhatsApp", desc: "Conversation naturelle, confirmation instantanée, statut en clair.", tone: palette.ok },
                      { title: "SMS", desc: "Suivi minimaliste, notifications créneaux et arrivée triporteur.", tone: palette.info },
                      { title: "Réseaux sociaux", desc: "CTA rapides, réponses pré-écrites, relance douce après livraison.", tone: palette.violet },
                    ].map((c) => (
                      <motion.div
                        key={c.title}
                        className="rounded-2xl p-4 sm:p-5"
                        style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-sm font-semibold">{c.title}</div>
                          <div className="h-9 w-9 rounded-xl" style={{ background: `${c.tone}22`, border: `1px solid ${c.tone}33` }} />
                        </div>
                        <div className="mt-2 text-sm leading-relaxed" style={{ color: palette.muted }}>
                          {c.desc}
                        </div>
                        <div className="mt-4 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.10)" }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${c.tone}, rgba(255,255,255,.70))` }}
                            initial={prefersReducedMotion ? undefined : { width: "0%" }}
                            animate={prefersReducedMotion ? undefined : { width: "88%" }}
                            transition={{ duration: 0.95, ease: [0.2, 0.8, 0.2, 1] }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </section>
            )}

            {active === "conformite" && (
              <section className="grid grid-cols-1 gap-6">
                <GlassCard>
                  <div className="text-base sm:text-lg font-semibold tracking-tight">RGPD & accès multi-profils</div>
                  <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                    Démo visuelle: permissions lisibles, audit léger, et garde-fous intégrés.
                  </div>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {[
                      { role: "Opérations", lines: ["Vue 360°", "Assignations", "Rapports express"], tone: palette.info },
                      { role: "Cuisine", lines: ["Dispatch", "Cadence", "Allergènes en évidence"], tone: palette.brand2 },
                      { role: "Admin", lines: ["Profils & droits", "Exports", "Journal d’accès"], tone: palette.violet },
                    ].map((r) => (
                      <motion.div
                        key={r.role}
                        className="rounded-2xl p-4 sm:p-5"
                        style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-sm font-semibold">{r.role}</div>
                          <div className="h-9 w-9 rounded-xl" style={{ background: `${r.tone}22`, border: `1px solid ${r.tone}33` }} />
                        </div>
                        <ul className="mt-4 space-y-2">
                          {r.lines.map((l) => (
                            <li key={l} className="flex items-start gap-2 text-sm" style={{ color: palette.muted }}>
                              <span className="mt-1 inline-block h-2 w-2 rounded-full" style={{ background: r.tone }} />
                              <span>{l}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 rounded-xl px-3 py-2 text-xs font-medium" style={{ background: "rgba(0,0,0,.35)", border: `1px solid ${palette.stroke}`, color: "rgba(255,255,255,.84)" }}>
                          Accès contextualisé · Traçabilité légère · Export contrôlé
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <GlassCard>
              <div className="text-base font-semibold tracking-tight">Navigation rapide</div>
              <div className="mt-1 text-sm" style={{ color: palette.muted }}>
                Les sections se réorganisent en douceur selon votre focus.
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2">
                {tabs.map((t) => {
                  const isActive = active === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      className="rounded-2xl px-4 py-3 text-left transition"
                      style={{
                        background: isActive ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.06)",
                        border: `1px solid ${isActive ? "rgba(255,255,255,.22)" : palette.stroke}`,
                      }}
                      onClick={() => setActive(t.key)}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold">{t.label}</div>
                        <span className="text-xs" style={{ color: palette.muted }}>
                          {t.sub}
                        </span>
                      </div>
                      {isActive && (
                        <motion.div
                          className="mt-3 h-1.5 w-full overflow-hidden rounded-full"
                          style={{ background: "rgba(255,255,255,.10)" }}
                          initial={prefersReducedMotion ? undefined : { opacity: 0 }}
                          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
                        >
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              backgroundImage: `linear-gradient(90deg, ${palette.brand}, ${palette.brand2}, ${palette.info})`,
                            }}
                            initial={prefersReducedMotion ? undefined : { width: "20%" }}
                            animate={prefersReducedMotion ? undefined : { width: "72%" }}
                            transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
                          />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard>
              <div className="text-base font-semibold tracking-tight">Résumé express</div>
              <div className="mt-4 space-y-3">
                {[
                  { label: "Commandes regroupables", value: "17", tone: palette.brand },
                  { label: "Alertes allergènes", value: "3", tone: palette.brand2 },
                  { label: "Fenêtres à risque", value: "2", tone: palette.info },
                ].map((i) => (
                  <div key={i.label} className="rounded-2xl px-4 py-3" style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${palette.stroke}` }}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-medium" style={{ color: "rgba(255,255,255,.90)" }}>
                        {i.label}
                      </div>
                      <div className="text-sm font-semibold" style={{ color: "rgba(255,255,255,.95)" }}>
                        {i.value}
                      </div>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.10)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: i.tone }}
                        initial={prefersReducedMotion ? undefined : { width: "0%" }}
                        animate={prefersReducedMotion ? undefined : { width: `${Math.min(92, 30 + parseInt(i.value, 10) * 3)}%` }}
                        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </aside>
        </div>
      </main>

      <PCFooter palette={palette} />
    </div>
  );
}

