import { Info } from 'lucide-react';
import HeroCarousel from '../components/photos/HeroCarousel';
import WelcomeSection from '../sections/WelcomeSection';
import IntroSection from '../sections/IntroSection';
import WhyChooseSection from '../sections/WhyChooseSection';
import { PrePrimaryFeature, PrimaryFeature } from '../sections/StageFeatures';
import LearningEnvironmentSection from '../sections/LearningEnvironmentSection';
import FacilitiesSection from '../sections/FacilitiesSection';
import ActivitiesSection from '../sections/ActivitiesSection';
import NewsPreviewSection from '../sections/NewsPreviewSection';
import GallerySection from '../components/photos/GallerySection';
import TestimonialsSection from '../sections/TestimonialsSection';
import AdmissionsSection from '../sections/AdmissionsSection';
import ContactSection from '../sections/ContactSection';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';

export default function HomePage() {
  const { demoCount } = usePhotoLibrary();

  return (
    <>
      <HeroCarousel />

      {demoCount > 0 ? (
        <div className="border-b border-gold/25 bg-gold/[0.12]">
          <div className="container-wide flex items-center justify-center gap-2 py-2.5 text-center text-[9px] font-bold uppercase tracking-[0.14em] text-navy/60">
            <Info size={12} className="shrink-0 text-gold" aria-hidden="true" />
            Photographs marked “demonstration image” are temporary and are not actual school photos.
          </div>
        </div>
      ) : null}

      <WelcomeSection />
      <IntroSection />
      <WhyChooseSection />
      <PrePrimaryFeature />
      <PrimaryFeature />
      <LearningEnvironmentSection />
      <FacilitiesSection />
      <ActivitiesSection />
      <NewsPreviewSection />
      <GallerySection />
      <TestimonialsSection />
      <AdmissionsSection />
      <ContactSection />
    </>
  );
}
