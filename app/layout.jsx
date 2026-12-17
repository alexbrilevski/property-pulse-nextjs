import AuthProvider from '@/components/AuthProvider';
import { GlobalContextProvider } from '@/context/GlobalContext';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { ToastContainer } from 'react-toastify';
import '@/assets/styles/globals.css';

export const metadata = {
  title: 'Property Pulse',
  description: 'Find the perfect rental property',
  keywords: 'rental, property, real estate',
};

export default function RootLayout({ children }) {
  return (
    <AuthProvider>
      <GlobalContextProvider>
        <html>
          <body>
            <NavBar />
            <main>{children}</main>
            <Footer />
            <ToastContainer />
          </body>
        </html>
      </GlobalContextProvider>
    </AuthProvider>
  );
}
