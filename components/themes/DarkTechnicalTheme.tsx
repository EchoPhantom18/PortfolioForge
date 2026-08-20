'use client';

import React from 'react';
import { ResumeData } from '@/lib/schema';
import { Mail, MapPin, Globe, ExternalLink, Terminal, Code, Cpu, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

interface ThemeProps {
  data: ResumeData;
  isExporting?: boolean;
}

export function DarkTechnicalTheme({ data }: ThemeProps) {
  const { personalInfo, skills, experiences, projects, education, certifications } = data;
  const { fullName, headline, summary, contactInfo, avatarUrl } = personalInfo;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-mono antialiased selection:bg-emerald-500 selection:text-slate-950 p-4 md:p-12 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Terminal Header */}
        <header className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Terminal Title Bar */}
          <div className="px-5 py-3 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="text-xs text-slate-400 font-mono ml-2">dossier://{fullName?.toLowerCase().replace(/\s+/g, '-') || 'user'}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>bash - 80x24</span>
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>STATUS: AVAILABLE FOR OPPORTUNITIES</span>
              </div>

              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight font-sans mb-2">
                  {fullName || 'Developer Name'}
                </h1>
                <p className="text-xl font-mono text-cyan-400 font-semibold">
                  &gt; {headline || 'Systems Architect & Developer'}
                </p>
              </div>

              {summary && (
                <p className="text-slate-300 font-sans text-base leading-relaxed border-l-2 border-emerald-500/50 pl-4 py-1">
                  {summary}
                </p>
              )}

              {/* Social Link Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {contactInfo?.email && (
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-emerald-400 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {contactInfo.email}
                  </a>
                )}
                {contactInfo?.location && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 border border-slate-700 text-slate-300 text-xs rounded-lg">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {contactInfo.location}
                  </span>
                )}
                {contactInfo?.github && (
                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-slate-300" />
                    GitHub
                  </a>
                )}
                {contactInfo?.linkedin && (
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 text-slate-300" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            {avatarUrl && (
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-xl border border-emerald-500/40 p-1 bg-slate-900 shrink-0">
                <img src={avatarUrl} alt={fullName} className="w-full h-full object-cover rounded-lg" />
              </div>
            )}
          </div>
        </header>

        {/* Skills Stack Matrix */}
        {skills && skills.length > 0 && (
          <section className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white font-sans uppercase tracking-wider">Tech Stack & Competencies</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((group, idx) => (
                <div key={idx} className="bg-slate-950/60 p-5 rounded-xl border border-slate-800/80">
                  <div className="text-xs text-cyan-400 font-mono uppercase tracking-wider mb-3">
                    // {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 bg-slate-900 text-emerald-300 text-xs rounded border border-emerald-500/20 font-mono"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Interactive Timeline */}
        {experiences && experiences.length > 0 && (
          <section className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 space-y-8">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <Code className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white font-sans uppercase tracking-wider">Engineering History</h2>
            </div>

            <div className="relative pl-6 md:pl-8 border-l-2 border-slate-800 space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-emerald-400 group-hover:bg-emerald-400 transition-colors"></div>

                  <div className="space-y-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                      <h3 className="text-lg font-bold text-white font-sans">{exp.role}</h3>
                      <span className="text-xs text-emerald-400 font-mono">
                        [{exp.startDate} :: {exp.isCurrent ? 'PRESENT' : exp.endDate}]
                      </span>
                    </div>

                    <div className="text-sm text-cyan-300 font-mono">
                      @ {exp.company} {exp.location ? `(${exp.location})` : ''}
                    </div>

                    {exp.description && (
                      <p className="text-slate-300 text-sm font-sans leading-relaxed pt-1">{exp.description}</p>
                    )}

                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="space-y-1.5 pt-2">
                        {exp.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-400 font-sans">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects Grid */}
        {projects && projects.length > 0 && (
          <section className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <Terminal className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white font-sans uppercase tracking-wider">Shipped Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-slate-950/70 p-6 rounded-xl border border-slate-800 hover:border-emerald-500/40 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white font-sans">{proj.title}</h3>
                      <div className="flex gap-2">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded border border-slate-700 text-emerald-400"
                            title="Live URL"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded border border-slate-700 text-slate-300"
                            title="Repo"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-300 text-xs font-sans leading-relaxed">{proj.description}</p>
                  </div>

                  {proj.tags && proj.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-900">
                      {proj.tags.map((t, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 bg-slate-900 text-cyan-400 text-[10px] rounded border border-slate-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
                Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="text-xs space-y-1">
                  <div className="font-bold text-slate-200">{edu.degree}</div>
                  <div className="text-cyan-400">{edu.institution}</div>
                  <div className="text-slate-500">{edu.startYear} – {edu.endYear}</div>
                </div>
              ))}
            </div>
          )}

          {certifications && certifications.length > 0 && (
            <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
                Certifications
              </h2>
              {certifications.map((cert) => (
                <div key={cert.id} className="text-xs space-y-1">
                  <div className="font-bold text-slate-200">{cert.title}</div>
                  <div className="text-emerald-400">{cert.issuer} ({cert.date})</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-600 font-mono py-4">
          <p>// System output for {fullName} | Powered by Dossier</p>
        </footer>
      </div>
    </div>
  );
}
