'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Sparkles, FileText, Cpu, Layout } from 'lucide-react';

export function ProcessingState() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Reading and parsing file text content...', icon: FileText },
    { label: 'Extracting key experience, projects, and skills...', icon: Cpu },
    { label: 'Architecting executive summary and layout schema...', icon: Sparkles },
    { label: 'Rendering responsive portfolio themes...', icon: Layout },
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 1200);
    const timer2 = setTimeout(() => setCurrentStep(2), 2500);
    const timer3 = setTimeout(() => setCurrentStep(3), 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-center space-y-8 my-12">
      {/* Animated Spinner */}
      <div className="relative w-20 h-20 mx-auto">
        <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-pulse"></div>
        <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-blue-600">
          <Sparkles className="w-8 h-8" />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-black text-slate-900 mb-2">Generating Your Portfolio</h3>
        <p className="text-slate-500 text-sm">Extracting structured insights and polishing layout...</p>
      </div>

      {/* Progress Steps */}
      <div className="space-y-4 text-left border-t border-slate-100 pt-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div key={idx} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  isDone
                    ? 'bg-emerald-100 text-emerald-600'
                    : isCurrent
                    ? 'bg-blue-600 text-white animate-pulse'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span
                className={`text-sm font-medium transition-colors ${
                  isDone ? 'text-slate-800' : isCurrent ? 'text-blue-600 font-bold' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
