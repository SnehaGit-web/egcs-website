import { ServiceCard } from '../components/ServiceCard';
import { CtaSection } from '../components/CtaSection';
import { Footer } from '../components/Footer';
import { services } from '../data/services';
import { useReveal } from '../hooks/useReveal';

export const Services = () => {
  useReveal();

  return (
    <div className="page-transition">

      {/* Hero — centered */}
      <div
        className="text-center px-14 py-24 border-b border-[rgba(201,168,76,0.15)]"
        style={{ background: '#111827' }}
      >
        <div className="section-tag text-center reveal">What We Do</div>
        <h1
          className="font-cormorant font-bold text-cream leading-tight mb-6 reveal reveal-delay-1"
          style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
        >
          Our Services
        </h1>

        {/* Gold decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8 reveal reveal-delay-2">
          <div className="w-16 h-px opacity-40" style={{ background: '#c9a84c' }} />
          <div className="w-2 h-2 rounded-full opacity-60" style={{ background: '#c9a84c' }} />
          <div className="w-16 h-px opacity-40" style={{ background: '#c9a84c' }} />
        </div>

        <p
          className="text-muted font-light mx-auto leading-relaxed reveal reveal-delay-3"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 17, maxWidth: 560 }}
        >
          A diverse range of consultancy services designed to address the unique
          needs of businesses operating in a global context.
        </p>

        
      </div>

      {/* Services grid */}
      <div
        className="grid grid-cols-4 border-b border-[rgba(201,168,76,0.15)]"
        style={{ background: 'rgba(201,168,76,0.02)' }}
      >
        {services.map((s, i) => (
          <div
            key={s.slug}
            className="border-r border-[rgba(201,168,76,0.15)] last:border-r-0"
            style={{
              borderBottom: i < 4 ? '1px solid rgba(201,168,76,0.15)' : 'none',
            }}
          >
            <ServiceCard service={s} />
          </div>
        ))}
      </div>

      <CtaSection
        tag="Let's Talk"
        title="Need a Custom<br/><em>Solution?</em>"
        body="Every business is unique. Let us design a strategy tailored specifically to your goals."
        btnLabel="Contact Us"
        btnTo="/contact"
      />
      <Footer />
    </div>
  );
};