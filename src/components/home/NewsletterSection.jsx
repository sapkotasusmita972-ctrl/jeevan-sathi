import { useState } from 'react';
import { MailCheck } from 'lucide-react';
import Button from '../ui/Button';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-16 bg-burgundy text-white">
      <div className="container-page max-w-4xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
          Stay Informed
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
          Relationship Insights & Matchmaking Updates
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto mb-8">
          Receive curated advice for families, success stories, and platform updates—sent
          thoughtfully once a month.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2.5 bg-white/15 border border-gold/40 px-6 py-3.5 rounded-xl text-sm text-gold-light">
            <MailCheck className="w-5 h-5 text-gold" />
            Thank you for subscribing to Jeevansathi’s monthly journal.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-xl bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <Button type="submit" variant="secondary" className="w-full sm:w-auto shrink-0 py-3">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
