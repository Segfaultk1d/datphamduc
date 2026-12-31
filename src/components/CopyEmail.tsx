'use client';

import { useEffect, useState, type ReactNode } from 'react';

export function CopyEmail({ email, children }: { email: string; children: ReactNode }) {
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(''), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Đã chép email.');
    } catch {
      setStatus('Trình duyệt không cho chép, bạn hãy chọn email ở trên.');
    }
  };

  return (
    <>
      <div className="cta">
        <button className="btn solid" onClick={copy}>Chép email</button>
        {children}
      </div>
      <p className="status" role="status">{status}</p>
    </>
  );
}
