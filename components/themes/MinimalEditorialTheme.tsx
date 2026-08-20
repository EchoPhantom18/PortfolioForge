'use client';

import React from 'react';
import { ResumeData } from '@/lib/schema';
import { Mail, MapPin, Globe, ExternalLink, Calendar, BookOpen, Award } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

interface ThemeProps {
  data: ResumeData;
  isExporting?: boolean;
}

export function MinimalEditorialTheme({ data }: ThemeProps) {
  const { personalInfo, skills, experiences, projects, education, certifications } = data;
  const { fullName, headline, summary, contactInfo, avatarUrl } = personalInfo;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-serif antialiased selection:bg-stone-200">
      {/* Container */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Header / Hero */}
        <header className="mb-20 pb-12 border-b border-stone-300">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex-1">
              <span className="text-xs uppercase tracking-widest font-sans font-medium text-stone-500 mb-3 block">
                Personal Portfolio
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-stone-900 mb-3 font-serif">
                {fullName || 'Your Name'}
              </h1>
              <p className="text-xl md:text-2xl font-sans text-stone-600 font-light mb-6">
                {headline || 'Professional Title'}
              </p>

              {summary && (
                <p className="font-sans text-stone-700 leading-relaxed max-w-2xl text-base md:text-lg mb-8">
                  {summary}
                </p>
              )}

              {/* Social / Contact */}
              <div className="flex flex-wrap items-center gap-3 font-sans text-sm">
                {contactInfo?.email && (
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-stone-50 rounded-full hover:bg-stone-800 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {contactInfo.email}
                  </a>
                )}
                {contactInfo?.location && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-200/70 text-stone-700 rounded-full">
                    <MapPin className="w-3.5 h-3.5 text-stone-500" />
                    {contactInfo.location}
                  </span>
                )}
                {contactInfo?.linkedin && (
                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-200/70 text-stone-700 hover:bg-stone-300 rounded-full transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 text-stone-700" />
                    LinkedIn
                  </a>
                )}
                {contactInfo?.github && (
                  <a
                    href={contactInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-200/70 text-stone-700 hover:bg-stone-300 rounded-full transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-stone-700" />
                    GitHub
                  </a>
                )}
                {contactInfo?.website && (
                  <a
                    href={contactInfo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-200/70 text-stone-700 hover:bg-stone-300 rounded-full transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-stone-700" />
                    Website
                  </a>
                )}
              </div>
            </div>

            {avatarUrl && (
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-stone-200 shadow-sm shrink-0">
                <img src={avatarUrl} alt={fullName} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </header>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section className="mb-20 font-sans">
            <h2 className="text-2xl font-serif font-semibold text-stone-900 mb-8 pb-3 border-b border-stone-300">
              Areas of Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((group, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-stone-200 shadow-xs">
                  <h3 className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 bg-stone-100 text-stone-800 text-sm rounded-md font-medium border border-stone-200"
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

        {/* Experience */}
        {experiences && experiences.length > 0 && (
          <section className="mb-20 font-sans">
            <h2 className="text-2xl font-serif font-semibold text-stone-900 mb-8 pb-3 border-b border-stone-300">
              Work Experience
            </h2>
            <div className="space-y-12">
              {experiences.map((exp) => (
                <div key={exp.id} className="group relative">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-stone-700 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-medium text-stone-500 flex items-center gap-1 shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate}
                    </span>
                  </div>

                  <div className="text-base text-stone-600 font-serif italic mb-4">
                    {exp.company} {exp.location ? `• ${exp.location}` : ''}
                  </div>

                  {exp.description && (
                    <p className="text-stone-700 leading-relaxed mb-4">{exp.description}</p>
                  )}

                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-outside ml-5 space-y-2 text-stone-700 text-sm">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="mb-20 font-sans">
            <h2 className="text-2xl font-serif font-semibold text-stone-900 mb-8 pb-3 border-b border-stone-300">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white p-6 rounded-xl border border-stone-200 hover:border-stone-400 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-bold text-stone-900">{proj.title}</h3>
                      <div className="flex items-center gap-2">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 transition-colors"
                            title="Repository"
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-stone-600 text-sm mb-6 leading-relaxed">{proj.description}</p>
                  </div>

                  {proj.tags && proj.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone-100">
                      {proj.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-0.5 bg-stone-100 text-stone-700 text-xs rounded-md">
                          {tag}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans mb-16">
          {education && education.length > 0 && (
            <div>
              <h2 className="text-xl font-serif font-semibold text-stone-900 mb-6 pb-2 border-b border-stone-300 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-stone-700" />
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-stone-900">{edu.degree}</h3>
                    <div className="text-stone-600 text-sm">{edu.institution}</div>
                    <div className="text-stone-400 text-xs mt-1">
                      {edu.startYear} – {edu.endYear} {edu.location ? `• ${edu.location}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications && certifications.length > 0 && (
            <div>
              <h2 className="text-xl font-serif font-semibold text-stone-900 mb-6 pb-2 border-b border-stone-300 flex items-center gap-2">
                <Award className="w-5 h-5 text-stone-700" />
                Certifications
              </h2>
              <div className="space-y-6">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <h3 className="font-bold text-stone-900">{cert.title}</h3>
                    <div className="text-stone-600 text-sm">{cert.issuer} {cert.date ? `(${cert.date})` : ''}</div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 mt-1"
                      >
                        Verify Credential <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="pt-12 border-t border-stone-300 text-center font-sans text-sm text-stone-500">
          <p>© {new Date().getFullYear()} {fullName}. Built with Dossier AI Portfolio Builder.</p>
        </footer>
      </div>
    </div>
  );
}
