import { useCallback, useEffect, useState } from 'react';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactModal } from './components/ContactModal';
import { CorporatePolicyPage } from './components/CorporatePolicyPage';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MacroGallerySection } from './components/MacroGallerySection';
import { MetricsSection } from './components/MetricsSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProductSpecsSection } from './components/ProductSpecsSection';
import { StoryScrollytelling } from './components/StoryScrollytelling';
import { ThreeStepsSection } from './components/ThreeStepsSection';
import { VersatileUsesSection } from './components/VersatileUsesSection';
import { WeatherGallerySection } from './components/WeatherGallerySection';
import { CORPORATE_PAGES, isCorporatePageSlug } from './data/siteContent';
import { normalizeRoutePath, syncClientDocumentSeo } from './seo/seoConfig';
import { scrollToPosition, scrollToSection } from './utils/smoothScroll';

export interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath = '/' }: AppProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizeRoutePath(initialPath)
  );

  useEffect(() => {
    setCurrentPath(normalizeRoutePath(window.location.pathname));

    const handlePopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncClientDocumentSeo(currentPath);
  }, [currentPath]);

  const handleNavigate = useCallback(
    (rawPath: string, targetSectionId?: string) => {
      const nextPath = normalizeRoutePath(rawPath);
      const nextUrl = targetSectionId
        ? `${nextPath}#${targetSectionId}`
        : nextPath;

      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextUrl);
        setCurrentPath(nextPath);
      }

      if (targetSectionId) {
        window.setTimeout(() => {
          scrollToSection(targetSectionId);
        }, 60);
      } else {
        window.scrollTo(0, 0);
        scrollToPosition(0);
      }
    },
    []
  );

  const isHomePage = currentPath === '/';
  const activePolicyPage = isCorporatePageSlug(currentPath)
    ? CORPORATE_PAGES[currentPath]
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] font-body antialiased overflow-x-clip">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenContact={() => setIsContactOpen(true)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <main className="flex-1 flex flex-col">
        {isHomePage ? (
          <>
            <HeroSection />
            <StoryScrollytelling />
            <MacroGallerySection />
            <MetricsSection />
            <ThreeStepsSection />
            <VersatileUsesSection />
            <BeforeAfterSection />
            <WeatherGallerySection />
            <ProductSpecsSection />
            <CustomerReviewsSection />
            <FaqSection />
          </>
        ) : activePolicyPage ? (
          <CorporatePolicyPage
            page={activePolicyPage}
            onNavigate={handleNavigate}
          />
        ) : (
          <NotFoundPage onNavigateHome={() => handleNavigate('/')} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
