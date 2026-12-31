'use client';

import { useEffect, useState } from 'react';
import { useContent } from '@/lib/lang';

export function CopyEmail({ email }: { email: string }) {
  const { ui } = useContent();
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(''), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(ui.copied);
    } catch {
      setStatus(ui.copyFailed);
    }
  };

  return (
    <>
      <div className="cta">
        <button className="btn solid" onClick={copy}>{ui.copyEmail}</button>
      </div>
      <p className="status" role="status">{status}</p>
    </>
  );
}
