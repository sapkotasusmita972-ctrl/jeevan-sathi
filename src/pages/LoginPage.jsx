import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  useEffect(() => {
    if (!successOpen) return;
    const timer = setTimeout(() => {
      navigate(redirectTo, { replace: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, [successOpen, navigate, redirectTo]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    login({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
    });
    setSuccessOpen(true);
  };

  const fillDemo = () => {
    setForm({
      fullName: 'Siddharth Verma',
      email: 'siddharth@jeevansathi.demo',
      password: 'Password@123',
    });
    setErrors({});
  };

  return (
    <section className="py-14 lg:py-20 bg-ivory">
      <div className="container-page max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Editorial Panel */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-elevated min-h-[300px] hidden lg:flex flex-col justify-end p-8 text-white">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
              alt="Happy Indian couple"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/95 via-burgundy/60 to-charcoal/30" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 text-xs text-gold-light mb-3">
                <ShieldCheck className="w-4 h-4 text-gold" />
                Private & Verified Member Access
              </div>
              <h2 className="font-serif text-3xl font-bold text-white leading-snug mb-2">
                Welcome Back to Jeevansathi
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Continue conversations with compatible matches, review received interests, and
                manage your family preferences securely.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <Card className="lg:col-span-7 p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div>
                <h1 className="font-serif text-3xl font-bold text-charcoal">Member Login</h1>
                <p className="text-sm text-charcoal-muted mt-1">
                  Sign in to access your personalized matrimonial dashboard.
                </p>
              </div>
              <Button type="button" variant="subtle" size="sm" onClick={fillDemo}>
                Fill Demo Account
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <Input
                id="login-name"
                label="Full Name"
                placeholder="e.g. Siddharth Verma"
                icon={User}
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                error={errors.fullName}
              />

              <Input
                id="login-email"
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                icon={Mail}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-charcoal mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className={`w-full rounded-xl border bg-white pl-10 pr-11 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 transition focus:outline-none focus:ring-2 focus:ring-burgundy/25 ${
                      errors.password
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-stone-200 focus:border-burgundy'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-muted hover:text-burgundy"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Sign In to Jeevansathi
              </Button>
            </form>

            <div className="mt-7 pt-6 border-t border-blush text-center text-sm text-charcoal-muted">
              New to Jeevansathi?{' '}
              <Link
                to="/register"
                className="font-semibold text-burgundy hover:text-burgundy-dark underline underline-offset-4"
              >
                Create Your Profile Free
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* Green Success Popup */}
      {successOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm p-4">
          <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-8 max-w-md w-full text-center shadow-elevated">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4 shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-emerald-900 mb-2">
              Login Successfully! ❤️
            </h3>
            <p className="text-sm text-emerald-800">
              Welcome to Jeevansathi. Redirecting you to your dashboard...
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
