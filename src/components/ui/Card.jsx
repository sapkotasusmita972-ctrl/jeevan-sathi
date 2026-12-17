export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-blush/80 shadow-card ${
        hover ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
