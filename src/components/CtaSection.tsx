import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useParticleCanvas } from '../hooks/useCanvas';

interface Props {
  tag?: string;
  title: string;
  body: string;
  btnLabel: string;
  btnTo: string;
}

export const CtaSection = ({
  tag = "Let's Begin",
  title,
  body,
  btnLabel,
  btnTo,
}: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useParticleCanvas(ref);

  return (
    <section className="relative overflow-hidden text-center py-20 px-10 bg-dark2">
      <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="relative z-10">
        <div className="section-tag text-center">{tag}</div>
        <h2
          className="font-syne font-black text-cream mb-4"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <p className="text-muted mb-8 font-light max-w-md mx-auto" style={{ fontSize: 15 }}>
          {body}
        </p>
        <Link to={btnTo}>
          <button className="btn-gold px-10 py-3.5 text-[14px]">{btnLabel}</button>
        </Link>
      </div>
    </section>
  );
};