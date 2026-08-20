'use client';

import React from 'react';
import { ResumeData } from '@/lib/schema';
import { MinimalEditorialTheme } from './MinimalEditorialTheme';
import { BoldCreativeTheme } from './BoldCreativeTheme';
import { DarkTechnicalTheme } from './DarkTechnicalTheme';

interface ThemeRendererProps {
  data: ResumeData;
  theme: string;
  isExporting?: boolean;
}

export function ThemeRenderer({ data, theme, isExporting }: ThemeRendererProps) {
  switch (theme) {
    case 'bold':
      return <BoldCreativeTheme data={data} isExporting={isExporting} />;
    case 'dark':
      return <DarkTechnicalTheme data={data} isExporting={isExporting} />;
    case 'minimal':
    default:
      return <MinimalEditorialTheme data={data} isExporting={isExporting} />;
  }
}
