import { Link } from 'react-router-dom';
import { Check, Crown } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../../data/siteData';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

export default function MembershipPreview() {
  return (
    <section className="py-16 lg:py-24 bg-white border-y border-blush">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Membership Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-2">
            Choose the Right Plan for Your Journey
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-3">
            Start free or unlock priority visibility, verified contact details, and personalized
            matchmaking support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={`p-8 flex flex-col justify-between relative ${
                plan.popular ? 'border-2 border-burgundy shadow-elevated' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge variant="burgundy" className="px-3.5 py-1 shadow-sm">
                    <Crown className="w-3.5 h-3.5 text-gold" /> Most Popular
                  </Badge>
                </div>
              )}

              <div>
                <h3 className="font-serif text-2xl font-bold text-charcoal">{plan.name}</h3>
                <p className="text-xs text-charcoal-muted mt-1">{plan.tagline}</p>

                <div className="my-6 pb-6 border-b border-blush flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl font-bold text-burgundy">
                    {plan.monthlyPrice}
                  </span>
                  <span className="text-xs text-charcoal-muted">/ {plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/membership">
                <Button
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
