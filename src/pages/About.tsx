import { CtaSection } from '../components/CtaSection';
import { Footer } from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

const values = [
  {
    title: 'Innovation',
    body: "Pioneering creative solutions that transcend boundaries and redefine what's possible in global business.",
  },
  {
    title: 'Integrity',
    body: 'Upholding the highest ethical standards in all our interactions and long-term partnerships.',
  },
  {
    title: 'Excellence',
    body: 'Striving for unparalleled quality in every service we provide to every client, every time.',
  },
  {
    title: 'Client-Centric',
    body: 'Tailoring our expertise to meet the unique needs and goals of each individual client we serve.',
  },
];

export const About = () => {
  useReveal();

  return (
    <div className="page-transition">

      {/* Page hero */}
<div className="px-14 py-20 bg-dark2 border-b border-[rgba(201,168,76,0.15)]">
  <div className="grid grid-cols-2 gap-16 items-center">

    {/* Left — Text */}
    <div>
      <div className="section-tag reveal">Who We Are</div>
      <h1
        className="font-cormorant font-bold text-cream leading-tight mb-6 reveal reveal-delay-1"
        style={{ fontSize: 'clamp(42px, 5vw, 68px)' }}
      >
        About Envision Global
      </h1>
      <div className="flex items-center gap-4 mb-6 reveal reveal-delay-2">
        <div className="w-16 h-px opacity-50" style={{ background: '#c9a84c' }} />
        <div className="w-2 h-2 rounded-full opacity-50" style={{ background: '#c9a84c' }} />
      </div>
      <p
        className="text-muted leading-relaxed font-light reveal reveal-delay-3"
        style={{ fontFamily: 'Inter, sans-serif', fontSize: 17, maxWidth: 520 }}
      >
        At EGCS, we are not just consultants — we are architects of global success,
        redefining the standards of excellence in consultancy from our base in
        Toronto, Canada.
      </p>
    </div>

    {/* Right — Stats */}
    <div className="grid grid-cols-3 gap-8 reveal reveal-delay-2">
      {[
        { n: '10+', l: 'Years of\nExperience' },
        { n: '150+', l: 'Global\nClients' },
        { n: '25+', l: 'Countries\nReached' },
      ].map(({ n, l }, i) => (
        <div
          key={l}
          className={`text-center reveal reveal-delay-${i + 1}`}
        >
          <div
            className="font-cormorant font-bold text-gold leading-none mb-3"
            style={{ fontSize: 'clamp(40px, 4vw, 60px)' }}
          >
            {n}
          </div>
          <div
            className="w-8 h-px mx-auto mb-3 opacity-40"
            style={{ background: '#c9a84c' }}
          />
          <div
            className="text-muted uppercase tracking-widest whitespace-pre-line"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, lineHeight: 1.6 }}
          >
            {l}
          </div>
        </div>
      ))}
    </div>

  </div>
</div>

      {/* Story + Values */}
      <div className="grid grid-cols-2 border-b border-[rgba(201,168,76,0.15)]">

        {/* Left — Story */}
        <div className="px-14 py-16 border-r border-[rgba(201,168,76,0.15)]">
          <div className="section-tag reveal">Our Story</div>
          <h2
            className="font-cormorant font-bold text-cream leading-tight mb-8 reveal reveal-delay-1"
            style={{ fontSize: 'clamp(32px, 3.5vw, 48px)' }}
          >
            Founded on a Vision of<br />Global Excellence
          </h2>

          <div className="space-y-5 max-w-lg">
            <p
              className="text-muted leading-relaxed font-light reveal reveal-delay-2"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
            >
              With a foundation in Toronto, Ontario, Canada, our journey is rooted in a
              commitment to redefine the standards of excellence in consultancy. We bring
              together a dynamic team of seasoned professionals, each driven by a passion
              for innovation.
            </p>
            <p
              className="text-muted leading-relaxed font-light reveal reveal-delay-3"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
            >
              Our mission is to level the playing field for businesses by providing
              international grade consulting at a fraction of the cost — making world-class
              strategy accessible to companies of every size.
            </p>
            <p
              className="text-muted leading-relaxed font-light reveal reveal-delay-4"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
            >
              We help you achieve your business goals with a custom tailored strategy
              designed to make your brand reach a wider audience. Be a part of something
              different.
            </p>
          </div>
        </div>

        {/* Right — Values */}
        <div className="px-14 py-16">
          <div className="section-tag reveal">Our Core Values</div>
          <h2
            className="font-cormorant font-bold text-cream leading-tight mb-4 reveal reveal-delay-1"
            style={{ fontSize: 'clamp(32px, 3.5vw, 48px)' }}
          >
            What Drives Us
          </h2>
          <p
            className="text-muted mb-8 font-light reveal reveal-delay-2"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
          >
            At the heart of EGCS lies a set of core values that shape our every endeavor.
          </p>

          <div className="grid grid-cols-2 gap-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`p-6 rounded-xl reveal reveal-delay-${i + 1}`}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.12)',
                  borderLeft: '3px solid #c9a84c',
                }}
              >
                <h4
                  className="font-cormorant font-bold text-gold mb-3"
                  style={{ fontSize: 22 }}
                >
                  {v.title}
                </h4>
                <p
                  className="text-muted leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, lineHeight: 1.75 }}
                >
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote */}
      <div
        className="px-14 py-16 border-b border-[rgba(201,168,76,0.15)]"
        style={{ background: 'rgba(201,168,76,0.03)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-gold text-4xl mb-6 font-cormorant">"</div>
          <blockquote
            className="font-cormorant text-cream font-light leading-relaxed"
            style={{ fontSize: 'clamp(22px, 2.5vw, 32px)' }}
          >
            Our commitment to these values forms the bedrock of our consultancy philosophy,
            ensuring that every partnership with EGCS is built on trust, reliability,
            and a shared pursuit of excellence.
          </blockquote>
          <div className="mt-8 w-16 h-px bg-gold mx-auto opacity-40" />
        </div>
      </div>

      

      <CtaSection
        tag="Work With Us"
        title="Ready to Transform<br/><em>Your Business?</em>"
        body="Partner with EGCS for a trusted ally on your path to global success."
        btnLabel="Start a Conversation"
        btnTo="/contact"
      />
      <Footer />
    </div>
  );
};