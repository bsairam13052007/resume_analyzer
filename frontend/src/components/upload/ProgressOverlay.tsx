import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface ProgressOverlayProps {
  isLoading: boolean;
}

const STEPS = [
  'Uploading resume...',
  'Extracting resume information...',
  'Analyzing candidate skills...',
  'Loading target job requirements...',
  'Comparing candidate profile against role...',
  'Calculating transparent eligibility score...',
  'Generating career recommendations...',
];

export const ProgressOverlay: React.FC<ProgressOverlayProps> = ({ isLoading }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setCurrentStep(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-100 text-center space-y-6">
        <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">Analyzing Your Profile</h3>
          <p className="text-xs text-slate-500 font-medium">Please wait while AI calculates your match eligibility</p>
        </div>

        <div className="space-y-2.5 text-left bg-slate-50 p-4 rounded-2xl border border-slate-100">
          {STEPS.map((stepText, idx) => {
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div key={idx} className="flex items-center space-x-3 text-xs">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-brand-600 animate-spin flex-shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-200 flex-shrink-0" />
                )}
                <span className={`font-medium ${isCurrent ? 'text-brand-700 font-semibold' : isDone ? 'text-slate-700 line-through opacity-75' : 'text-slate-400'}`}>
                  {stepText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
