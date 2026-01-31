import './globals.css';

export const metadata = {
  title: 'Abdux — AI WhatsApp Assistant',
  description: 'Automate conversations, support, and responses directly on WhatsApp with AI-powered Abdux.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-primary text-white antialiased">
        {children}
      </body>
    </html>
  );
}
