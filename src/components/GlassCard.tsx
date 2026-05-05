import React from "react";

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={[
        "rounded-2xl p-4 sm:p-5 backdrop-blur",
        "shadow-[0_18px_60px_rgba(0,0,0,.35)]",
        className ?? "",
      ].join(" ")}
      style={{
        background: "rgba(255,255,255,.06)",
        border: "1px solid rgba(255,255,255,.12)",
      }}
    >
      {children}
    </div>
  );
}

