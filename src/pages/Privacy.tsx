import { Footer } from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

export const Privacy = () => {
  useReveal();

  return (
    <div className="page-transition">
      <div className="px-14 py-16 bg-dark2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="section-tag reveal">Legal</div>
        <h1
          className="font-cormorant font-bold text-cream leading-tight reveal reveal-delay-1"
          style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}
        >
          Privacy Policy
        </h1>
        <p
          className="text-muted mt-4 font-light reveal reveal-delay-2"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
        >
          Last updated: January 2025
        </p>
      </div>

      <div className="px-14 py-16 max-w-4xl border-b border-[rgba(201,168,76,0.15)]">
        {[
          {
            title: '1. Information We Collect',
            body: 'We collect information you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us. This may include your name, email address, phone number, company name, and the nature of your enquiry.',
          },
          {
            title: '2. How We Use Your Information',
            body: 'We use the information we collect to respond to your enquiries, provide consultancy services, send you updates about our services where you have consented, improve our website and services, and comply with legal obligations.',
          },
          {
            title: '3. Information Sharing',
            body: 'Envision Global Consultancy Services Inc. does not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.',
          },
          {
            title: '4. Data Retention',
            body: 'We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law. Contact form submissions are retained for a maximum of 24 months.',
          },
          {
            title: '5. Cookies',
            body: 'Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how visitors interact with our site. You can choose to disable cookies through your browser settings, though this may affect some functionality.',
          },
          {
            title: '6. Security',
            body: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.',
          },
          {
            title: '7. Your Rights',
            body: 'You have the right to access the personal information we hold about you, request correction of inaccurate data, request deletion of your data, withdraw consent at any time, and lodge a complaint with a supervisory authority. To exercise these rights, contact us at info@egcsgroup.com.',
          },
          {
            title: '8. Third-Party Links',
            body: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.',
          },
          {
            title: '9. Changes to This Policy',
            body: 'We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date.',
          },
          {
            title: '10. Contact Us',
            body: 'If you have questions about this Privacy Policy, please contact us at:\n\nEnvision Global Consultancy Services Inc.\nSuite 1400, 18 King Street East\nToronto, Ontario M5C 1C4, Canada\nEmail: info@egcsgroup.com\nPhone: +1 289-505-4055',
          },
        ].map((section, i) => (
          <div
            key={section.title}
            className={`reveal reveal-delay-${(i % 4) + 1} mb-10`}
          >
            <h2
              className="font-cormorant font-bold text-cream mb-3"
              style={{ fontSize: 26 }}
            >
              {section.title}
            </h2>
            <p
              className="text-muted leading-relaxed whitespace-pre-line"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}
            >
              {section.body}
            </p>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};