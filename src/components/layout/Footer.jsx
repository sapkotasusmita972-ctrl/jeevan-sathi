import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/90 pt-16 pb-8 border-t border-gold/20">
      <div className="container-page grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-full bg-burgundy flex items-center justify-center">
              <Heart className="w-4 h-4 fill-gold text-gold" />
            </div>
            <span className="font-serif text-2xl font-bold text-white">Jeevansathi</span>
          </Link>
          <p className="text-sm text-white/70 leading-relaxed mb-4">
            A dignified, privacy-first matrimonial platform bringing together individuals and
            families seeking lifelong companionship rooted in trust and shared values.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-gold-light bg-white/5 px-3 py-1.5 rounded-full border border-gold/20">
            <ShieldCheck className="w-4 h-4 text-gold" />
            100% Verified & Privacy Protected
          </div>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>
              <Link to="/" className="hover:text-gold transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/matches" className="hover:text-gold transition">
                Browse Profiles
              </Link>
            </li>
            <li>
              <Link to="/membership" className="hover:text-gold transition">
                Membership Plans
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-gold transition">
                Create Your Profile
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white mb-4">Trust & Support</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>
              <a href="/#how-it-works" className="hover:text-gold transition">
                How It Works
              </a>
            </li>
            <li>
              <a href="/#about" className="hover:text-gold transition">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="/#faq" className="hover:text-gold transition">
                Safety & Privacy FAQ
              </a>
            </li>
            <li>
              <Link to="/login" className="hover:text-gold transition">
                Member Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-semibold text-white mb-4">Contact Concierge</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              concierge@jeevansathi.in
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              +91 22 4890 1200
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Bandra Kurla Complex, Mumbai, Maharashtra
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <p>© {new Date().getFullYear()} Jeevansathi Matrimony. All rights reserved.</p>
        <p>Designed with care for meaningful lifelong partnerships.</p>
      </div>
    </footer>
  );
}
