import { useEffect, useState } from 'react';
export default function useCheckoutAvailability() {
  const [status, setStatus] = useState('checking');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setStatus('checking');
    const timer = setTimeout(() => controller.abort(), 8000);
    fetch('/api/create-checkout', { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Status unavailable');
        const body = await response.json();
        if (typeof body.available !== 'boolean') throw new Error('Invalid status');
        if (active) setStatus(body.available ? 'available' : 'unavailable');
      }).catch(() => { if (active) setStatus('unknown'); }).finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [attempt]);
  return { status, retry: () => { setStatus('checking'); setAttempt(n => n + 1); }, markUnavailable: () => setStatus('unavailable') };
}
