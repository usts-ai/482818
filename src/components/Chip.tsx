import React from 'react';
import { cn } from '../lib/utils';

type Props = {
  label: string;
  tone?: 'teal' | 'orange' | 'slate' | 'green' | 'violet';
  className?: string;
};

const tones: Record<NonNullable<Props['tone']>, string> = {
  teal: 'bg-[#40E0D0]/12 text-[#40E0D0] ring-[#40E0D0]/25',
  orange: 'bg-[#FF6F00]/12 text-[#FF6F00] ring-[#FF6F00]/25',
  slate: 'bg-white/8 text-white/75 ring-white/15',
  green: 'bg-[#4CAF50]/12 text-[#92FE9D] ring-[#92FE9D]/25',
  violet: 'bg-[#7B1FA2]/14 text-[#D7B6FF] ring-[#D7B6FF]/25',
};

export function Chip({ label, tone = 'slate', className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ring-1',
        tones[tone],
        className
      )}
    >
      {label}
    </span>
  );
}

