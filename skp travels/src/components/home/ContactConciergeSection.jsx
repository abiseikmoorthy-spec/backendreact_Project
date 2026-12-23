import { useState } from 'react';
import {
  CircleCheck,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
  Send,
} from 'lucide-react';
import { destinationsData, officesData } from '../../data/tamilNaduData';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

export const ContactConciergeSection = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: 'Ooty',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact-concierge" className="bg-ivory-100 py-20 lg:py-28">
      <div className="container-luxury">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact SKP Travels"
              title="Speak With Our Tamil Nadu Travel Experts"
              subtitle="Have an upcoming family pilgrimage, hill-station retreat, or corporate coach requirement? Reach our Chennai, Madurai, or Coimbatore desks anytime."
            />

            <div className="mt-8 space-y-4">
              {officesData.map((office) => (
                <Card key={office.city} hoverable={false} className="p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-navy-900">
                        {office.city}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-navy-600">
                        {office.address}
                      </p>
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:text-navy-900"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        {office.phone}
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl border border-navy-100 bg-white px-5 py-4 text-xs text-navy-600">
              <span className="inline-flex items-center gap-2 font-medium text-navy-900">
                <Clock className="h-4 w-4 text-gold-600" />
                24×7 Toll-Free: +91 1800 102 7570
              </span>
              <a
                href="mailto:concierge@skptravels.in"
                className="inline-flex items-center gap-2 font-medium text-navy-900 hover:text-gold-600"
              >
                <Mail className="h-4 w-4 text-gold-600" />
                concierge@skptravels.in
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card hoverable={false} className="border-navy-200/80 p-7 sm:p-10">
              <h3 className="font-display text-3xl font-semibold text-navy-900">
                Request a Custom Itinerary &amp; Tariff
              </h3>
              <p className="mt-1.5 text-sm text-navy-600">
                Receive a personalized Tamil Nadu travel quote within 30 minutes
                from our concierge desk.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-gold-300 bg-gold-50/70 p-6 text-center">
                  <CircleCheck className="mx-auto h-10 w-10 text-gold-600" />
                  <h4 className="mt-3 font-display text-2xl font-semibold text-navy-900">
                    Thank You, {form.name}!
                  </h4>
                  <p className="mt-2 text-sm text-navy-700">
                    Your inquiry for <strong>{form.destination}</strong> has
                    been assigned to our Tamil Nadu travel specialist. We will
                    call you shortly at <strong>{form.phone}</strong>.
                  </p>
                  <div className="mt-6">
                    <Button
                      variant="navy"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          destination: 'Ooty',
                          message: '',
                        });
                      }}
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        required
                        placeholder="e.g. Karthik Sundaram"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contactPhone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        required
                        placeholder="+91 98400 00000"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contactEmail"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600"
                      >
                        Email Address
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contactDestination"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600"
                      >
                        Destination / Service
                      </label>
                      <select
                        id="contactDestination"
                        value={form.destination}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            destination: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                      >
                        {destinationsData.map((dest) => (
                          <option key={dest.id} value={dest.name}>
                            {dest.name} Tour Package
                          </option>
                        ))}
                        <option value="Car Rental">
                          Car Rental (Innova / Urbania)
                        </option>
                        <option value="Tourist Bus">
                          Tourist Bus Charter
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600"
                    >
                      Journey Notes &amp; Preferences
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      placeholder="Share preferred travel dates, pickup city, hotel category, or coach seating needs..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    fullWidth
                    rightIcon={Send}
                  >
                    Request Free Travel Quote
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
