import { useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles } from 'lucide-react';
import { specialOffersData } from '../../data/tamilNaduData';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

export const SpecialOffersSection = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, code) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <section
      id="special-offers"
      className="relative overflow-hidden bg-navy-900 py-20 text-white lg:py-28"
    >
      <div className="gold-hairline absolute inset-x-0 top-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-luxury relative z-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Special Offers"
            title="Exclusive Privileges & Seasonal Savings"
            subtitle="Take advantage of limited-period fares on hill-station getaways, senior-friendly temple trails, and group tourist coach charters."
            dark
          />
          <Button to="/offers" variant="gold" size="md" rightIcon={ArrowRight}>
            View All Offers &amp; Rewards
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {specialOffersData.map((offer) => {
            const isCopied = copiedId === offer.id;
            return (
              <Card
                key={offer.id}
                variant="navy"
                className="flex h-full flex-col border-gold-400/25 bg-navy-950/80 p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline" icon={Sparkles}>
                    {offer.badge}
                  </Badge>
                  <span className="rounded-lg bg-gold-400 px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-navy-950">
                    {offer.discount}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  {offer.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-200">
                  {offer.description}
                </p>

                <div className="mt-6 rounded-xl border border-dashed border-gold-400/45 bg-navy-900/90 p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-300">
                        Promo Code
                      </span>
                      <span className="font-mono text-sm font-bold tracking-wider text-gold-300">
                        {offer.code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(offer.id, offer.code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-navy-800 px-3.5 py-1.5 text-xs font-semibold text-gold-200 transition-colors hover:bg-gold-400 hover:text-navy-950"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-navy-400">
                  {offer.validity}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
