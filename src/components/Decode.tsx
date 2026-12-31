'use client';

import { useEffect, useRef, useState } from 'react';
import { blip, useFx } from '@/lib/fx';

const POOL = 'ABCDEFGHKLMNPRSTUXYZ0123456789#%&<>/';

/* Chữ chạy ký tự ngẫu nhiên rồi glitch, một lần khi cuộn tới và mỗi khi đổi chữ. */
export function Decode({ text, className = '', glitch = false }: { text: string; className?: string; glitch?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motion = useFx('motion');
  const ready = useFx('ready');
  const done = useRef(''); // chữ đã chạy xong hiệu ứng; đổi ngôn ngữ thì chạy lại
  const [shown, setShown] = useState(text);
  const [ending, setEnding] = useState(false);

  useEffect(() => {
    setShown(text);
    if (!motion || !ready || done.current === text) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    let end: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let n = 0;
      iv = setInterval(() => {
        n += 0.5;
        if (n < text.length) {
          setShown([...text].map((c, i) => (i < n || c === ' ' ? c : POOL[Math.floor(Math.random() * POOL.length)])).join(''));
          return;
        }
        clearInterval(iv);
        done.current = text;
        setShown(text);
        setEnding(true);
        blip(1320);
        end = setTimeout(() => setEnding(false), 650);
      }, 40);
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearInterval(iv);
      clearTimeout(end);
      setShown(text);
      setEnding(false);
    };
  }, [motion, ready, text]);

  return <span ref={ref} className={`${className} ${glitch || ending ? 'glitch-t' : ''}`.trim()}>{shown}</span>;
}
