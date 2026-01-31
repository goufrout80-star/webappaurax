import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Privacy() {
  return (
    <>
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-12">Privacy Policy</h1>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
              <p className="text-slate-300">
                Abdux ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI WhatsApp chatbot service.
              </p>
            </section>

            {/* Data Collection */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
              <p className="text-slate-300 mb-4">We collect the following types of information:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                <li><strong>WhatsApp Messages:</strong> Text content of messages sent to our chatbot</li>
                <li><strong>Phone Numbers:</strong> Your WhatsApp phone number for identification</li>
                <li><strong>Metadata:</strong> Timestamps and message IDs for conversation tracking</li>
                <li><strong>Usage Data:</strong> Information about how you interact with the service</li>
              </ul>
            </section>

            {/* Data Processing */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Data</h2>
              <p className="text-slate-300 mb-4">We use collected data to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                <li>Process and respond to your WhatsApp messages using AI</li>
                <li>Improve our service and AI model accuracy</li>
                <li>Maintain service logs and security</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud and abuse</li>
              </ul>
            </section>

            {/* AI Processing */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. AI Processing & Google Gemini</h2>
              <p className="text-slate-300">
                Your messages are processed by Google Gemini API to generate intelligent responses. Google processes this data according to their privacy policies. We do not store your messages on our servers longer than necessary for processing.
              </p>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Data Security</h2>
              <p className="text-slate-300">
                We implement industry-standard security measures to protect your data, including encryption in transit and at rest. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
              </p>
            </section>

            {/* WhatsApp Compliance */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. WhatsApp Business Platform Compliance</h2>
              <p className="text-slate-300">
                Abdux operates on the official WhatsApp Business Platform. All communications are encrypted end-to-end. We comply with WhatsApp's terms and data protection requirements.
              </p>
            </section>

            {/* User Rights */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Your Rights</h2>
              <p className="text-slate-300 mb-4">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of data processing</li>
                <li>Data portability</li>
              </ul>
              <p className="text-slate-300 mt-4">
                To exercise these rights, contact us at <strong>support@abdux.ai</strong>
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Data Retention</h2>
              <p className="text-slate-300">
                We retain WhatsApp messages and conversation logs for 90 days unless required by law to retain them longer. After this period, data is securely deleted.
              </p>
            </section>

            {/* Third-Party Services */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Third-Party Services</h2>
              <p className="text-slate-300">
                We use third-party services including Google Gemini API and WhatsApp Business Platform. These services have their own privacy policies. We are not responsible for their practices.
              </p>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Changes to This Policy</h2>
              <p className="text-slate-300">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated "Last Updated" date.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Contact Us</h2>
              <p className="text-slate-300">
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <p className="text-slate-300 mt-4">
                <strong>Email:</strong> support@abdux.ai<br />
                <strong>Company:</strong> Abdux AI<br />
                <strong>Last Updated:</strong> January 2024
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
