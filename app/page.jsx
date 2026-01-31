import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Abdux — Your AI WhatsApp Assistant
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Automate conversations, support, and responses directly on WhatsApp. Powered by advanced AI.
          </p>
          <Button
            href="https://wa.me/15551898436"
            variant="primary"
            size="lg"
            className="mb-12"
          >
            Start Chat on WhatsApp
          </Button>

          {/* Hero Visual */}
          <div className="mt-16 p-8 bg-secondary rounded-xl border border-slate-700">
            <div className="aspect-video bg-gradient-to-br from-accent/20 to-blue-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <p className="text-slate-400">AI-powered WhatsApp conversations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-8 bg-secondary rounded-xl border border-slate-700 hover:border-accent/50 transition">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">User Sends Message</h3>
              <p className="text-slate-400">
                Your customers send a WhatsApp message to your business number.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 bg-secondary rounded-xl border border-slate-700 hover:border-accent/50 transition">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Abdux Understands</h3>
              <p className="text-slate-400">
                Our AI analyzes the message and understands the context and intent.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 bg-secondary rounded-xl border border-slate-700 hover:border-accent/50 transition">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Smart Reply</h3>
              <p className="text-slate-400">
                Get an intelligent, natural response sent back instantly to the user.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose Abdux?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Responses</h3>
              <p className="text-slate-400">
                Advanced AI understands context and delivers natural, helpful replies.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Fast & Reliable</h3>
              <p className="text-slate-400">
                Instant responses with 99.9% uptime. Never miss a customer message.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Secure & Compliant</h3>
              <p className="text-slate-400">
                End-to-end encrypted. Fully compliant with WhatsApp and privacy regulations.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Analytics & Insights</h3>
              <p className="text-slate-400">
                Track conversations, measure engagement, and optimize responses.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-semibold mb-2">Easy Integration</h3>
              <p className="text-slate-400">
                Simple setup with WhatsApp Business Platform. No coding required.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">Multi-Language Support</h3>
              <p className="text-slate-400">
                Communicate with customers in their preferred language.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Trusted & Compliant</h2>
          <p className="text-xl text-slate-300 mb-12">
            Abdux is built on the official WhatsApp Business Platform, ensuring security, reliability, and compliance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-secondary rounded-xl border border-slate-700">
              <div className="text-3xl mb-4">✓</div>
              <h3 className="text-lg font-semibold mb-2">WhatsApp Business Platform</h3>
              <p className="text-slate-400">
                Official integration with WhatsApp's verified business API.
              </p>
            </div>

            <div className="p-8 bg-secondary rounded-xl border border-slate-700">
              <div className="text-3xl mb-4">✓</div>
              <h3 className="text-lg font-semibold mb-2">Privacy-Focused</h3>
              <p className="text-slate-400">
                Your data is encrypted and never shared. Full GDPR compliance.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 p-12 bg-gradient-accent rounded-xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Automate Your WhatsApp?</h3>
            <p className="text-lg mb-6 opacity-90">
              Start chatting with Abdux today. It takes less than 5 minutes to set up.
            </p>
            <Button
              href="https://wa.me/15551898436"
              variant="secondary"
              size="lg"
            >
              Start Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
