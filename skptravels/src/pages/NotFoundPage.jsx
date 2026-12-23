import { ArrowLeft, Compass, Sparkles } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export const NotFoundPage = ({ eyebrow, title, description }) => (
  <section className="relative bg-navy-950 pb-24 pt-40 text-white lg:pt-48">
    <div className="container-luxury">
      <div className="mx-auto max-w-3xl text-center">
        <Badge variant="outline" icon={Sparkles} className="mb-5">
          {eyebrow}
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-200">
          {description}
        </p>
      </div>

      <Card
        variant="navy"
        hoverable={false}
        className="mx-auto mt-12 max-w-2xl border-gold-400/25 bg-navy-900/75 p-8 text-center backdrop-blur-xl sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/35 bg-navy-800 text-gold-300">
          <Compass className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-white">
          Phase 1 Foundation Ready
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-navy-200">
          This route is pre-configured in React Router DOM with the shared SKP
          Travels navigation, footer, and design system. Full booking modules
          and interactive itineraries can be built here next.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="gold" size="md" leftIcon={ArrowLeft}>
            Return to Brand Showcase
          </Button>
        </div>
      </Card>
    </div>
  </section>
);
