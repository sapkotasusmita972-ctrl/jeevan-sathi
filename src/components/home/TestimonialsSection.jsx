import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/siteData';
import Card from '../ui/Card';

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Words from Families
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-2">
            Trusted by Parents & Professionals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item) => (
            <Card key={item.id} className="p-7 flex flex-col justify-between">
              <div>
                <Quote className="w-8 h-8 text-gold/60 mb-4" />
                <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
                  “{item.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-blush">
                <p className="font-serif font-semibold text-charcoal">{item.name}</p>
                <p className="text-xs text-burgundy mt-0.5">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
