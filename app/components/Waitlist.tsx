'use client';

import { useState } from 'react';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ocurrió un error');
      setStatus('success');
      setMessage(data.message);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Ocurrió un error');
    }
  };

  return (
    <form className={`waitlist ${status === 'success' ? 'is-done' : ''}`} onSubmit={handleSubmit}>
      <div className="waitlist__field">
        <label htmlFor="nf-email" className="sr-only">Correo electrónico</label>
        <input
          id="nf-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@correo.com"
          autoComplete="email"
        />
        <button type="submit" disabled={status === 'loading'}>
          <span>{status === 'loading' ? 'Decodificando…' : 'Unirme a la lista'}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <p className={`waitlist__msg ${status}`} role="status">
        {status === 'success' || status === 'error' ? message : 'Acceso anticipado · sin spam · solo magia.'}
      </p>
    </form>
  );
}
