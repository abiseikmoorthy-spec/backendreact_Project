import { Badge } from '../components/common/Badge';
import { ContactConciergeSection } from '../components/home/ContactConciergeSection';

export const ContactPage = () => (
  <div>
    <section className="bg-navy-950 pb-14 pt-36 text-white lg:pt-44">
      <div className="container-luxury">
        <Badge variant="outline" className="mb-4">
          24×7 Travel Concierge
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Plan Your Next Journey With Us
        </h1>
        <p className="mt-4 max-w-2xl text-base text-navy-200">
          Connect directly with our Chennai, Madurai, or Coimbatore desks for
          custom itineraries, airport car rentals, or group tourist bus
          bookings.
        </p>
      </div>
    </section>

    <ContactConciergeSection />
  </div>
);
