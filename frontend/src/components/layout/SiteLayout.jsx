import TopBar from './TopBar';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import PageLoader from './PageLoader';
import { PhotoLibraryProvider } from '../../hooks/usePhotoLibrary';

export default function SiteLayout({ children }) {
  return (
    <PhotoLibraryProvider>
      <PageLoader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-navy"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col">
        <TopBar />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </PhotoLibraryProvider>
  );
}
