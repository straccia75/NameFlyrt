'use client';

import { useEffect, useRef, useState } from 'react';
import { readName, type FullReading } from '../lib/names';

const GLYPHS = 'אבגדהוזחטיכלמנסעפצקרשתΑΒΓΔΘΛΞΠΣΦΨΩ✦';

/** Texto que "se descifra": caracteres aleatorios que se asientan uno a uno. */
function Scramble({ text, delay = 0 }: { text: string; delay?: number }) {
  const [out, setOut] = useState('');
  const frame = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setOut(text); return; }
    let start = 0;
    const total = 28 + text.length * 1.4;
    const run = (t: number) => {
      if (!start) start = t;
      const elapsed = (t - start) / 16 - delay;
      if (elapsed < 0) { setOut(''); frame.current = requestAnimationFrame(run); return; }
      const settled = Math.floor((elapsed / total) * text.length);
      let s = '';
      for (let i = 0; i < text.length; i++) {
        if (i < settled || text[i] === ' ') s += text[i];
        else if (i < settled + 8) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (settled < text.length) frame.current = requestAnimationFrame(run);
      else setOut(text);
    };
    frame.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame.current);
  }, [text, delay]);

  return <span aria-label={text}>{out || ' '}</span>;
}

export default function NameDecoder() {
  const [value, setValue] = useState('');
  const [reading, setReading] = useState<FullReading | null>(null);
  const [run, setRun] = useState(0);

  const decode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    setReading(readName(value));
    setRun((r) => r + 1);
  };

  const tryName = (n: string) => {
    setValue(n);
    setReading(readName(n));
    setRun((r) => r + 1);
  };

  return (
    <div className="oracle">
      <div className="oracle__ring" aria-hidden="true" />
      <form className="oracle__form" onSubmit={decode}>
        <label htmlFor="nf-name" className="sr-only">Escribe un nombre</label>
        <input
          id="nf-name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Escribe su nombre…"
          autoComplete="off"
          maxLength={48}
        />
        <button type="submit">Decodificar</button>
      </form>
      <div className="oracle__chips">
        {['Sofía', 'María José', 'Juan Pablo', 'Valentina'].map((n) => (
          <button key={n} type="button" onClick={() => tryName(n)}>{n}</button>
        ))}
      </div>

      <div className={`oracle__result ${reading ? 'is-open' : ''}`} aria-live="polite">
        {reading ? (
          <div key={run} className="reading">
            <div className="reading__script">{reading.script}</div>
            <h3 className="reading__name"><Scramble text={reading.name} /></h3>
            <dl>
              <div><dt>Origen</dt><dd><Scramble text={reading.origin} delay={6} /></dd></div>
              <div><dt>Significado</dt><dd><Scramble text={reading.meaning} delay={12} /></dd></div>
              <div><dt>Arquetipo</dt><dd className="gold"><Scramble text={reading.archetype} delay={20} /></dd></div>
            </dl>
            <p className="reading__key">
              <span>Su llave</span>
              {reading.key}
            </p>
            {reading.parts.length > 1 && (
              <ul className="reading__parts">
                {reading.parts.map((p) => (
                  <li key={p.name}>
                    <b>{p.name}</b>
                    <span>{p.origin} · {p.meaning}</span>
                  </li>
                ))}
              </ul>
            )}
            {!reading.known && (
              <p className="reading__note">
                {reading.parts.length > 0
                  ? `${reading.missing.join(', ')} aún no ${reading.missing.length > 1 ? 'están' : 'está'} en el archivo; la lectura usa el resto del nombre.`
                  : 'Vista previa · el archivo completo de raíces llega con el lanzamiento.'}
              </p>
            )}
          </div>
        ) : (
          <div className="reading reading--empty">
            <span className="reading__glyph">ש</span>
            <p>Cada nombre es una llave antigua.<br />Escribe uno y mira qué abre.</p>
          </div>
        )}
      </div>
    </div>
  );
}
