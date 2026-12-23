import {
  Award,
  Car,
  Headphones,
  ReceiptIndianRupee,
} from 'lucide-react';
import { whyChooseUsData } from '../../data/tamilNaduData';
import { FeatureCard } from '../cards/FeatureCard';
import { SectionHeading } from '../common/SectionHeading';

const WHY_ICONS = [Award, Car, Headphones, ReceiptIndianRupee];

export const WhyChooseUsSection = () => (
  <section id="why-choose-us" className="bg-ivory-100 py-20 lg:py-28">
    <div className="container-luxury">
      <SectionHeading
        eyebrow="Why Choose SKP Travels"
        title="Your Journey, Our Responsibility."
        subtitle="Built on Tamil Nadu hospitality values and modern travel discipline—delivering punctual vehicles, handpicked stays, and caring human support on every kilometre."
        align="center"
      />

      <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
        {whyChooseUsData.map((item, idx) => (
          <FeatureCard
            key={item.number}
            icon={WHY_ICONS[idx]}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  </section>
);
