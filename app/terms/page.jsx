import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Terms() {
  return (
    <>
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-12">Terms of Service</h1>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-slate-300">
                By accessing and using Abdux, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            {/* Service Description */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Service Description</h2>
              <p className="text-slate-300">
                Abdux is an AI-powered WhatsApp chatbot service that uses advanced language models to generate automated responses to WhatsApp messages. The service is provided "as is" without warranties of any kind.
              </p>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. User Responsibilities</h2>
              <p className="text-slate-300 mb-4">You agree to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                <li>Use the service only for lawful purposes</li>
                <li>Not engage in harassment, abuse, or illegal activities</li>
                <li>Not attempt to disrupt or interfere with the service</li>
                <li>Not use the service to send spam or unsolicited messages</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Respect WhatsApp's terms and policies</li>
              </ul>
            </section>

            {/* Prohibited Activities */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Prohibited Activities</h2>
              <p className="text-slate-300 mb-4">You may not:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                <li>Use the service for illegal or fraudulent purposes</li>
                <li>Attempt to reverse-engineer or hack the service</li>
                <li>Send harmful, malicious, or deceptive content</li>
                <li>Impersonate others or misrepresent your identity</li>
                <li>Violate intellectual property rights</li>
                <li>Overload or abuse the service infrastructure</li>
              </ul>
            </section>

            {/* Disclaimer of Warranties */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Disclaimer of Warranties</h2>
              <p className="text-slate-300">
                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT.
              </p>
              <p className="text-slate-300 mt-4">
                We do not warrant that the service will be uninterrupted, error-free, or secure. AI-generated responses may contain errors or inaccuracies.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Limitation of Liability</h2>
              <p className="text-slate-300">
                IN NO EVENT SHALL ABDUX, ITS DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
              <p className="text-slate-300 mt-4">
                Our total liability to you shall not exceed the amount you paid for the service in the past 12 months.
              </p>
            </section>

            {/* Service Availability */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Service Availability</h2>
              <p className="text-slate-300">
                While we strive for 99.9% uptime, we do not guarantee uninterrupted service. We may perform maintenance, updates, or suspend service at any time without notice. We are not liable for any downtime or service interruptions.
              </p>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Intellectual Property Rights</h2>
              <p className="text-slate-300">
                All content, features, and functionality of Abdux are owned by Abdux, its licensors, or other providers of such material and are protected by international copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Termination</h2>
              <p className="text-slate-300">
                We reserve the right to terminate or suspend your access to the service at any time, with or without cause, and without notice. Termination may result in the forfeiture and destruction of all information associated with your account.
              </p>
            </section>

            {/* Indemnification */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Indemnification</h2>
              <p className="text-slate-300">
                You agree to indemnify, defend, and hold harmless Abdux and its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the service or violation of these terms.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Governing Law</h2>
              <p className="text-slate-300">
                These Terms of Service are governed by and construed in accordance with the laws of the jurisdiction in which Abdux operates, without regard to its conflict of law provisions.
              </p>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">12. Changes to Terms</h2>
              <p className="text-slate-300">
                We reserve the right to modify these terms at any time. Your continued use of the service following the posting of revised terms means that you accept and agree to the changes.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">13. Contact Us</h2>
              <p className="text-slate-300">
                If you have questions about these Terms of Service, please contact us at:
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
