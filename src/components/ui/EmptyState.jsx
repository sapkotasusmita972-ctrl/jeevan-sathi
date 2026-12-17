import { SearchX } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'No matches found',
  description = 'Try adjusting your filters or search criteria to discover more profiles.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="bg-white rounded-2xl border border-blush p-10 text-center max-w-md mx-auto my-8">
      <div className="w-14 h-14 rounded-full bg-blush-light text-burgundy flex items-center justify-center mx-auto mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">{title}</h3>
      <p className="text-sm text-charcoal-muted mb-6 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
