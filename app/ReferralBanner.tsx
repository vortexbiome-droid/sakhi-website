'use client';

import { useEffect, useState } from 'react';

export default function ReferralBanner() {
  const [refCode, setRefCode] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref && ref.trim()) setRefCode(ref.trim().toUpperCase());
  }, []);

  if (!refCode) return null;

  return (
    <div
      style={{
        backgroundColor: 'rgba(200,68,106,0.15)',
        borderBottom: '1px solid rgba(200,68,106,0.35)',
        padding: '12px 24px',
        textAlign: 'center',
      }}
    >
      <span style={{ color: '#fff', fontSize: 14, fontWeight: 500 }}>
        🌸 You were invited by{' '}
        <span style={{ color: '#C8446A', fontWeight: 800, letterSpacing: 1 }}>
          {refCode}
        </span>{' '}
        — Get Sakhi AI free!
      </span>
    </div>
  );
}
