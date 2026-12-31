'use client';

import { useEffect, useState } from 'react';
import { toggleMotion, toggleSound, useFx } from '@/lib/fx';

function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh' }));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);
  return <span className="clock">{time}</span>;
}

export function Hud() {
  const fps = useFx('fps'), sound = useFx('sound'), motion = useFx('motion');
  return (
    <div className="hud">
      <span><b>{fps ?? '--'}</b> FPS</span>
      <Clock />
      <span className="toggles">
        <button aria-pressed={sound} onClick={toggleSound}>Âm thanh</button>
        <button aria-pressed={motion} onClick={toggleMotion}>Chuyển động</button>
      </span>
    </div>
  );
}
