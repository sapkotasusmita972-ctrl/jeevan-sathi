import { Check } from 'lucide-react';

export const REGISTRATION_STEPS = [
  { id: 1, label: 'Basic Info' },
  { id: 2, label: 'Personal' },
  { id: 3, label: 'Education & Career' },
  { id: 4, label: 'Family' },
  { id: 5, label: 'Preferences' },
  { id: 6, label: 'Photos' },
];

export default function StepIndicator({ currentStep, onStepClick }) {
  const progress = Math.round(((currentStep - 1) / (REGISTRATION_STEPS.length - 1)) * 100);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between text-xs font-medium text-charcoal-muted mb-2">
        <span>
          Step {currentStep} of {REGISTRATION_STEPS.length}:{' '}
          <strong className="text-burgundy">{REGISTRATION_STEPS[currentStep - 1].label}</strong>
        </span>
        <span>{progress}% Complete</span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-blush rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-burgundy transition-all duration-300 rounded-full"
          style={{ width: `${Math.max(8, progress)}%` }}
        />
      </div>

      {/* Step Pills */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {REGISTRATION_STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          return (
            <button
              key={step.id}
              type="button"
              disabled={step.id > currentStep}
              onClick={() => step.id < currentStep && onStepClick(step.id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-medium border transition ${
                isActive
                  ? 'bg-burgundy text-white border-burgundy shadow-sm'
                  : isCompleted
                  ? 'bg-blush-light text-burgundy border-burgundy/30 hover:bg-blush cursor-pointer'
                  : 'bg-white text-charcoal-muted border-stone-200 opacity-70 cursor-not-allowed'
              }`}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full bg-black/10 flex items-center justify-center text-[10px]">
                  {step.id}
                </span>
              )}
              <span className="truncate">{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
