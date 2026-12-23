import {
  ArrowRight,
  Bus,
  CarFront,
  CircleCheck,
  Compass,
} from 'lucide-react';
import { servicesData } from '../../data/tamilNaduData';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

const SERVICE_ICONS = {
  'car-rental': CarFront,
  'tourist-bus': Bus,
  'tour-packages': Compass,
};

export const ServicesSection = () => (
  <section
    id="our-services"
    className="relative bg-navy-950 py-20 text-white lg:py-28"
  >
    <div className="gold-hairline absolute inset-x-0 top-0" />

    <div className="container-luxury">
      <SectionHeading
        eyebrow="Our Services"
        title="Tailored Mobility & Curated Travel Solutions"
        subtitle="Whether you require an executive chauffeur-driven car, a luxury tourist coach for 40 guests, or a custom Tamil Nadu family tour, SKP Travels delivers seamless reliability."
        align="center"
        dark
      />

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {servicesData.map((service) => {
          const Icon = SERVICE_ICONS[service.id] || Compass;
          return (
            <Card
              key={service.id}
              variant="navy"
              className="flex h-full flex-col border-navy-700/90 bg-navy-900/90 p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-400/35 bg-navy-800 text-gold-300 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-navy-950">
                  <Icon className="h-6 w-6" />
                </div>
                <Badge variant="outline">{service.badge}</Badge>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-3xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-gold-300">
                  {service.rate}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">
                  {service.summary}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-navy-800 pt-6">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-navy-100"
                  >
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Button
                  to={service.to}
                  variant="gold"
                  size="md"
                  fullWidth
                  rightIcon={ArrowRight}
                >
                  {service.ctaLabel}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);
