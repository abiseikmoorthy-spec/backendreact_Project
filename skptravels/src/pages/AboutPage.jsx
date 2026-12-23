import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';

export const AboutPage = () => (
  <div>
    <section className="bg-navy-950 pb-20 pt-36 text-white lg:pt-44">
      <div className="container-luxury grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Badge variant="outline" className="mb-4">
            Our Story &amp; Heritage
          </Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Your Journey, Our Responsibility.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-navy-200">
            Established in 2008 in Chennai, SKP Travels has grown into one of
            Tamil Nadu’s most trusted private travel houses—serving families,
            pilgrimage groups, international guests, and corporate delegations
            with warmth and precision.
          </p>
          <div className="mt-8">
            <Button
              to="/packages"
              variant="gold"
              size="lg"
              rightIcon={ArrowRight}
            >
              Explore Our Journeys
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card
            variant="navy"
            hoverable={false}
            className="border-gold-400/30 bg-navy-900/90 p-8 text-center"
          >
            <BrandLogo
              variant="light"
              size="lg"
              showTagline
              className="justify-center"
            />
            <p className="mt-6 text-sm leading-relaxed text-navy-200">
              Operating flagship lounges in Chennai, Madurai, and Coimbatore
              with a 24×7 travel director desk and vetted statewide hospitality
              partners.
            </p>
          </Card>
        </div>
      </div>
    </section>

    <WhyChooseUsSection />
  </div>
);
