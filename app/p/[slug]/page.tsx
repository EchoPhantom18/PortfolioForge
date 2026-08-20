import React from 'react';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ResumeDataSchema } from '@/lib/schema';
import { ThemeRenderer } from '@/components/themes/ThemeRenderer';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
  });

  if (!portfolio) {
    return {
      title: 'Portfolio Not Found — Dossier',
    };
  }

  return {
    title: `${portfolio.name} — ${portfolio.title}`,
    description: `Personal portfolio website for ${portfolio.name}, ${portfolio.title}. Powered by Dossier.`,
  };
}

export default async function PublicPortfolioPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
  });

  if (!portfolio) {
    notFound();
  }

  let resumeData;
  try {
    const rawJson = JSON.parse(portfolio.content);
    resumeData = ResumeDataSchema.parse(rawJson);
  } catch (err) {
    console.error('Error parsing stored portfolio content:', err);
    notFound();
  }

  return <ThemeRenderer data={resumeData} theme={portfolio.theme} />;
}
