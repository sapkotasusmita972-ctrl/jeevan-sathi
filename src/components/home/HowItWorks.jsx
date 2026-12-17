import { UserPlus, Compass, MessageSquareHeart } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Your Profile',
    description:
      'Share your background, family values, career aspirations, and partner preferences in a guided, privacy-first setup.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Discover Compatible Matches',
    description:
      'Explore verified profiles tailored to your lifestyle, education, location, and cultural compatibility.',
  },
  {
    number: '03',
    icon: MessageSquareHeart,
    title: 'Connect & Communicate',
    description:
      'Express interest with dignity, converse securely with prospective partners and families, and take the next step.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white border-y border-blush">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Simple & Dignified
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-2">
            How Jeevansathi Works
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-3">
            Three thoughtful steps designed to help you and your family find a truly compatible
            life partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative bg-ivory rounded-2xl p-8 border border-blush/80 hover:shadow-card transition-all duration-300"
              >
                <span className="font-serif text-5xl font-bold text-gold/25 absolute top-5 right-6">
                  {step.number}
                </span>
                <div className="w-12 h-12 rounded-xl bg-burgundy text-white flex items-center justify-center mb-6 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
