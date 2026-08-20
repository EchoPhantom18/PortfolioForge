'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Upload, Palette, Download, ShieldCheck, CheckCircle, Globe, Terminal, BookOpen } from 'lucide-react';
import { ThemeRenderer } from '@/components/themes/ThemeRenderer';
import { ResumeData } from '@/lib/schema';

const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Alexander Wright',
    headline: 'Principal Software Architect & Creative Developer',
    summary: 'Building high-throughput cloud infrastructure and reactive web applications with modern web technologies. Passionate about developer tools, system performance, and design systems.',
    avatarUrl: '',
    contactInfo: {
      email: 'alexander.wright@example.com',
      location: 'San Francisco, CA',
      linkedin: 'https://linkedin.com/in/example',
      github: 'https://github.com/example',
      website: 'https://alexwright.dev',
    },
  },
  skills: [
    {
      category: 'Core Stack',
      skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    },
    {
      category: 'Infrastructure & Tools',
      skills: ['Docker', 'AWS', 'Kubernetes', 'GraphQL', 'Prisma', 'Git'],
    },
  ],
  experiences: [
    {
      id: 'e1',
      company: 'Vanguard Systems',
      role: 'Principal Systems Architect',
      location: 'San Francisco, CA',
      startDate: '2022',
      endDate: 'Present',
      isCurrent: true,
      description: 'Overseeing cloud-native microservices architecture and core developer tooling.',
      achievements: [
        'Engineered event-driven streaming pipeline handling 2M daily events with <50ms latency.',
        'Led migration to Next.js App Router, boosting organic web traffic by 65%.',
      ],
    },
  ],
  projects: [
    {
      id: 'p1',
      title: 'HyperStream Engine',
      description: 'Distributed pub-sub broker built with TypeScript and WebSockets for low-latency state sync.',
      tags: ['TypeScript', 'WebSockets', 'Node.js'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/example',
      featured: true,
    },
  ],
  education: [
    {
      id: 'ed1',
      degree: 'B.S. in Computer Science',
      institution: 'Stanford University',
      location: 'Stanford, CA',
      startYear: '2016',
      endYear: '2020',
      fieldOfStudy: 'Computer Science',
      coursework: [],
    },
  ],
  certifications: [
    {
      id: 'c1',
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      url: 'https://aws.amazon.com',
    },
  ],
};

export default function LandingPage() {
  const [activeShowcaseTheme, setActiveShowcaseTheme] = useState<'minimal' | 'bold' | 'dark'>('minimal');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-blue-900/20 via-slate-950/60 to-slate-950 pointer-events-none blur-3xl"></div>

      {/* Header Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-blue-600/30">
            D
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-white">Dossier</span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:scale-[1.02]"
          >
            Build My Portfolio <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold text-blue-400">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>AI Resume-to-Portfolio Engine</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none">
          Turn Your Resume Into A <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
            Polished Portfolio Website
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed">
          Upload your PDF or DOCX resume. Dossier extracts your experiences, skills, and projects, and formats them into an accessible, responsive personal website.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/builder"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base rounded-2xl transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            <Upload className="w-5 h-5" /> Upload Your Resume
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> No coding required</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> 3 Professional themes</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Free static ZIP export</span>
        </div>
      </section>

      {/* Live Interactive Theme Showcase */}
      <section className="max-w-6xl mx-auto px-6 pb-28 relative z-10">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-1">Visual Theme Proof Showcase</h2>
              <p className="text-slate-400 text-sm">Click below to see live updates across all 3 curated templates.</p>
            </div>

            {/* Showcase Theme Buttons */}
            <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800 gap-1">
              <button
                onClick={() => setActiveShowcaseTheme('minimal')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                  activeShowcaseTheme === 'minimal' ? 'bg-stone-200 text-stone-900 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> Editorial Minimal
              </button>
              <button
                onClick={() => setActiveShowcaseTheme('bold')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                  activeShowcaseTheme === 'bold' ? 'bg-yellow-300 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Bold Creative
              </button>
              <button
                onClick={() => setActiveShowcaseTheme('dark')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                  activeShowcaseTheme === 'dark' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" /> Dark Technical
              </button>
            </div>
          </div>

          {/* Interactive Preview Canvas */}
          <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-[600px] overflow-y-auto bg-white">
            <ThemeRenderer data={sampleResumeData} theme={activeShowcaseTheme} />
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-28 border-t border-slate-900 pt-20">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Designed for Speed, Security & Control
          </h2>
          <p className="text-slate-400 text-base">
            Everything you need to turn static CV documents into interactive web portfolios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center font-bold">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Smart AI File Parsing</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Extracts work experience, tech skills, education, and bullet achievements from PDF or DOCX files automatically using Claude AI.
            </p>
          </div>

          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="w-12 h-12 bg-emerald-600/20 text-emerald-400 rounded-2xl flex items-center justify-center font-bold">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Inline Live Form Editor</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Never accept AI output verbatim. Modify text, add projects, update contact details, or reorder items with real-time live preview.
            </p>
          </div>

          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="w-12 h-12 bg-cyan-600/20 text-cyan-400 rounded-2xl flex items-center justify-center font-bold">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Export ZIP or Share Link</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Download a standalone static HTML/ZIP package to self-host anywhere or publish immediately to get a shareable URL.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-12 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-300 text-sm">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xs">D</div>
            Dossier AI Portfolio Builder
          </div>
          <p>© {new Date().getFullYear()} Dossier. Built with Next.js, Tailwind CSS, & Prisma.</p>
        </div>
      </footer>
    </div>
  );
}
