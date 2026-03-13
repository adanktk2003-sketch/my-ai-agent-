import './globals.css';
import Layout from '../components/Layout';

export const metadata = {
  title: 'AI Client Hunter SaaS',
  description: 'Autonomous SaaS Platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
