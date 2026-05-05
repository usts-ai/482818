import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'ghost';
};

export function GlowButton({ children, onClick, className, variant = 'primary' }: Props) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-[#40E0D0] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40';

  const styles =
    variant === 'primary'
      ? 'text-black bg-white hover:bg-white/95'
      : 'text-white/90 bg-white/0 hover:bg-white/10 ring-1 ring-white/15';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, styles, 'group', className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0 blur-xl transition-opacity duration-300',
          variant === 'primary' ? 'bg-[#40E0D0]/40' : 'bg-[#FF6F00]/30',
          'group-hover:opacity-100'
        )}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px -z-10 rounded-full bg-gradient-to-r from-[#40E0D0]/25 via-white/10 to-[#FF6F00]/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.button>
  );
}

