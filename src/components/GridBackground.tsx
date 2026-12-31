'use client';

import { useEffect, useRef } from 'react';
import { blip, loadMotion, setFps, useFx } from '@/lib/fx';
import { createGrid } from '@/lib/grid';

export function GridBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const grid = useRef<ReturnType<typeof createGrid> | null>(null);
  const motion = useFx('motion');

  useEffect(() => {
    const g = createGrid(canvas.current!, setFps);
    grid.current = g;
    loadMotion();

    const fire = (e: PointerEvent) => {
      if ((e.target as Element).closest('a,button,input,textarea')) return;
      g.burst(e.clientX, e.clientY);
      blip(160, 0.18);
    };
    // chuột nổ ngay khi nhấn; cảm ứng chờ nhấc tay để vuốt cuộn trang không tạo sóng
    let touch: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'touch') touch = { x: e.clientX, y: e.clientY };
      else fire(e);
    };
    const up = (e: PointerEvent) => {
      if (touch && Math.hypot(e.clientX - touch.x, e.clientY - touch.y) < 10) fire(e);
      touch = null;
    };
    const cancel = () => { touch = null; };
    const over = (e: PointerEvent) => {
      const el = (e.target as Element).closest('a,button,.skills li');
      if (el && !el.contains(e.relatedTarget as Node | null)) blip(520 + Math.random() * 300, 0.03);
    };
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', cancel);
    document.addEventListener('pointerover', over);
    return () => {
      removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', cancel);
      document.removeEventListener('pointerover', over);
      g.destroy();
    };
  }, []);

  useEffect(() => {
    const apply = () => {
      if (motion && !document.hidden) grid.current?.start();
      else grid.current?.stop();
    };
    document.documentElement.classList.toggle('still', !motion);
    apply();
    document.addEventListener('visibilitychange', apply);
    return () => document.removeEventListener('visibilitychange', apply);
  }, [motion]);

  return <canvas id="grid" ref={canvas} aria-hidden="true" />;
}
