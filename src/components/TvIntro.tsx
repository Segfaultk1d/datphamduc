'use client';

import { useEffect, useRef, useState } from 'react';
import { setReady } from '@/lib/fx';

const HOLD = 1300; // ms nhiễu kín màn hình
const FADE = 900; // ms nhiễu tan dần, lộ trang web
const PIXEL = 3; // kích thước một hạt nhiễu (px)

/* Tivi mất tín hiệu: chỉ hiện ở lần đầu mở trang trong mỗi tab. Bấm hoặc nhấn phím để bỏ qua. */
export function TvIntro() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => { setReady(); setDone(true); };
    if (document.documentElement.classList.contains('no-intro')) { finish(); return; }
    try { sessionStorage.setItem('tv', '1'); } catch { /* bộ nhớ bị chặn */ }

    const cv = canvas.current!, cx = cv.getContext('2d')!;
    const w = cv.width = Math.ceil(innerWidth / PIXEL), h = cv.height = Math.ceil(innerHeight / PIXEL);
    const img = cx.createImageData(w, h), px = new Uint32Array(img.data.buffer);
    const start = performance.now();
    let raf = 0, last = 0, revealed = false;

    const frame = (now: number) => {
      const t = now - start;
      if (t >= HOLD + FADE) { finish(); return; }
      raf = requestAnimationFrame(frame);
      if (now - last < 40) return; // khoảng 25 hình/giây như tivi cũ
      last = now;
      const fade = Math.max(0, (t - HOLD) / FADE);
      if (fade > 0 && !revealed) {
        revealed = true;
        box.current!.classList.add('reveal');
        setReady();
      }
      const bandH = h * .17, band = ((t / 1500) % 1.3) * h - bandH;
      for (let y = 0; y < h; y++) {
        const inBand = y > band && y < band + bandH;
        // khi tan, từng dải ngang mất nhiễu lệch nhau cho giống bắt lại sóng
        const strength = 1 - Math.min(1, fade * (1.1 + .5 * Math.sin(y * .09 + t * .02)));
        for (let x = 0, i = y * w; x < w; x++, i++) {
          const n = Math.random();
          if (Math.random() > strength) { px[i] = 0; continue; }
          const v = inBand ? 70 + n * 90 : n * n * 150;
          px[i] = 0xff000000 | (v * .82) << 16 | v << 8 | v * .8; // ABGR, hơi ngả xanh lá
        }
      }
      cx.putImageData(img, 0, 0);
    };
    raf = requestAnimationFrame(frame);
    addEventListener('pointerdown', finish);
    addEventListener('keydown', finish);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointerdown', finish);
      removeEventListener('keydown', finish);
    };
  }, []);

  if (done) return null;
  return (
    <div className="tv" ref={box} aria-hidden="true">
      <canvas ref={canvas} />
      <p>NO SIGNAL</p>
    </div>
  );
}
