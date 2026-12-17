import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, User, MessageCircle, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Browse Profiles', to: '/matches' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Membership', to: '/membership' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blush">
      <div className="container-page flex items-center justify-between h-20">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-burgundy text-white flex items-center justify-center shadow-sm group-hover:bg-burgundy-dark transition">
            <Heart className="w-5 h-5 fill-gold text-gold" />
          </div>
          <div>
            <span className="font-serif text-2xl font-bold text-burgundy tracking-tight">
              Jeevansathi
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-dark -mt-1">
              Trusted Matrimony
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) =>
            item.to.includes('#') ? (
              <a
                key={item.label}
                href={item.to}
                className="text-sm font-medium text-charcoal hover:text-burgundy transition"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-burgundy font-semibold' : 'text-charcoal hover:text-burgundy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/messages"
                className="p-2.5 rounded-xl text-charcoal-muted hover:text-burgundy hover:bg-blush-light transition"
                title="Messages"
              >
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link to="/dashboard">
                <Button variant="subtle" size="sm">
                  <LayoutDashboard className="w-4 h-4" />
                  {user?.fullName?.split(' ')[0] || 'Dashboard'}
                </Button>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2.5 rounded-xl text-charcoal-muted hover:text-red-600 hover:bg-red-50 transition"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-xl text-charcoal hover:bg-blush-light"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-blush px-4 py-5 space-y-3">
          {NAV_LINKS.map((item) =>
            item.to.includes('#') ? (
              <a
                key={item.label}
                href={item.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-charcoal hover:text-burgundy"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-charcoal hover:text-burgundy"
              >
                {item.label}
              </NavLink>
            )
          )}
          <div className="pt-3 border-t border-blush flex flex-col gap-2.5">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                  <Button variant="subtle" className="w-full">
                    <User className="w-4 h-4" /> Dashboard
                  </Button>
                </Link>
                <Link to="/messages" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4" /> Messages
                  </Button>
                </Link>
                <Button variant="ghost" className="w-full text-red-600" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" /> Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Register Free
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
