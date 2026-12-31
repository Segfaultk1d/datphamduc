'use client';

import { useState, type ReactNode } from 'react';
import { blip, useFx } from '@/lib/fx';

export function Portrait({ children }: { children: ReactNode }) {
  const motion = useFx('motion');
  const [glitch, setGlitch] = useState(false);
  return (
    <div
      className={`portrait ${glitch ? 'glitch' : ''}`}
      onPointerEnter={() => { if (motion) setGlitch(true); blip(220, 0.08); }}
      onAnimationEnd={() => setGlitch(false)}
    >
      {children}
    </div>
  );
}
