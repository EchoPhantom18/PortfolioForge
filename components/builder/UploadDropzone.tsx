'use client';

import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, FileType, ArrowRight } from 'lucide-react';

interface UploadDropzoneProps {
  onFileSelect: (file: File) => void;
  onTextSubmit: (text: string) => void;
  isLoading: boolean;
  error?: string | null;
}

export function UploadDropzone({ onFileSelect, onTextSubmit, isLoading, error }: UploadDropzoneProps) {
  const [activeMode, setActiveMode] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      onFileSelect(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pastedText.trim().length >= 20) {
      onTextSubmit(pastedText);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Mode Switcher Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl max-w-md mx-auto">
        <button
          onClick={() => setActiveMode('upload')}
          className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all ${
            activeMode === 'upload'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📁 Upload File (PDF / DOCX)
        </button>
        <button
          onClick={() => setActiveMode('paste')}
          className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all ${
            activeMode === 'paste'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📝 Paste Resume Text
        </button>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl flex items-center gap-3 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Upload Drop Zone Mode */}
      {activeMode === 'upload' ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-3xl p-10 text-center cursor-pointer transition-all ${
            isDragOver
              ? 'border-blue-600 bg-blue-50/50 scale-[1.01]'
              : 'border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50/50'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
          />

          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-100 shadow-sm">
            <Upload className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-1">
            Drag and drop your resume file here
          </h3>

          <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">
            Supports <strong className="text-slate-700 font-semibold">PDF</strong> and{' '}
            <strong className="text-slate-700 font-semibold">DOCX</strong> formats up to 10MB.
          </p>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-all shadow-sm">
            Browse Files
          </div>
        </div>
      ) : (
        /* Text Paste Fallback Mode */
        <form onSubmit={handleTextSubmit} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Paste Resume Content
            </label>
            <textarea
              rows={8}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste your work experience, education, skills, and contact info here..."
              className="w-full p-4 border border-slate-200 rounded-2xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50/50"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={pastedText.trim().length < 20 || isLoading}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all shadow-sm"
            >
              Generate Portfolio <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Feature Badges */}
      <div className="grid grid-cols-3 gap-3 text-center pt-2">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-medium text-slate-600">
          🔒 Private & Confidential
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-medium text-slate-600">
          ⚡ Instant AI Extraction
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-medium text-slate-600">
          🎨 3 Themes Included
        </div>
      </div>
    </div>
  );
}
