import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer>
    <div className="grid grid-cols-3 border-t border-[rgba(201,168,76,0.15)]">

      {/* Column 1 — Brand */}
      <div className="px-12 py-14 border-r border-[rgba(201,168,76,0.15)]">
        <div
          className="font-cormorant font-bold text-cream mb-1"
          style={{ fontSize: 22, letterSpacing: '0.04em' }}
        >
          ENVISION GLOBAL
        </div>
        <div
          className="text-gold mb-6"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.18em' }}
        >
          CONSULTANCY SERVICES INC.
        </div>
        <p
          className="text-muted leading-relaxed"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, maxWidth: 280 }}
        >
          International-grade consulting for businesses ready to reach the world.
        </p>
        <div className="mt-8 w-12 h-px opacity-40" style={{ background: '#c9a84c' }} />
      </div>

      {/* Column 2 — Address + Nav links */}
      <div className="px-12 py-14 border-r border-[rgba(201,168,76,0.15)]">
        <h4
          className="text-gold mb-6 uppercase tracking-widest"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600 }}
        >
          Address
        </h4>
        <div
          className="text-muted space-y-2 mb-10"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}
        >
          <p>Suite 1400, 18 King Street East</p>
          <p>Toronto, Ontario M5C 1C4</p>
          <p>Canada</p>
        </div>

        
      </div>

      {/* Column 3 — Contact */}
      <div className="px-12 py-14">
        <h4
          className="text-gold mb-6 uppercase tracking-widest"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600 }}
        >
          Contact
        </h4>

        <div className="space-y-4">
          {[
            { icon: '✉', label: 'info@egcsgroup.com' },
            { icon: '📞', label: '+1 289-505-4055' },
            { icon: '📞', label: '+1 204-557-4336' },
            { icon: '🌐', label: 'www.egcsgroup.com' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span style={{ fontSize: 14 }}>{icon}</span>
              <span
                className="text-muted hover:text-cream transition-colors cursor-pointer"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>

    {/* Bottom bar */}
    {/* Bottom bar */}
<div className="border-t border-[rgba(201,168,76,0.15)]">

  {/* Links row */}
  <div className="flex items-center flex-wrap gap-0 px-12 py-4 border-b border-[rgba(201,168,76,0.08)]">
    {[
      ['/', 'Home'],
      ['/about', 'About Us'],
      ['/services', 'Services'],
      ['/contact', 'Contact Us'],
      ['/privacy', 'Privacy'],
      ['/terms', 'Terms'],
    ].map(([to, label], i, arr) => (
      <span key={to} className="flex items-center">
        <Link
          to={to}
          className="no-underline transition-colors duration-200 hover:text-gold"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#8892a4' }}
        >
          {label}
        </Link>
        {i < arr.length - 1 && (
          <span
            className="mx-3"
            style={{ color: 'rgba(201,168,76,0.3)', fontSize: 12 }}
          >
            |
          </span>
        )}
      </span>
    ))}

    {/* Right side — language/region */}
    <div className="ml-auto flex items-center gap-2">
      <span
        className="text-muted"
        style={{ fontFamily: 'Inter, sans-serif', fontSize: 13 }}
      >
        Canada — English
      </span>
    </div>
  </div>

  {/* Copyright row */}
  <div className="px-12 py-4">
    <p
      className="text-muted"
      style={{ fontFamily: 'Inter, sans-serif', fontSize: 13 }}
    >
      Copyright © {new Date().getFullYear()} Envision Global Consultancy Services Inc. All rights reserved.
    </p>
  </div>

</div>
  </footer>
);