import { describe, it, expect } from 'vitest';
import { ResumeDataSchema } from '../lib/schema';
import { parseResumeWithAI } from '../lib/ai-service';

describe('Dossier Resume Parsing & Schema Validation', () => {
  it('validates a correct ResumeData object against Zod schema', () => {
    const sample = {
      personalInfo: {
        fullName: 'Jane Developer',
        headline: 'Full Stack Engineer',
        summary: 'Experienced software builder.',
        contactInfo: {
          email: 'jane@example.com',
          location: 'San Francisco, CA',
        },
      },
      skills: [
        { category: 'Frontend', skills: ['React', 'Next.js', 'TypeScript'] },
      ],
      experiences: [
        {
          id: 'exp1',
          company: 'Acme Corp',
          role: 'Senior Engineer',
          startDate: '2021',
          endDate: 'Present',
          isCurrent: true,
          achievements: ['Built responsive platform'],
        },
      ],
      projects: [],
      education: [],
      certifications: [],
    };

    const parsed = ResumeDataSchema.safeParse(sample);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.personalInfo.fullName).toBe('Jane Developer');
      expect(parsed.data.skills[0].skills).toContain('React');
    }
  });

  it('handles fallback heuristic parsing when raw text is supplied', async () => {
    const rawText = `
      John Doe
      john.doe@example.com | (555) 123-4567 | San Francisco, CA
      Senior Software Engineer
      
      SKILLS
      TypeScript, React, Next.js, Node.js, PostgreSQL, Docker
      
      EXPERIENCE
      TechCorp - Senior Engineer (2020 - Present)
      - Led cloud architecture shift
      - Mentored junior engineers
    `;

    const result = await parseResumeWithAI(rawText);

    expect(result.personalInfo.fullName).toBeTruthy();
    expect(result.personalInfo.contactInfo.email).toBe('john.doe@example.com');
    expect(result.skills.length).toBeGreaterThan(0);
    expect(result.experiences.length).toBeGreaterThan(0);
  });

  it('gracefully applies defaults to incomplete input', () => {
    const minimalInput = {
      personalInfo: {
        fullName: 'Minimal User',
        headline: 'Developer',
      },
    };

    const parsed = ResumeDataSchema.parse(minimalInput);
    expect(parsed.personalInfo.fullName).toBe('Minimal User');
    expect(parsed.skills).toEqual([]);
    expect(parsed.experiences).toEqual([]);
    expect(parsed.projects).toEqual([]);
  });
});
