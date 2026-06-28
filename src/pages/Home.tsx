import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { HeroSlider } from '../components/HeroSlider';
import { ServiceCard } from '../components/ServiceCard';
import { CtaSection } from '../components/CtaSection';
import { Footer } from '../components/Footer';
import { useGlobeCanvas } from '../hooks/useCanvas';
import { useReveal } from '../hooks/useReveal';
import { useCounter } from '../hooks/useCounter';
import { services } from '../data/services';
import { SEO } from '../components/SEO';

<SEO
  title="About Us"
  description="Learn about Envision Global Consultancy Services Inc. — architects of global success based in Toronto, Canada."
/>
const marqueeItems = [
  'Global Strategy', 'AgTech Solutions', 'Market Navigation',
  'Technology Transfer', 'Trade & Investment', 'Global Resettlement',
  'HR Services', 'Marketing Excellence', 'Toronto · Canada',
];

const StatCard = ({ target, label, index }: { target: number; label: string; index: number }) => {
  const { count, ref } = useCounter(target);
  return (
    <div ref={ref}
      className={`py-8 px-10 text-center reveal reveal-delay-${index + 1} ${index < 2 ? 'border-r border-[rgba(201,168,76,0.15)]' : ''}`}>
      <div className="font-cormorant font-bold text-gold leading-none" style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}>
        {count}+
      </div>
      <div className="mt-2 tracking-widest text-muted uppercase"
           style={{ fontFamily: 'Inter, sans-serif', fontSize: 11 }}>{label}</div>
    </div>
  );
};

export const Home = () => {
  const globeRef = useRef<HTMLCanvasElement>(null);
  useGlobeCanvas(globeRef);
  useReveal();

  return (
    <div className="page-transition">
      <HeroSlider />

      {/* Stats */}
      <div className="grid grid-cols-3 border-t border-b border-[rgba(201,168,76,0.15)]">
        <StatCard target={10} label="Years of Experience" index={0} />
        <StatCard target={150} label="Global Clients Served" index={1} />
        <StatCard target={25} label="Countries Reached" index={2} />
      </div>

      {/* Marquee */}
      <div className="overflow-hidden border-b border-[rgba(201,168,76,0.15)] py-4"
           style={{ background: 'rgba(201,168,76,0.03)' }}>
        <div className="marquee-track flex gap-12 w-max">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-[11px] tracking-[0.2em] text-gold uppercase font-medium whitespace-nowrap"
                  style={{ fontFamily: 'Inter, sans-serif' }}>
              {item} <span className="opacity-25 mx-3">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* About split */}
      <div className="grid grid-cols-2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="px-14 py-16 border-r border-[rgba(201,168,76,0.15)]">
          <div className="section-tag reveal">Who We Are</div>
          <h2 className="font-cormorant font-bold text-cream leading-tight mb-6 reveal reveal-delay-1"
              style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
            Architects of<br />Global Success
          </h2>
          <p className="text-muted leading-relaxed mb-4 font-light reveal reveal-delay-2"
             style={{ fontFamily: 'Inter, sans-serif', fontSize: 16 }}>
            At Envision Global Consultancy Services Inc., we are not just consultants — we are architects of global success. Founded in Toronto, Ontario, our journey is rooted in redefining the standards of excellence in consultancy.
          </p>
          <p className="text-muted leading-relaxed mb-8 font-light reveal reveal-delay-3"
             style={{ fontFamily: 'Inter, sans-serif', fontSize: 16 }}>
            We bring together a dynamic team of seasoned professionals, each driven by a passion for innovation and a shared vision of propelling businesses to new horizons.
          </p>
          <div className="reveal reveal-delay-4">
            <Link to="/about"><button className="btn-gold">Our Story</button></Link>
          </div>
        </div>
        <div className="bg-dark2 relative overflow-hidden" style={{ minHeight: 420 }}>
          <canvas ref={globeRef} className="absolute inset-0 w-full h-full" />
        </div>
      </div>

      {/* Services */}
      <div className="px-14 pt-16 pb-10 text-center border-b border-[rgba(201,168,76,0.15)]">
        <div className="section-tag text-center reveal">What We Do</div>
        <h2 className="font-cormorant font-bold text-cream mb-4 reveal reveal-delay-1"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
          Our Services
        </h2>
        <p className="text-muted max-w-lg mx-auto font-light reveal reveal-delay-2"
           style={{ fontFamily: 'Inter, sans-serif', fontSize: 16 }}>
          A diverse range of consultancy services designed to address the unique needs of businesses operating in a global context.
        </p>
      </div>

      <div className="grid grid-cols-4 border-b border-[rgba(201,168,76,0.15)]"
           style={{ background: 'rgba(201,168,76,0.02)' }}>
        {services.map((s, i) => (
          <div key={s.slug}
               className={`border-r border-[rgba(201,168,76,0.15)] last:border-r-0 ${i >= 4 ? '' : 'border-b border-[rgba(201,168,76,0.15)]'} reveal`}
               style={{ transitionDelay: `${(i % 4) * 0.08}s` }}>
            <ServiceCard service={s} />
          </div>
        ))}
      </div>

      <CtaSection
        tag="Ready to Begin?"
        title="Start Something<br/><em>Different</em>"
        body="Let us design a strategy that makes your brand reach a wider audience."
        btnLabel="Get in Touch Today"
        btnTo="/contact"
      />
      <Footer />
    </div>
  );
};