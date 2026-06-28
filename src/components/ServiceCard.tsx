import { Link } from 'react-router-dom';
import type { Service } from '../data/services';

const icons: Record<string, string> = {
  'agtech': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 6v6l4 2"/></svg>`,
  'global-markets': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  'technology-transfer': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/></svg>`,
  'marketing': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
  'trade-investment': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6"/></svg>`,
  'import-export': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  'resettlement': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'hr-services': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
};

export const ServiceCard = ({ service }: { service: Service }) => (
  <Link to={`/services/${service.slug}`} className="no-underline h-full block">
    <div className="group flex flex-col h-full p-8 cursor-pointer transition-all duration-300 hover:bg-dark2"
         style={{ borderBottom: '1px solid rgba(201,168,76,0.08)' }}>

      {/* Icon */}
      <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-xl"
           style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}>
        <div
          className="w-5 h-5 text-gold"
          style={{ color: '#c9a84c' }}
          dangerouslySetInnerHTML={{ __html: icons[service.slug] || icons['global-markets'] }}
        />
      </div>

      {/* Title */}
      <h3
        className="font-cormorant font-bold text-cream mb-3 leading-snug"
        style={{ fontSize: 22 }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="text-muted leading-relaxed flex-1"
        style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, lineHeight: 1.75 }}
      >
        {service.shortDesc}
      </p>

      {/* Arrow */}
      <div className="mt-6 flex items-center gap-2 transition-all duration-300 group-hover:gap-3">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gold"
          style={{ border: '1px solid rgba(201,168,76,0.4)' }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               className="w-3 h-3 transition-colors duration-300 group-hover:stroke-dark"
               style={{ color: '#c9a84c', width: 12, height: 12 }}>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <span
          className="text-[12px] tracking-widest uppercase transition-colors duration-300 group-hover:text-gold"
          style={{ fontFamily: 'Inter, sans-serif', color: 'rgba(201,168,76,0.6)' }}
        >
          Learn More
        </span>
      </div>

    </div>
  </Link>
);