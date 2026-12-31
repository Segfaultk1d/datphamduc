'use client';

import { useEffect, useState } from 'react';
import { useContent } from '@/lib/lang';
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
  const { ui } = useContent();
  const fps = useFx('fps'), sound = useFx('sound'), motion = useFx('motion');
  return (
    <div className="hud">
      <span><b>{fps ?? '--'}</b> FPS</span>
      <Clock />
      <span className="toggles">
        <button aria-pressed={sound} onClick={toggleSound}>{ui.sound}</button>
        <button aria-pressed={motion} onClick={toggleMotion}>{ui.motion}</button>
      </span>
    </div>
  );
}
