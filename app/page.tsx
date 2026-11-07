'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import Starfield from './components/Starfield';
import NameDecoder from './components/NameDecoder';
import Waitlist from './components/Waitlist';
import { useParallax } from './lib/useParallax';
import { MARQUEE_A, MARQUEE_B } from './lib/names';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

// Glifos flotantes del hero: [carácter, left %, top %, tamaño rem, velocidad scroll, profundidad ratón, opacidad]
const GLYPHS: [string, number, number, number, number, number, number][] = [
  ['א', 8, 18, 7, -0.35, 38, 0.16],
  ['Ω', 86, 14, 5, -0.5, 52, 0.14],
  ['ל', 14, 72, 9, -0.2, 26, 0.12],
  ['Ψ', 80, 70, 6, -0.6, 60, 0.15],
  ['ה', 92, 42, 4, -0.8, 70, 0.2],
  ['Σ', 4, 46, 4, -0.7, 64, 0.18],
  ['ב', 70, 6, 3.5, -0.9, 80, 0.22],
  ['Φ', 28, 8, 3, -1.0, 90, 0.2],
  ['ת', 62, 86, 5, -0.4, 44, 0.12],
  ['Λ', 36, 88, 3.5, -0.85, 76, 0.18],
];

const MANIFESTO =
  'Antes de su sonrisa, antes de su voz, antes de su mirada… existió su nombre. Elegido con intención. Cargado de siglos. Quien entiende el nombre, entiende el alma que lo lleva.';

const STEPS = [
  {
    n: 'I',
    title: 'Escribe su nombre',
    text: 'Solo eso. Un nombre es la primera palabra que alguien escuchó sobre sí mismo, y la que más veces ha oído.',
    icon: (
      <path d="M6 4h9a3 3 0 0 1 3 3v13H9a3 3 0 0 1-3-3V4Zm0 0a2 2 0 0 0-2 2v1h2M10 9h5M10 13h5" />
    ),
  },
  {
    n: 'II',
    title: 'Desciframos su raíz',
    text: 'Hebreo, griego, latín, germánico. Rastreamos su etimología y la cruzamos con arquetipos de la psicología antigua.',
    icon: (
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    ),
  },
  {
    n: 'III',
    title: 'Recibe la llave',
    text: 'Cómo piensa, qué la enciende, qué la aleja. Una guía íntima para conectar de verdad, no para fingir.',
    icon: (
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    ),
  },
];

function Marquee({ items, reverse, hebrew }: { items: string[]; reverse?: boolean; hebrew?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''} ${hebrew ? 'marquee--script' : ''}`}>
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  useParallax();
  const words = MANIFESTO.split(' ');

  return (
    <main className="nf">
      <div className="grain" aria-hidden="true" />

      {/* NAV */}
      <header className="nav">
        <a href="#top" className="nav__brand" aria-label="NameFlyrt, inicio">
          <span className="nav__mark">ש</span>
          Name<em>Flyrt</em>
        </a>
        <a href="#lista" className="nav__cta">Acceso anticipado</a>
      </header>

      {/* HERO */}
      <section id="top" className="hero">
        <div className="hero__aurora" aria-hidden="true">
          <span className="blob blob--a" data-speed="-0.15" />
          <span className="blob blob--b" data-speed="-0.3" />
          <span className="blob blob--c" data-speed="-0.08" />
        </div>
        <Starfield />
        <div className="hero__spotlight" aria-hidden="true" />

        <div className="hero__glyphs" aria-hidden="true">
          {GLYPHS.map(([g, l, t, s, sp, d, o], i) => (
            <span
              key={i}
              className="glyph"
              data-speed={sp}
              style={{ left: `${l}%`, top: `${t}%`, fontSize: `${s}rem`, '--d': d, '--o': o, '--i': i } as Vars}
            >
              {g}
            </span>
          ))}
        </div>

        <div className="hero__stage">
          <div className="hero__logo-wrap">
            <div className="hero__halo" aria-hidden="true" />
            <div className="hero__tilt">
              <Image
                src="/logo.jpg"
                alt="NameFlyrt"
                width={2048}
                height={2048}
                sizes="(max-width: 640px) 86vw, 560px"
                className="hero__logo"
                preload
              />
            </div>
          </div>

          <div className="hero__copy">
            <p className="eyebrow"><span />Inteligencia romántica ancestral<span /></p>
            <h1 className="hero__title">
              <span className="line"><span>Decodifica su nombre.</span></span>
              <span className="line"><em>Conquista su alma.</em></span>
            </h1>
            <div className="hero__actions">
              <a href="#lista" className="btn btn--primary">Unirme a la lista</a>
              <a href="#oraculo" className="btn btn--ghost">Probar el oráculo</a>
            </div>
          </div>
        </div>

        <a href="#manifiesto" className="scroll-cue" aria-label="Seguir bajando">
          <span />
        </a>
      </section>

      {/* MARQUEES */}
      <section className="ribbons" aria-label="Nombres y significados">
        <div className="ribbons__tilt">
          <Marquee items={MARQUEE_A} />
          <Marquee items={MARQUEE_B} reverse hebrew />
        </div>
      </section>

      {/* MANIFIESTO — sección pegajosa con progreso de scroll */}
      <section id="manifiesto" className="manifesto" data-progress>
        <div className="manifesto__sticky">
          <div className="manifesto__shin" aria-hidden="true">ש</div>
          <div className="manifesto__rings" aria-hidden="true">
            <span /><span /><span />
          </div>
          <p className="manifesto__text">
            {words.map((w, i) => (
              <span key={i} style={{ '--i': i, '--n': words.length } as Vars}>
                {w}{' '}
              </span>
            ))}
          </p>
          <p className="manifesto__caption">
            <b>ש</b> · Shin — la letra del fuego, del nombre y de lo que arde.
          </p>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="steps">
        <div className="section-head" data-reveal>
          <p className="eyebrow"><span />El ritual<span /></p>
          <h2>Tres pasos entre un <em>nombre</em> y un <em>alma</em>.</h2>
        </div>
        <div className="steps__grid">
          {STEPS.map((s, i) => (
            <div key={s.n} className="step-slot">
              <article
                className="step"
                data-speed={[0.04, -0.06, 0.1][i]}
                data-reveal
                style={{ '--delay': `${i * 120}ms` } as Vars}
              >
                <span className="step__num">{s.n}</span>
                <svg viewBox="0 0 24 24" className="step__icon" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </g>
                </svg>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ORÁCULO */}
      <section id="oraculo" className="oracle-section">
        <div className="oracle-section__bg" aria-hidden="true">
          <span className="orb orb--1" data-speed="-0.25" />
          <span className="orb orb--2" data-speed="0.2" />
        </div>
        <div className="oracle-section__copy" data-reveal>
          <p className="eyebrow eyebrow--left"><span />El oráculo<span /></p>
          <h2>Pruébalo con <em>su</em> nombre.</h2>
          <p>
            Una pequeña muestra de lo que viene. En la app, cada lectura cruza etimología, raíces sagradas y arquetipos para
            decirte cómo piensa, qué la enciende y por dónde empieza su confianza.
          </p>
          <ul className="ticks">
            <li>Etimología real, no horóscopos genéricos</li>
            <li>Hebreo, griego, latín, árabe, germánico y más</li>
            <li>Lecturas privadas, sin perfiles públicos</li>
          </ul>
        </div>
        <div data-reveal style={{ '--delay': '150ms' } as Vars}>
          <NameDecoder />
        </div>
      </section>

      {/* WAITLIST */}
      <section id="lista" className="final">
        <div className="final__glow" aria-hidden="true" data-speed="-0.2" />
        <div className="final__card" data-reveal>
          <div className="final__emblem" aria-hidden="true">
            <Image src="/logo.jpg" alt="" width={2048} height={2048} sizes="140px" />
          </div>
          <p className="eyebrow"><span />Únete a la resistencia romántica<span /></p>
          <h2>Sé de los primeros en <em>leer almas</em>.</h2>
          <p className="final__sub">
            La primera plataforma de inteligencia romántica basada en psicología antigua y etimología. Acceso anticipado
            para la lista de espera.
          </p>
          <Waitlist />
        </div>
      </section>

      <footer className="footer">
        <span className="nav__brand">
          <span className="nav__mark">ש</span>Name<em>Flyrt</em>
        </span>
        <p>Hecho con amor y etimología · © 2026</p>
      </footer>
    </main>
  );
}
