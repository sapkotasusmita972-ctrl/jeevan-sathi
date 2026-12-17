import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Crown, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/siteData';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const COMPARISON_ROWS = [
  { feature: 'Create Detailed Matrimonial Profile', free: true, premium: true, elite: true },
  { feature: 'Browse Verified Profiles & Filters', free: true, premium: true, elite: true },
  { feature: 'Monthly Marriage Interests', free: '10 / mo', premium: 'Unlimited', elite: 'Unlimited' },
  { feature: 'Direct Messaging & Chat', free: false, premium: true, elite: true },
  { feature: 'View Verified Phone & Email Contacts', free: false, premium: true, elite: true },
  { feature: 'See Who Viewed Your Profile', free: false, premium: true, elite: true },
  { feature: 'Dedicated Relationship Advisor', free: false, premium: false, elite: true },
  { feature: 'Family Meeting Coordination', free: false, premium: false, elite: true },
];

export default function MembershipPage() {
  const { user, isAuthenticated, upgradeMembership } = useAuth();
  const navigate = useNavigate();

  const [billing, setBilling] = useState('annual');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [upgraded, setUpgraded] = useState(false);

  const handleSelectPlan = (plan) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/membership' } });
      return;
    }
    setSelectedPlan(plan);
    setUpgraded(false);
  };

  const handleConfirmUpgrade = () => {
    if (!selectedPlan) return;
    const shortName = selectedPlan.name.replace(' Membership', '');
    upgradeMembership(shortName);
    setUpgraded(true);
    setTimeout(() => {
      setSelectedPlan(null);
      setUpgraded(false);
    }, 1600);
  };

  return (
    <section className="py-12 lg:py-16 bg-ivory">
      <div className="container-page">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            <Sparkles className="w-3.5 h-3.5" /> Thoughtful Matchmaking Plans
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal mt-2">
            Membership Plans
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted mt-3">
            Invest in a trusted, privacy-first experience designed to help you and your family
            connect with genuine life partners.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white border border-blush rounded-full p-1 mt-7 shadow-sm">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition ${
                billing === 'monthly'
                  ? 'bg-burgundy text-white'
                  : 'text-charcoal-muted hover:text-burgundy'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition inline-flex items-center gap-1.5 ${
                billing === 'annual'
                  ? 'bg-burgundy text-white'
                  : 'text-charcoal-muted hover:text-burgundy'
              }`}
            >
              Annual Billing
              <span className="px-2 py-0.5 rounded-full bg-gold/20 text-gold-dark text-[10px] font-semibold">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Subscription Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch mb-16">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const shortName = plan.name.replace(' Membership', '');
            const isCurrent = isAuthenticated && user?.membership === shortName;

            return (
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
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif text-2xl font-bold text-charcoal">{plan.name}</h2>
                    {isCurrent && <Badge variant="success">Current Plan</Badge>}
                  </div>
                  <p className="text-xs text-charcoal-muted mt-1">{plan.tagline}</p>

                  <div className="my-6 pb-6 border-b border-blush flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-bold text-burgundy">{price}</span>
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

                <Button
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                  disabled={isCurrent}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isCurrent ? 'Active Membership' : plan.cta}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Comparison Table */}
        <Card className="overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-blush flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl font-bold text-charcoal">
                Compare Plan Benefits
              </h2>
              <p className="text-xs text-charcoal-muted mt-1">
                Every tier includes our strict privacy protection and profile verification.
              </p>
            </div>
            <Badge variant="blush">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Secure Payments
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-ivory border-b border-blush text-xs uppercase tracking-wider text-charcoal-muted">
                <tr>
                  <th className="py-4 px-6 font-semibold">Feature</th>
                  <th className="py-4 px-6 font-semibold text-center">Free</th>
                  <th className="py-4 px-6 font-semibold text-center text-burgundy">Premium</th>
                  <th className="py-4 px-6 font-semibold text-center">Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blush/60">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-ivory/50">
                    <td className="py-3.5 px-6 font-medium text-charcoal">{row.feature}</td>
                    {['free', 'premium', 'elite'].map((tier) => {
                      const val = row[tier];
                      return (
                        <td key={tier} className="py-3.5 px-6 text-center">
                          {val === true ? (
                            <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                          ) : val === false ? (
                            <span className="text-charcoal-muted/40">—</span>
                          ) : (
                            <span className="text-xs font-semibold text-burgundy">{val}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Upgrade Confirmation Modal */}
      <Modal
        isOpen={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        title={upgraded ? 'Membership Activated!' : `Confirm ${selectedPlan?.name || ''}`}
      >
        {upgraded ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="font-serif text-xl font-bold text-emerald-900 mb-1">
              Welcome to {selectedPlan?.name}!
            </p>
            <p className="text-xs text-charcoal-muted">
              Your new benefits are now active on your Jeevansathi account.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-ivory border border-blush flex items-center justify-between">
              <div>
                <p className="font-serif font-semibold text-charcoal">{selectedPlan?.name}</p>
                <p className="text-xs text-charcoal-muted capitalize">{billing} billing</p>
              </div>
              <span className="font-serif text-2xl font-bold text-burgundy">
                {billing === 'annual' ? selectedPlan?.annualPrice : selectedPlan?.monthlyPrice}
              </span>
            </div>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              This is a simulated checkout for demonstration. Clicking confirm will immediately
              activate this plan on your profile.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setSelectedPlan(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleConfirmUpgrade}>
                Confirm Activation
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
