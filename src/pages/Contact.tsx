import { useState, useRef } from 'react';
import { Footer } from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

export const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const formData = new FormData(formRef.current!);
      const response = await fetch('https://egcsgroup.com/contact.php', {
        method: 'POST',
        body: formData,
      });
      const json = await response.json();
      if (json.success) {
        setStatus('success');
        formRef.current?.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="page-transition">
      <div className="px-14 py-16 bg-dark2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="section-tag reveal">Reach Out</div>
        <h1
          className="font-cormorant font-bold text-cream leading-tight reveal reveal-delay-1"
          style={{ fontSize: 'clamp(48px, 5.5vw, 72px)' }}
        >
          Get in Touch
        </h1>
        <p
          className="text-muted mt-5 max-w-2xl leading-relaxed font-light reveal reveal-delay-2"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 17 }}
        >
          We'd love to hear about your business goals. Reach out and let's start a
          conversation about how EGCS can help you succeed globally.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[rgba(201,168,76,0.15)]">

        {/* Form */}
        <div className="px-14 py-14 border-r border-[rgba(201,168,76,0.15)]">
          <h2
            className="font-cormorant font-bold text-cream mb-8 reveal"
            style={{ fontSize: 36 }}
          >
            Send Us a Message
          </h2>

          {status === 'success' && (
            <div className="mb-6 p-5 rounded-xl border reveal"
                 style={{ background: 'rgba(201,168,76,0.08)', borderColor: 'rgba(201,168,76,0.3)' }}>
              <p className="text-gold font-medium"
                 style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
                ✓ Message sent! We'll get back to you within 24 business hours.
                A confirmation has been sent to your email.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 p-5 rounded-xl border"
                 style={{ background: 'rgba(220,50,50,0.08)', borderColor: 'rgba(220,50,50,0.3)' }}>
              <p className="text-red-400 font-medium"
                 style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
                ✗ Something went wrong. Please email us directly at info@egcsgroup.com
              </p>
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                       style={{ fontFamily: 'Inter, sans-serif' }}>First Name *</label>
                <input name="first_name" className="form-input" type="text"
                       placeholder="Jane" required />
              </div>
              <div>
                <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                       style={{ fontFamily: 'Inter, sans-serif' }}>Last Name *</label>
                <input name="last_name" className="form-input" type="text"
                       placeholder="Smith" required />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                     style={{ fontFamily: 'Inter, sans-serif' }}>Email Address *</label>
              <input name="email" className="form-input" type="email"
                     placeholder="jane@company.com" required />
            </div>

            <div className="mb-5">
              <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                     style={{ fontFamily: 'Inter, sans-serif' }}>Company</label>
              <input name="company" className="form-input" type="text"
                     placeholder="Your Company Name" />
            </div>

            <div className="mb-5">
              <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                     style={{ fontFamily: 'Inter, sans-serif' }}>Service of Interest</label>
              <select name="service" className="form-input cursor-pointer"
                      style={{ background: '#111827' }}>
                <option value="">Select a service...</option>
                <option>Agri Tech</option>
                <option>Global Markets Navigation</option>
                <option>Technology Transfer</option>
                <option>Marketing Excellence</option>
                <option>Trade & Investment</option>
                <option>Import-Export Strategy</option>
                <option>Global Resettlements</option>
                <option>HR Services</option>
              </select>
            </div>

            <div className="mb-8">
              <label className="block text-[11px] tracking-widest text-muted uppercase mb-2"
                     style={{ fontFamily: 'Inter, sans-serif' }}>Message *</label>
              <textarea name="message" className="form-input resize-y"
                        style={{ minHeight: 140 }}
                        placeholder="Tell us about your business goals..."
                        required />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-gold w-full py-4"
              style={{ fontSize: 15, opacity: status === 'sending' ? 0.7 : 1 }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Contact info */}
        <div className="px-14 py-14 bg-dark2">
          <h2
            className="font-cormorant font-bold text-cream mb-10 reveal"
            style={{ fontSize: 36 }}
          >
            Contact Information
          </h2>

          {[
            { icon: '📍', title: 'Office Address',
              text: 'Suite 1400, 18 King Street East\nToronto, Ontario, M5C 1C4\nCanada' },
            { icon: '📞', title: 'Phone',
              text: '+1 289-505-4055\n+1 204-557-4336' },
            { icon: '✉', title: 'Email',
              text: 'info@egcsgroup.com' },
            { icon: '🌐', title: 'Website',
              text: 'www.egcsgroup.com' },
          ].map(({ icon, title, text }, i) => (
            <div key={title}
                 className={`flex gap-4 mb-8 reveal reveal-delay-${i + 1}`}>
              <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-xl text-lg"
                   style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
                {icon}
              </div>
              <div>
                <h4 className="text-cream font-medium mb-1"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
                  {title}
                </h4>
                <p className="text-muted whitespace-pre-line leading-relaxed"
                   style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
                  {text}
                </p>
              </div>
            </div>
          ))}

          <div className="mt-8 p-6 rounded-xl"
               style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)' }}>
            <h4 className="text-gold font-medium mb-3"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: 13 }}>
              Business Hours
            </h4>
            <p className="text-muted leading-relaxed"
               style={{ fontFamily: 'Inter, sans-serif', fontSize: 14 }}>
              Monday – Friday: 9:00 AM – 6:00 PM EST<br />
              Saturday – Sunday: By appointment
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};