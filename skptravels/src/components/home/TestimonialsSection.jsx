import { Quote, Star } from 'lucide-react';
import { testimonialsData } from '../../data/tamilNaduData';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

const getInitials = (name) =>
  name
    .split(' ')
    .filter((word) => word !== '&')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

export const TestimonialsSection = () => (
  <section id="customer-reviews" className="bg-ivory-200/75 py-20 lg:py-28">
    <div className="container-luxury">
      <SectionHeading
        eyebrow="Customer Reviews"
        title="Trusted by Families, Pilgrims & Corporates"
        subtitle="Stories from travellers who explored Ooty, Madurai, Rameswaram, Kanyakumari, and beyond with SKP Travels."
        align="center"
      />

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonialsData.map((review) => (
          <Card key={review.id} className="flex h-full flex-col p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>
              <Quote className="h-6 w-6 text-gold-400/50" />
            </div>

            <p className="mt-5 flex-1 text-sm leading-relaxed text-navy-700">
              “{review.quote}”
            </p>

            <div className="my-5 h-px w-full bg-navy-100" />

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-base font-bold text-gold-300">
                {getInitials(review.name)}
              </div>
              <div>
                <h3 className="font-sans text-sm font-bold text-navy-900">
                  {review.name}
                </h3>
                <p className="text-xs text-navy-500">
                  {review.city} • {review.trip}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
