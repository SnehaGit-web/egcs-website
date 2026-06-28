import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { useReveal } from '../hooks/useReveal';
import { services } from '../data/services';

const sections = [
  {
    title: 'Main Pages',
    links: [
      { to: '/', label: 'Home', desc: 'Welcome to Envision Global Consultancy Services' },
      { to: '/about', label: 'About Us', desc: 'Our story, mission, and core values' },
      { to: '/services', label: 'Services', desc: 'All consultancy services we offer' },
      { to: '/contact', label: 'Contact Us', desc: 'Get in touch with our team' },
    ],
  },
  {
    title: 'Services',
    links: services.map(s => ({
      to: `/services/${s.slug}`,
      label: s.title,
      desc: s.shortDesc,
    })),
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy Policy', desc: 'How we collect and use your data' },
      { to: '/terms', label: 'Terms & Conditions', desc: 'Terms of use for our website and services' },
      { to: '/sitemap', label: 'Sitemap', desc: 'Overview of all pages on this website' },
    ],
  },
];

export const Sitemap = () => {
  useReveal();

  return (
    <div className="page-transition">
      <div className="px-14 py-16 bg-dark2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="section-tag reveal">Navigation</div>
        <h1
          className="font-cormorant font-bold text-cream leading-tight reveal reveal-delay-1"
          style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}
        >
          Sitemap
        </h1>
        <p
          className="text-muted mt-4 font-light reveal reveal-delay-2"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
        >
          A complete overview of all pages available on egcsgroup.com
        </p>
      </div>

      <div className="px-14 py-16 border-b border-[rgba(201,168,76,0.15)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {sections.map((section, si) => (
            <div key={section.title} className={`reveal reveal-delay-${si + 1}`}>
              {/* Section heading */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-gold rounded-full" />
                <h2
                  className="font-cormorant font-bold text-cream"
                  style={{ fontSize: 26 }}
                >
                  {section.title}
                </h2>
              </div>

              {/* Links */}
              <div className="space-y-4">
                {section.links.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block no-underline group"
                  >
                    <div
                      className="p-4 rounded-xl transition-all duration-200 group-hover:border-[rgba(201,168,76,0.35)]"
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(201,168,76,0.1)',
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="font-medium text-cream group-hover:text-gold transition-colors duration-200"
                          style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}
                        >
                          {link.label}
                        </span>
                        <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-sm">
                          →
                        </span>
                      </div>
                      <p
                        className="text-muted leading-relaxed"
                        style={{ fontFamily: 'Inter, sans-serif', fontSize: 12 }}
                      >
                        {link.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};