import { useParams, Link, Navigate } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { services } from '../data/services';
import { useReveal } from '../hooks/useReveal';

export const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);
  useReveal();
  if (!service) return <Navigate to="/services" replace />;

  return (
    <div className="page-transition">

      {/* Hero — split with image */}
      {/* Hero — centered */}
      <div
        className="text-center px-14 py-20 border-b border-[rgba(201,168,76,0.15)] relative overflow-hidden"
        style={{ background: '#111827' }}
      >
        {/* Background image with overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${service.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.15)',
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-gold text-[13px] mb-6 no-underline hover:underline reveal"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            ← Back to Services
          </Link>

          <div className="section-tag text-center reveal">
            {service.eyebrow}
          </div>

          <h1
            className="font-cormorant font-bold text-cream leading-tight mb-6 reveal reveal-delay-1"
            style={{ fontSize: 'clamp(42px, 5.5vw, 72px)' }}
          >
            {service.title}
          </h1>

          {/* Gold decorative line */}
          <div className="flex items-center justify-center gap-4 mb-6 reveal reveal-delay-2">
            <div className="w-16 h-px opacity-40" style={{ background: '#c9a84c' }} />
            <div className="w-2 h-2 rounded-full opacity-60" style={{ background: '#c9a84c' }} />
            <div className="w-16 h-px opacity-40" style={{ background: '#c9a84c' }} />
          </div>

          {/* Short desc */}
          <p
            className="text-muted font-light mx-auto leading-relaxed reveal reveal-delay-3"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 17, maxWidth: 560 }}
          >
            {service.shortDesc}
          </p>

          
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="px-16 py-14 border-r border-[rgba(201,168,76,0.15)]">
          {/* Service badge */}
          <div
            className="inline-flex items-center gap-2 mt-8 mb-2 px-5 py-2 rounded-full reveal reveal-delay-4"
            style={{
              border: '1px solid rgba(201,168,76,0.25)',
              background: 'rgba(201,168,76,0.08)',
            }}
          >
            <span style={{ fontSize: 16 }}>{service.icon}</span>
            <span
              className="text-gold"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.12em' }}
            >
              {service.eyebrow.toUpperCase()}
            </span>
          </div>
          <p
            className="text-muted leading-[1.85] font-light mb-8 reveal"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 16 }}
          >
            {service.fullDesc}
          </p>
          <Link to="/contact">
            <button className="btn-gold reveal reveal-delay-1">
              Discuss This Service
            </button>
          </Link>
        </div>

        <div className="px-14 py-14 bg-dark2">
          <h3
            className="font-cormorant font-bold text-cream mb-8 reveal"
            style={{ fontSize: 28 }}
          >
            Why Choose EGCS?
          </h3>
          <div className="space-y-6">
            {[
              ['International Expertise', 'Deep understanding of global markets and regulatory frameworks.'],
              ['Tailored Solutions', 'Custom strategies designed for your specific business objectives.'],
              ['Proven Track Record', '150+ clients served across 25+ countries worldwide.'],
              ['Toronto-Based, Global Reach', 'Canadian company with international connections and networks.'],
            ].map(([title, body], i) => (
              <div key={title} className={`flex gap-4 items-start reveal reveal-delay-${i + 1}`}>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                </div>
                <div>
                  <div
                    className="text-cream font-medium mb-1"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}
                  >
                    {title}
                  </div>
                  <div
                    className="text-muted"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 13 }}
                  >
                    {body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      <Footer />
    </div>
  );
};