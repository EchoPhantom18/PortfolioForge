import { z } from 'zod';

export const ContactInfoSchema = z.object({
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  location: z.string().optional().or(z.literal('')),
  linkedin: z.string().optional().or(z.literal('')),
  github: z.string().optional().or(z.literal('')),
  twitter: z.string().optional().or(z.literal('')),
  website: z.string().optional().or(z.literal('')),
});

export const PersonalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  headline: z.string().min(1, 'Headline/title is required'),
  summary: z.string().default(''),
  avatarUrl: z.string().optional().or(z.literal('')),
  contactInfo: ContactInfoSchema.default({}),
});

export const ExperienceItemSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  company: z.string().min(1, 'Company name is required'),
  role: z.string().min(1, 'Role title is required'),
  location: z.string().optional().default(''),
  startDate: z.string().optional().default(''),
  endDate: z.string().optional().default(''),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().optional().default(''),
  achievements: z.array(z.string()).optional().default([]),
});

export const ProjectItemSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  title: z.string().min(1, 'Project title is required'),
  description: z.string().min(1, 'Project description is required'),
  tags: z.array(z.string()).optional().default([]),
  liveUrl: z.string().optional().or(z.literal('')),
  repoUrl: z.string().optional().or(z.literal('')),
  featured: z.boolean().optional().default(false),
});

export const EducationItemSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  degree: z.string().min(1, 'Degree is required'),
  institution: z.string().min(1, 'Institution is required'),
  location: z.string().optional().default(''),
  startYear: z.string().optional().default(''),
  endYear: z.string().optional().default(''),
  fieldOfStudy: z.string().optional().default(''),
  coursework: z.array(z.string()).optional().default([]),
});

export const CertificationItemSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  title: z.string().min(1, 'Certification title is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  date: z.string().optional().default(''),
  url: z.string().optional().or(z.literal('')),
});

export const SkillCategorySchema = z.object({
  category: z.string(),
  skills: z.array(z.string()),
});

export const ResumeDataSchema = z.object({
  personalInfo: PersonalInfoSchema,
  skills: z.array(SkillCategorySchema).default([]),
  experiences: z.array(ExperienceItemSchema).default([]),
  projects: z.array(ProjectItemSchema).default([]),
  education: z.array(EducationItemSchema).default([]),
  certifications: z.array(CertificationItemSchema).default([]),
});

export type ContactInfo = z.infer<typeof ContactInfoSchema>;
export type PersonalInfo = z.infer<typeof PersonalInfoSchema>;
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type EducationItem = z.infer<typeof EducationItemSchema>;
export type CertificationItem = z.infer<typeof CertificationItemSchema>;
export type SkillCategory = z.infer<typeof SkillCategorySchema>;
export type ResumeData = z.infer<typeof ResumeDataSchema>;
