import { Footer } from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

export const Terms = () => {
  useReveal();

  return (
    <div className="page-transition">
      <div className="px-14 py-16 bg-dark2 border-b border-[rgba(201,168,76,0.15)]">
        <div className="section-tag reveal">Legal</div>
        <h1
          className="font-cormorant font-bold text-cream leading-tight reveal reveal-delay-1"
          style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}
        >
          Terms & Conditions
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
            title: '1. Acceptance of Terms',
            body: 'By accessing and using the website of Envision Global Consultancy Services Inc. (egcsgroup.com), you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use this website.',
          },
          {
            title: '2. Services',
            body: 'Envision Global Consultancy Services Inc. provides international business consultancy services including AgTech consulting, global market navigation, technology transfer, marketing strategy, trade and investment facilitation, import-export strategy, global resettlement assistance, and HR services in Europe and Canada. The information on this website is for general informational purposes only.',
          },
          {
            title: '3. Intellectual Property',
            body: 'All content on this website, including text, graphics, logos, images, and software, is the property of Envision Global Consultancy Services Inc. and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.',
          },
          {
            title: '4. Confidentiality',
            body: 'Any information shared with Envision Global Consultancy Services Inc. during consultations or through our contact form will be treated as confidential. We will not disclose your information to third parties without your consent, except as required by law.',
          },
          {
            title: '5. Disclaimer of Warranties',
            body: 'This website and its content are provided "as is" without warranty of any kind. Envision Global Consultancy Services Inc. makes no representations or warranties regarding the accuracy, completeness, or suitability of the information provided. Consultancy advice is provided in good faith based on information available at the time.',
          },
          {
            title: '6. Limitation of Liability',
            body: 'To the fullest extent permitted by law, Envision Global Consultancy Services Inc. shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or our services. Our total liability shall not exceed the fees paid for the specific service in question.',
          },
          {
            title: '7. Third-Party Links',
            body: 'Our website may contain links to third-party websites for your convenience. These links do not constitute an endorsement of those sites. We have no control over their content and accept no responsibility for them.',
          },
          {
            title: '8. Governing Law',
            body: 'These Terms & Conditions are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Ontario.',
          },
          {
            title: '9. Amendments',
            body: 'Envision Global Consultancy Services Inc. reserves the right to modify these Terms & Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website constitutes acceptance of the updated terms.',
          },
          {
            title: '10. Contact',
            body: 'For questions regarding these Terms & Conditions, please contact:\n\nEnvision Global Consultancy Services Inc.\nSuite 1400, 18 King Street East\nToronto, Ontario M5C 1C4, Canada\nEmail: info@egcsgroup.com\nPhone: +1 289-505-4055',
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