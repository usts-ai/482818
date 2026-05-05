import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function PCFooter({
  palette,
}: {
  palette: {
    muted: string;
    stroke: string;
    brand: string;
    brand2: string;
    info: string;
  };
}) {
  const prefersReducedMotion = useReducedMotion();

  const links = [
    { label: "Mentions légales", href: "#" },
    { label: "Confidentialité", href: "#" },
    { label: "Accessibilité", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const socials = [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "LinkedIn", href: "#" },
  ];

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10">
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          border: `1px solid ${palette.stroke}`,
          background:
            "radial-gradient(700px 140px at 20% 10%, rgba(230,0,35,.14), transparent 55%), radial-gradient(700px 180px at 70% 30%, rgba(255,111,0,.12), transparent 55%), radial-gradient(700px 180px at 80% 80%, rgba(0,201,255,.10), transparent 60%), rgba(255,255,255,.06)",
        }}
      >
        <div className="p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="text-sm font-semibold">Pink Corner Urban Food — Ops</div>
              <div className="mt-1 text-sm leading-relaxed" style={{ color: palette.muted }}>
                Démo visuelle d’une application de gestion sur mesure: commandes, cuisine, triporteurs et créneaux
                dynamiques.
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {[palette.brand, palette.brand2, palette.info].map((c, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
                    style={{ background: "rgba(0,0,0,.32)", border: `1px solid ${palette.stroke}` }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: c }} />
                    Interface urbaine
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="space-y-2">
                <div className="text-xs font-semibold" style={{ color: "rgba(255,255,255,.9)" }}>
                  Liens
                </div>
                <ul className="space-y-1.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href} label={l.label} muted={palette.muted} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold" style={{ color: "rgba(255,255,255,.9)" }}>
                  Réseaux
                </div>
                <ul className="space-y-1.5">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <FooterLink href={s.href} label={s.label} muted={palette.muted} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1 space-y-2">
                <div className="text-xs font-semibold" style={{ color: "rgba(255,255,255,.9)" }}>
                  Statut
                </div>
                <div
                  className="rounded-2xl px-4 py-3"
                  style={{ background: "rgba(0,0,0,.32)", border: `1px solid ${palette.stroke}` }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs" style={{ color: palette.muted }}>
                      Signal
                    </div>
                    <motion.div
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: palette.info }}
                      animate={prefersReducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2 text-sm font-semibold">Opérationnel</div>
                  <div className="mt-1 text-xs" style={{ color: palette.muted }}>
                    Synchronisation simulée active
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 h-px" style={{ background: "rgba(255,255,255,.10)" }} />
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="text-xs" style={{ color: palette.muted }}>
              © {new Date().getFullYear()} Pink Corner Urban Food — Démo frontend
            </div>
            <div className="text-xs" style={{ color: palette.muted }}>
              Aucun backend · Données mockées · Expérience responsive
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label, muted }: { href: string; label: string; muted: string }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 text-sm"
      style={{ color: muted }}
      onClick={(e) => e.preventDefault()}
    >
      <motion.span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: "rgba(255,255,255,.35)" }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.6, backgroundColor: "rgba(255,255,255,.85)" }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        aria-hidden="true"
      />
      <span className="transition group-hover:text-white">{label}</span>
    </a>
  );
}

