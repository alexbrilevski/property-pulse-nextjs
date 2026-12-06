import NavBar from '@/components/NavBar';
import '@/assets/styles/globals.css';

export const metadata = {
  title: 'Property Pulse',
  description: 'Find the perfect rental property',
  keywords: 'rental, property, real estate',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
