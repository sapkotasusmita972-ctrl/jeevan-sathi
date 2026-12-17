import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1800&q=85"
        alt="Happy couple celebrating together"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Refined Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-burgundy-dark/70 to-charcoal/35" />

      <div className="container-page relative z-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-medium mb-6">
            <ShieldCheck className="w-4 h-4 text-gold" />
            Trusted by 120,000+ Families Across India & Worldwide
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] mb-5">
            Find Your Perfect Life Partner.
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
            Discover meaningful connections and begin your beautiful journey together.
            Thoughtful matchmaking rooted in shared values, family trust, and lasting compatibility.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/register">
              <Button variant="secondary" size="lg" className="font-semibold">
                <Sparkles className="w-4 h-4" />
                Create Your Profile
              </Button>
            </Link>
            <Link to="/matches">
              <Button
                variant="outline"
                size="lg"
                className="border-white/70 text-white hover:bg-white hover:text-burgundy"
              >
                Explore Matches
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Subtle Trust Metrics */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">100%</p>
              <p className="text-xs text-white/75 mt-0.5">ID Verified Profiles</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">45K+</p>
              <p className="text-xs text-white/75 mt-0.5">Happy Marriages</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">24/7</p>
              <p className="text-xs text-white/75 mt-0.5">Privacy Protection</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
