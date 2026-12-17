import { ShieldCheck, Lock, HeartHandshake, Sparkles } from 'lucide-react';
import Card from '../ui/Card';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Verified Profiles',
    description:
      'Multi-step phone, email, and optional government ID screening ensures every member is authentic.',
  },
  {
    icon: Lock,
    title: 'Privacy & Security',
    description:
      'Granular controls let you decide who views your photographs, contact information, and family details.',
  },
  {
    icon: HeartHandshake,
    title: 'Genuine Connections',
    description:
      'Built exclusively for serious marriage seekers and supportive families—never casual swiping.',
  },
  {
    icon: Sparkles,
    title: 'Smart Match Recommendations',
    description:
      'Compatibility insights align education, career goals, lifestyle habits, and core family values.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Why Choose Jeevansathi
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-2">
            Crafted for Trust, Values & Compatibility
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-3">
            We combine traditional family sensibilities with modern privacy and intelligent
            matchmaking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} hover className="p-7 text-center">
                <div className="w-14 h-14 rounded-2xl bg-blush-light text-burgundy flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
