'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ResumeData } from '@/lib/schema';
import { UploadDropzone } from '@/components/builder/UploadDropzone';
import { ProcessingState } from '@/components/builder/ProcessingState';
import { ResumeEditor } from '@/components/builder/ResumeEditor';
import { ThemeSelector } from '@/components/builder/ThemeSelector';
import { ThemeRenderer } from '@/components/themes/ThemeRenderer';
import { Sparkles, Download, Share2, ArrowLeft, RefreshCw, Check, Copy, ExternalLink, Globe, Monitor, Smartphone, Tablet } from 'lucide-react';

export default function BuilderPage() {
  const [step, setStep] = useState<'upload' | 'processing' | 'edit'>('upload');
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [theme, setTheme] = useState<string>('minimal');
  const [error, setError] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  // Upload or Text submit handler
  const handleFileProcess = async (file: File) => {
    setStep('processing');
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/parse', {
        method: 'POST',
        body: formData,
      });

      const responseText = await res.text();
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error('Could not parse server response. Please try another file or use the "Paste Resume Text" tab.');
      }

      if (!res.ok || !result?.success) {
        throw new Error(result?.error || 'Failed to parse resume file.');
      }

      setResumeData(result.data);
      setStep('edit');
    } catch (err: any) {
      setError(err?.message || 'An error occurred while parsing the resume.');
      setStep('upload');
    }
  };

  const handleTextProcess = async (rawText: string) => {
    setStep('processing');
    setError(null);

    try {
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText }),
      });

      const responseText = await res.text();
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error('Could not parse server response. Please try pasting resume text again.');
      }

      if (!res.ok || !result?.success) {
        throw new Error(result?.error || 'Failed to parse resume text.');
      }

      setResumeData(result.data);
      setStep('edit');
    } catch (err: any) {
      setError(err?.message || 'An error occurred while parsing resume text.');
      setStep('upload');
    }
  };

  // Publish to Database
  const handlePublish = async () => {
    if (!resumeData) return;
    setIsPublishing(true);

    try {
      const res = await fetch('/api/portfolios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: resumeData,
          theme,
        }),
      });

      const result = await res.json();

      if (result.success && result.portfolio?.url) {
        const fullUrl = `${window.location.origin}${result.portfolio.url}`;
        setPublishedUrl(fullUrl);
      } else {
        alert(result.error || 'Failed to publish portfolio.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error while publishing.');
    } finally {
      setIsPublishing(false);
    }
  };

  // Static HTML/ZIP Export
  const handleExportZip = async () => {
    if (!resumeData) return;
    setIsExporting(true);

    try {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: resumeData,
          theme,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate export zip.');

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resumeData.personalInfo.fullName.toLowerCase().replace(/\s+/g, '-') || 'portfolio'}-dossier.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
      alert('Error downloading static portfolio ZIP.');
    } finally {
      setIsExporting(false);
    }
  };

  const copyToClipboard = () => {
    if (publishedUrl) {
      navigator.clipboard.writeText(publishedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
              D
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">Dossier</span>
          </Link>

          {step === 'edit' && (
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">
              <Sparkles className="w-3 h-3" /> Live Editor Active
            </span>
          )}
        </div>

        {step === 'edit' && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (confirm('Start over with a new resume upload?')) {
                  setStep('upload');
                  setResumeData(null);
                  setPublishedUrl(null);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Start Over
            </button>

            <button
              onClick={handleExportZip}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              {isExporting ? 'Exporting...' : 'Export ZIP'}
            </button>

            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
            >
              <Globe className="w-3.5 h-3.5" />
              {isPublishing ? 'Publishing...' : 'Publish & Share'}
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {step === 'upload' && (
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="text-center space-y-3 mb-10">
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                Upload Your Resume
              </h1>
              <p className="text-slate-600 text-base max-w-lg mx-auto">
                Upload your PDF or DOCX resume, or paste raw text to instantly generate your portfolio.
              </p>
            </div>

            <UploadDropzone
              onFileSelect={handleFileProcess}
              onTextSubmit={handleTextProcess}
              isLoading={false}
              error={error}
            />
          </div>
        )}

        {step === 'processing' && (
          <div className="px-6 py-12">
            <ProcessingState />
          </div>
        )}

        {step === 'edit' && resumeData && (
          <div className="p-6 space-y-6">
            {/* Theme Selector Section */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
            </div>

            {/* Viewport controls for Live Preview */}
            <div className="flex items-center justify-between bg-white px-6 py-3 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Live Portfolio Preview & Content Editor
              </span>

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setPreviewViewport('desktop')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                    previewViewport === 'desktop' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                  title="Desktop View (1280px)"
                >
                  <Monitor className="w-4 h-4" /> Desktop
                </button>
                <button
                  onClick={() => setPreviewViewport('tablet')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                    previewViewport === 'tablet' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                  title="Tablet View (768px)"
                >
                  <Tablet className="w-4 h-4" /> Tablet
                </button>
                <button
                  onClick={() => setPreviewViewport('mobile')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                    previewViewport === 'mobile' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                  title="Mobile View (375px)"
                >
                  <Smartphone className="w-4 h-4" /> Mobile
                </button>
              </div>
            </div>

            {/* Split Screen Workspace: Form Editor (Left) & Theme Preview (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Form Editor */}
              <div className="lg:col-span-5 space-y-4">
                <ResumeEditor data={resumeData} onChange={setResumeData} />
              </div>

              {/* Theme Live Preview Container */}
              <div className="lg:col-span-7 flex justify-center">
                <div
                  className={`w-full transition-all duration-300 bg-white rounded-3xl border border-slate-300 shadow-xl overflow-hidden ${
                    previewViewport === 'mobile'
                      ? 'max-w-[375px]'
                      : previewViewport === 'tablet'
                      ? 'max-w-[768px]'
                      : 'max-w-full'
                  }`}
                >
                  <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                      <span className="ml-2 font-sans font-medium text-slate-700">Preview: {theme} theme</span>
                    </div>
                    <span>{previewViewport === 'mobile' ? '375px' : previewViewport === 'tablet' ? '768px' : 'Responsive'}</span>
                  </div>

                  <div className="max-h-[80vh] overflow-y-auto">
                    <ThemeRenderer data={resumeData} theme={theme} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Share / Published Modal */}
      {publishedUrl && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-slate-200 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-1">Portfolio Published Live!</h3>
              <p className="text-slate-500 text-sm">
                Your portfolio is now live and accessible at a permanent shareable link.
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-2 text-sm font-mono text-slate-800">
              <span className="truncate">{publishedUrl}</span>
              <button
                onClick={copyToClipboard}
                className="px-3 py-1.5 bg-slate-900 text-white font-sans text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors shrink-0 flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={publishedUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all inline-flex items-center justify-center gap-2"
              >
                Open Portfolio <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => setPublishedUrl(null)}
                className="py-3 px-5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
