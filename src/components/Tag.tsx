'use client';

import { useContent } from '@/lib/lang';

export function Tag({ on }: { on?: boolean }) {
  const { ui } = useContent();
  return on ? <span className="tag">{ui.sample}</span> : null;
}
