import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../logo.svg';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact Us' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`flex items-center justify-between px-10 py-4 border-b border-[rgba(201,168,76,0.15)] bg-dark sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled py-3' : ''}`}>

        <NavLink to="/" className="flex items-center">
          <img src={logo} alt="EGCS Logo" style={{ height: '58px', width: 'auto' }} />
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-200 no-underline ${isActive ? 'text-gold' : 'text-muted hover:text-gold'}`
              }
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, letterSpacing: '0.04em' }}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <NavLink to="/contact" className="hidden md:block">
            <button className="btn-gold" style={{ fontSize: 13, padding: '10px 22px' }}>Get in Touch</button>
          </NavLink>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer border-none bg-transparent"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-px bg-cream transition-all duration-300"
                  style={{ transform: open ? 'rotate(45deg) translateY(8px)' : 'none' }} />
            <span className="block w-6 h-px bg-cream transition-all duration-300"
                  style={{ opacity: open ? 0 : 1 }} />
            <span className="block w-6 h-px bg-cream transition-all duration-300"
                  style={{ transform: open ? 'rotate(-45deg) translateY(-8px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="md:hidden fixed inset-0 z-40 bg-dark flex flex-col items-center justify-center gap-8 transition-all duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}
      >
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) =>
              `font-cormorant font-bold no-underline transition-colors ${isActive ? 'text-gold' : 'text-cream hover:text-gold'}`
            }
            style={{ fontSize: 40 }}
          >
            {label}
          </NavLink>
        ))}
        <NavLink to="/contact" onClick={() => setOpen(false)}>
          <button className="btn-gold mt-4">Get in Touch</button>
        </NavLink>
      </div>
    </>
  );
};