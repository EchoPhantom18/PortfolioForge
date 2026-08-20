'use client';

import React from 'react';
import { Sparkles, Terminal, BookOpen, Check } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}

export function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  const themes = [
    {
      id: 'minimal',
      name: 'Minimal Editorial',
      description: 'Classic serif typography, clean whitespace, and subtle borders. Ideal for executives, writers, and designers.',
      icon: BookOpen,
      previewBg: 'bg-stone-50 border-stone-300 text-stone-900',
      badge: 'Editorial',
    },
    {
      id: 'bold',
      name: 'Bold Creative',
      description: 'Neo-brutalist design with high contrast, offset hard shadows, and energetic badge pills. Perfect for creators.',
      icon: Sparkles,
      previewBg: 'bg-amber-50 border-slate-900 text-slate-900',
      badge: 'Vibrant',
    },
    {
      id: 'dark',
      name: 'Dark Technical',
      description: 'Sleek dark glassmorphism layout with neon green & cyan accents. Engineered for developers, CTOs, and hackers.',
      icon: Terminal,
      previewBg: 'bg-[#090d16] border-slate-700 text-emerald-400',
      badge: 'Developer',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Choose Visual Theme</h3>
        <span className="text-xs text-slate-500 font-medium">3 Themes Available</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {themes.map((t) => {
          const Icon = t.icon;
          const isSelected = currentTheme === t.id;

          return (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              className={`p-5 rounded-2xl border-2 text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/20 shadow-md ring-2 ring-blue-600/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/50'
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className={`p-2 rounded-xl border ${t.previewBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {t.badge}
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 text-base mb-1">{t.name}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{t.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
