import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

type Props = {
  title: string;
  value: string;
  delta: string;
  tone?: 'teal' | 'orange' | 'green' | 'violet';
  hint: string;
  className?: string;
};

const toneClass: Record<NonNullable<Props['tone']>, string> = {
  teal: 'from-[#40E0D0]/20 via-white/5 to-white/0',
  orange: 'from-[#FF6F00]/18 via-white/5 to-white/0',
  green: 'from-[#92FE9D]/14 via-white/5 to-white/0',
  violet: 'from-[#7B1FA2]/18 via-white/5 to-white/0',
};

export function StatCard({ title, value, delta, tone = 'teal', hint, className }: Props) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={cn(
        'relative overflow-hidden rounded-2xl bg-white/6 ring-1 ring-white/10 backdrop-blur-xl',
        className
      )}
    >
      <div className={cn('absolute inset-0 bg-gradient-to-br opacity-90', toneClass[tone])} />
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold tracking-wide text-white/70">{title}</div>
            <div className="mt-2 text-2xl font-extrabold tracking-tight text-white">{value}</div>
          </div>
          <div className="rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/10">
            {delta}
          </div>
        </div>
        <div className="mt-3 text-xs leading-relaxed text-white/60">{hint}</div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-white/10 blur-2xl"
      />
    </motion.div>
  );
}

