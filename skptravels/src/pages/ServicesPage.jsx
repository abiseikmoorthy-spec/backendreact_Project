import { ArrowRight, Bus, CarFront, CircleCheck, Compass } from 'lucide-react';
import { servicesData } from '../data/tamilNaduData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const SERVICE_ICONS = {
  'car-rental': CarFront,
  'tourist-bus': Bus,
  'tour-packages': Compass,
};

export const ServicesPage = () => (
  <div>
    <section className="bg-navy-950 pb-16 pt-36 text-white lg:pt-44">
      <div className="container-luxury">
        <Badge variant="outline" className="mb-4">
          Mobility &amp; Concierge Services
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Car Rentals, Tourist Buses &amp; Tour Packages
        </h1>
        <p className="mt-4 max-w-2xl text-base text-navy-200">
          Reliable, GPS-monitored fleets and end-to-end itinerary planning across
          Chennai, Coimbatore, Madurai, Trichy, and every corner of Tamil Nadu.
        </p>
      </div>
    </section>

    <section className="bg-ivory-100 py-16 lg:py-24">
      <div className="container-luxury grid grid-cols-1 gap-8 lg:grid-cols-3">
        {servicesData.map((service) => {
          const Icon = SERVICE_ICONS[service.id] || Compass;
          return (
            <Card key={service.id} className="flex h-full flex-col p-8">
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                  <Icon className="h-6 w-6" />
                </div>
                <Badge variant="gold">{service.badge}</Badge>
              </div>
              <h2 className="mt-6 font-display text-3xl font-semibold text-navy-900">
                {service.title}
              </h2>
              <p className="mt-1 text-sm font-bold text-gold-600">
                {service.rate}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">
                {service.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-6">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-navy-700"
                  >
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Button
                  to={service.to}
                  variant="navy"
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
    </section>
  </div>
);
