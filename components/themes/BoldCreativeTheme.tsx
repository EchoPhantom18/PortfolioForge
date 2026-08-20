'use client';

import React from 'react';
import { ResumeData } from '@/lib/schema';
import { Mail, MapPin, Globe, ExternalLink, Sparkles, Briefcase, GraduationCap, Award, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

interface ThemeProps {
  data: ResumeData;
  isExporting?: boolean;
}

export function BoldCreativeTheme({ data }: ThemeProps) {
  const { personalInfo, skills, experiences, projects, education, certifications } = data;
  const { fullName, headline, summary, contactInfo, avatarUrl } = personalInfo;

  return (
    <div className="min-h-screen bg-amber-50/50 text-slate-900 font-sans antialiased selection:bg-yellow-300 selection:text-slate-950 p-4 md:p-12">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero Card */}
        <header className="bg-white border-3 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-300 rounded-full border-3 border-slate-900 opacity-50 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-start justify-between gap-8 relative z-10">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-300 text-slate-900 font-extrabold text-xs uppercase tracking-wider rounded-full border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                <Sparkles className="w-4 h-4 fill-slate-900" />
                Creative Portfolio
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-950 leading-tight">
                {fullName || 'Your Name'}
              </h1>

              <p className="text-xl md:text-2xl font-bold text-blue-600">
                {headline || 'Creative Technologist'}
              </p>

              {summary && (
                <p className="text-slate-700 text-base md:text-lg font-medium leading-relaxed pt-2">
                  {summary}
                </p>
              )}

              {/* Contact Pills */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                {contactInfo?.email && (
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    {contactInfo.email}
                  </a>
                )}
                {contactInfo?.location && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 font-bold text-sm text-slate-800 rounded-xl border-2 border-slate-900">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    {contactInfo.location}
                  </span>
                )}
                {contactInfo?.github && (
                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-white text-slate-900 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-300 transition-colors"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
                {contactInfo?.linkedin && (
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-white text-slate-900 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-300 transition-colors"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                )}
                {contactInfo?.website && (
                  <a
                    href={contactInfo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-white text-slate-900 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-300 transition-colors"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {avatarUrl && (
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-3xl border-3 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden shrink-0 bg-yellow-300">
                <img src={avatarUrl} alt={fullName} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </header>

        {/* Skills Section */}
        {skills && skills.length > 0 && (
          <section className="bg-white border-3 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-yellow-300 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                <Code2 className="w-6 h-6 text-slate-900" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Superpowers & Tech Stack</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((group, idx) => (
                <div key={idx} className="p-5 bg-amber-50/60 rounded-2xl border-2 border-slate-900">
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-700 mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3.5 py-1.5 bg-white text-slate-900 font-bold text-sm rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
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

        {/* Experience Section */}
        {experiences && experiences.length > 0 && (
          <section className="bg-white border-3 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-400 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-white">
                <Briefcase className="w-6 h-6 fill-white" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Work Experience</h2>
            </div>

            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900">{exp.role}</h3>
                      <div className="text-lg font-bold text-blue-600">
                        {exp.company} {exp.location ? `• ${exp.location}` : ''}
                      </div>
                    </div>
                    <span className="px-4 py-1.5 bg-yellow-300 font-extrabold text-xs text-slate-950 rounded-full border-2 border-slate-900 self-start md:self-auto">
                      {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate}
                    </span>
                  </div>

                  {exp.description && (
                    <p className="text-slate-700 font-medium leading-relaxed">{exp.description}</p>
                  )}

                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="space-y-2 pt-2">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                          <span className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0"></span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects */}
        {projects && projects.length > 0 && (
          <section className="bg-white border-3 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-emerald-400 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-slate-900">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Featured Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-6 bg-emerald-50/50 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl font-extrabold text-slate-900">{proj.title}</h3>
                      <div className="flex gap-2">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 bg-yellow-300 hover:bg-yellow-400 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4 text-slate-900" />
                          </a>
                        )}
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 bg-white hover:bg-slate-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                            title="GitHub"
                          >
                            <GithubIcon className="w-4 h-4 text-slate-900" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-700 text-sm font-medium leading-relaxed">{proj.description}</p>
                  </div>

                  {proj.tags && proj.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-slate-900/10">
                      {proj.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 bg-white font-extrabold text-xs text-slate-800 rounded-lg border-2 border-slate-900"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <div className="bg-white border-3 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-400 rounded-xl border-2 border-slate-900">
                  <GraduationCap className="w-5 h-5 text-slate-950" />
                </div>
                <h2 className="text-2xl font-black text-slate-900">Education</h2>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="p-4 bg-slate-50 rounded-xl border-2 border-slate-900">
                    <h3 className="font-extrabold text-slate-900">{edu.degree}</h3>
                    <div className="text-slate-700 text-sm font-bold">{edu.institution}</div>
                    <div className="text-slate-500 text-xs font-semibold mt-1">
                      {edu.startYear} – {edu.endYear}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications && certifications.length > 0 && (
            <div className="bg-white border-3 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-400 rounded-xl border-2 border-slate-900">
                  <Award className="w-5 h-5 text-slate-950" />
                </div>
                <h2 className="text-2xl font-black text-slate-900">Certifications</h2>
              </div>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-4 bg-slate-50 rounded-xl border-2 border-slate-900">
                    <h3 className="font-extrabold text-slate-900">{cert.title}</h3>
                    <div className="text-slate-700 text-sm font-bold">{cert.issuer}</div>
                    <div className="text-slate-500 text-xs font-semibold mt-1">{cert.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center font-bold text-slate-600 text-sm py-4">
          <p>© {new Date().getFullYear()} {fullName}. Created with Dossier.</p>
        </footer>
      </div>
    </div>
  );
}
