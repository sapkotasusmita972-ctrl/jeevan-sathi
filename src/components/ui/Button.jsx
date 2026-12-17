export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-burgundy/30 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-burgundy text-white hover:bg-burgundy-dark shadow-sm hover:shadow-md',
    secondary:
      'bg-gold text-white hover:bg-gold-dark shadow-sm hover:shadow-md',
    outline:
      'border border-burgundy text-burgundy bg-transparent hover:bg-blush-light',
    ghost: 'text-charcoal hover:bg-blush/60',
    subtle: 'bg-blush text-burgundy hover:bg-blush/80',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
