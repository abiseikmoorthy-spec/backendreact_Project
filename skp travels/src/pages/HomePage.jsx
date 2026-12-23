import { useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { PopularDestinationsSection } from '../components/home/PopularDestinationsSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { FeaturedPackagesSection } from '../components/home/FeaturedPackagesSection';
import { SpecialOffersSection } from '../components/home/SpecialOffersSection';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactConciergeSection } from '../components/home/ContactConciergeSection';

export const HomePage = () => {
  const [searchCriteria, setSearchCriteria] = useState(null);

  return (
    <div className="overflow-hidden">
      <HeroSection onSearch={setSearchCriteria} />
      <PopularDestinationsSection />
      <ServicesSection />
      <FeaturedPackagesSection
        searchCriteria={searchCriteria}
        onClearSearch={() => setSearchCriteria(null)}
      />
      <SpecialOffersSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactConciergeSection />
    </div>
  );
};
