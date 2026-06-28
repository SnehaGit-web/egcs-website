import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHeroCanvas } from '../hooks/useCanvas';

const slides = [
  {
    eyebrow: 'Our Mission',
    h1a: 'Be a Part of',
    h1b: 'Something',
    em: 'Different',
    body: 'Our mission is to level the playing field for businesses by providing international grade consulting at a fraction of the cost.',
    cta1: { label: 'About Us', to: '/about' },
    cta2: { label: 'Our Services', to: '/services' },
    stat1: { n: '10+', l: 'Years Experience' },
    stat2: { n: '25+', l: 'Countries' },
    tag: 'Global Strategy',
  },
  {
    eyebrow: 'Expert Team',
    h1a: 'Experts Here',
    h1b: 'to Help You',
    em: 'Succeed',
    body: 'We help you achieve your business goals with a custom tailored strategy designed to make your brand reach a wider global audience.',
    cta1: { label: 'About Us', to: '/about' },
    cta2: { label: 'Our Approach', to: '/services' },
    stat1: { n: '150+', l: 'Global Clients' },
    stat2: { n: '8', l: 'Services' },
    tag: 'Client Success',
  },
  {
    eyebrow: "Let's Begin",
    h1a: 'The Start of',
    h1b: 'Something',
    em: 'New',
    body: 'We provide a range of services to support your business success — from AgTech consulting and global market navigation to trade, investment, and HR solutions.',
    cta1: { label: 'Explore Services', to: '/services' },
    cta2: { label: 'Get in Touch', to: '/contact' },
    stat1: { n: '100%', l: 'Dedicated' },
    stat2: { n: '24h', l: 'Response Time' },
    tag: 'Toronto · Canada',
  },
];

// Floating card component for right side
const FloatingCard = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style: React.CSSProperties;
}) => (
  <div
    className="absolute rounded-2xl px-5 py-4 backdrop-blur-sm"
    style={{
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(201,168,76,0.2)',
      ...style,
    }}
  >
    {children}
  </div>
);

export const HeroSlider = () => {
  const [cur, setCur] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useHeroCanvas(canvasRef);

  useEffect(() => {
    let elapsed = 0;
    const dur = 5000;
    let last = performance.now();
    let raf: number;
    function tick(now: number) {
      elapsed += now - last;
      last = now;
      setProgress(Math.min((elapsed / dur) * 100, 100));
      if (elapsed >= dur) {
        setCur(c => (c + 1) % slides.length);
        elapsed = 0;
        setProgress(0);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur]);

  const goTo = (n: number) => { setCur(n); setProgress(0); };
  const s = slides[cur];

  return (
    <section
      className="relative overflow-hidden flex items-center"
      style={{ height: 'min(88vh, 740px)', minHeight: 560 }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Large slide number bg */}
      <div
        className="absolute right-[5%] top-1/2 -translate-y-1/2 font-cormorant font-black select-none pointer-events-none"
        style={{ fontSize: 'clamp(160px, 22vw, 280px)', color: 'rgba(201,168,76,0.03)', lineHeight: 1 }}
      >
        0{cur + 1}
      </div>

      {/* Left — Slide content */}
      <div className="relative z-10 w-1/2 px-[8%] slide-active" key={cur}>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-gold inline-block" />
          <span
            className="text-[12px] tracking-[0.25em] text-gold uppercase font-medium"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {s.eyebrow}
          </span>
        </div>

        <h1
          className="font-cormorant font-bold text-cream mb-5"
          style={{ fontSize: 'clamp(42px, 5.5vw, 76px)', lineHeight: 1.05 }}
        >
          {s.h1a}<br />
          {s.h1b}{' '}
          <em className="text-gold" style={{ fontStyle: 'italic' }}>{s.em}</em>
        </h1>

        <p
          className="text-muted font-light leading-relaxed mb-8"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, maxWidth: 440 }}
        >
          {s.body}
        </p>

        {/* Equal size buttons */}
        <div className="flex gap-4">
          <Link to={s.cta1.to}>
            <button
              className="btn-gold"
              style={{ minWidth: 140, textAlign: 'center' }}
            >
              {s.cta1.label}
            </button>
          </Link>
          <Link to={s.cta2.to}>
            <button
              className="btn-ghost"
              style={{ minWidth: 140, textAlign: 'center' }}
            >
              {s.cta2.label}
            </button>
          </Link>
        </div>
      </div>

      {/* Right — Animated visual */}
      <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none">

        {/* Rotating ring */}
        <div
          className="absolute"
          style={{
            width: 380,
            height: 380,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid rgba(201,168,76,0.12)',
            borderRadius: '50%',
            animation: 'spin 18s linear infinite',
          }}
        />
        <div
          className="absolute"
          style={{
            width: 280,
            height: 280,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1px dashed rgba(201,168,76,0.1)',
            borderRadius: '50%',
            animation: 'spin 12s linear infinite reverse',
          }}
        />

        {/* Center gold dot */}
        <div
          className="absolute"
          style={{
            width: 8,
            height: 8,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#c9a84c',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(201,168,76,0.4)',
          }}
        />

        {/* Stat card 1 — top left */}
        <FloatingCard
          style={{
            top: '22%',
            left: '8%',
            animation: 'float 6s ease-in-out infinite',
          }}
        >
          <div
            className="font-cormorant font-bold text-gold"
            style={{ fontSize: 32, lineHeight: 1 }}
          >
            {s.stat1.n}
          </div>
          <div
            className="text-muted mt-1 uppercase tracking-widest"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 10 }}
          >
            {s.stat1.l}
          </div>
        </FloatingCard>

        {/* Stat card 2 — bottom right */}
        <FloatingCard
          style={{
            bottom: '22%',
            right: '12%',
            animation: 'float 6s ease-in-out infinite 1.5s',
          }}
        >
          <div
            className="font-cormorant font-bold text-gold"
            style={{ fontSize: 32, lineHeight: 1 }}
          >
            {s.stat2.n}
          </div>
          <div
            className="text-muted mt-1 uppercase tracking-widest"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 10 }}
          >
            {s.stat2.l}
          </div>
        </FloatingCard>

        {/* Tag badge — top right */}
        <FloatingCard
          style={{
            top: '15%',
            right: '10%',
            animation: 'float 7s ease-in-out infinite 0.8s',
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full bg-gold"
              style={{ boxShadow: '0 0 6px rgba(201,168,76,0.6)' }}
            />
            <span
              className="text-gold uppercase tracking-widest"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 11 }}
            >
              {s.tag}
            </span>
          </div>
        </FloatingCard>

        {/* Service lines — bottom left */}
        <FloatingCard
          style={{
            bottom: '18%',
            left: '6%',
            animation: 'float 8s ease-in-out infinite 2s',
          }}
        >
          <div className="space-y-2">
            {['Global Strategy', 'Market Navigation', 'HR Solutions'].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div
                  className="w-1 h-1 rounded-full opacity-60"
                  style={{ background: '#c9a84c' }}
                />
                <span
                  className="text-muted"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: 11 }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </FloatingCard>

      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-[10%] z-10 flex items-center gap-5">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="h-[3px] rounded-full transition-all duration-300 border-none cursor-pointer"
              style={{
                width: i === cur ? 44 : 28,
                background: i === cur ? 'var(--gold)' : 'rgba(255,255,255,0.18)',
              }}
            />
          ))}
        </div>
        <div className="flex gap-2">
          {['←', '→'].map((arrow, i) => (
            <button
              key={arrow}
              onClick={() => goTo(i === 0 ? (cur - 1 + slides.length) % slides.length : (cur + 1) % slides.length)}
              className="w-10 h-10 flex items-center justify-center text-sm text-cream border border-[rgba(201,168,76,0.2)] rounded-lg bg-white/5 hover:border-gold hover:text-gold transition-all cursor-pointer"
            >
              {arrow}
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gold"
        style={{ width: `${progress}%` }}
      />
    </section>
  );
};