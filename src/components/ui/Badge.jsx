export default function Badge({ children, variant = 'blush', className = '' }) {
  const variants = {
    blush: 'bg-blush text-burgundy',
    gold: 'bg-gold/15 text-gold-dark border border-gold/30',
    burgundy: 'bg-burgundy text-white',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    neutral: 'bg-ivory-dark text-charcoal-muted',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
