import React from 'react';
import { Check } from 'lucide-react';
import { WizardStep } from '@/types';

interface StepIndicatorProps {
  steps: readonly WizardStep[];
  currentStep: number;
  className?: string;
}

export function StepIndicator({ steps, currentStep, className = '' }: StepIndicatorProps) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.id;
        const isCurrent = currentStep === step.id;
        const isUpcoming = currentStep < step.id;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCompleted
                    ? 'bg-purple-600 border-purple-600'
                    : isCurrent
                    ? 'bg-purple-100 border-purple-600'
                    : 'bg-gray-100 border-gray-300'
                }`}
              >
                {isCompleted ? (
                  <Check className="size-5 text-white" />
                ) : (
                  <span
                    className={`text-sm font-bold ${
                      isCurrent ? 'text-purple-600' : 'text-gray-400'
                    }`}
                  >
                    {step.id}
                  </span>
                )}
              </div>
              <div className="text-center mt-2">
                <p
                  className={`text-xs font-semibold ${
                    isCurrent ? 'text-purple-900' : 'text-muted-foreground'
                  }`}
                >
                  {step.name}
                </p>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 ${
                  isCompleted ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
