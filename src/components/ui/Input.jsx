export default function Input({
  label,
  error,
  id,
  className = '',
  icon: Icon,
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-charcoal mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        <input
          id={id}
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 transition focus:outline-none focus:ring-2 focus:ring-burgundy/25 ${
            Icon ? 'pl-10' : ''
          } ${error ? 'border-red-400 focus:border-red-500' : 'border-stone-200 focus:border-burgundy'} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
