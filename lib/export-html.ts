import JSZip from 'jszip';
import { ResumeData } from './schema';

export function generateStaticHTML(data: ResumeData, theme: string = 'minimal'): string {
  const { personalInfo, skills, experiences, projects, education, certifications } = data;
  const { fullName, headline, summary, contactInfo, avatarUrl } = personalInfo;

  let themeStyles = '';

  if (theme === 'bold') {
    themeStyles = `
      :root {
        --bg-main: #fafaf9;
        --card-bg: #ffffff;
        --text-primary: #09090b;
        --text-secondary: #52525b;
        --accent: #2563eb;
        --accent-bg: #eff6ff;
        --border-color: #18181b;
        --shadow-style: 4px 4px 0px #18181b;
        --font-heading: 'Plus Jakarta Sans', sans-serif;
        --font-body: 'Plus Jakarta Sans', sans-serif;
      }
      .card-box {
        border: 2px solid var(--border-color);
        box-shadow: var(--shadow-style);
        border-radius: 12px;
      }
      .badge-pill {
        border: 1.5px solid var(--border-color);
        box-shadow: 2px 2px 0px #18181b;
      }
    `;
  } else if (theme === 'dark') {
    themeStyles = `
      :root {
        --bg-main: #090d16;
        --card-bg: rgba(17, 24, 39, 0.7);
        --text-primary: #f9fafb;
        --text-secondary: #9ca3af;
        --accent: #10b981;
        --accent-bg: rgba(16, 185, 129, 0.1);
        --border-color: rgba(255, 255, 255, 0.1);
        --shadow-style: 0 10px 30px rgba(0,0,0,0.5);
        --font-heading: 'Fira Code', monospace;
        --font-body: 'Inter', sans-serif;
      }
      .card-box {
        border: 1px solid var(--border-color);
        backdrop-filter: blur(12px);
        border-radius: 16px;
      }
      .badge-pill {
        border: 1px solid rgba(16, 185, 129, 0.3);
      }
    `;
  } else {
    // Minimal Editorial Theme
    themeStyles = `
      :root {
        --bg-main: #ffffff;
        --card-bg: #fafafa;
        --text-primary: #111827;
        --text-secondary: #4b5563;
        --accent: #111827;
        --accent-bg: #f3f4f6;
        --border-color: #e5e7eb;
        --shadow-style: 0 1px 3px rgba(0,0,0,0.05);
        --font-heading: 'Playfair Display', serif;
        --font-body: 'Inter', sans-serif;
      }
      .card-box {
        border: 1px solid var(--border-color);
        border-radius: 8px;
      }
      .badge-pill {
        border: 1px solid var(--border-color);
      }
    `;
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${fullName} — ${headline}</title>
  <meta name="description" content="${summary.replace(/"/g, '&quot;')}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    ${themeStyles}
    body {
      background-color: var(--bg-main);
      color: var(--text-primary);
      font-family: var(--font-body);
      line-height: 1.6;
      padding: 20px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    header {
      margin-bottom: 50px;
    }
    h1 {
      font-family: var(--font-heading);
      font-size: 2.75rem;
      font-weight: 700;
      margin-bottom: 8px;
      letter-spacing: -0.02em;
    }
    .headline {
      font-size: 1.25rem;
      color: var(--accent);
      font-weight: 500;
      margin-bottom: 20px;
    }
    .summary {
      font-size: 1.05rem;
      color: var(--text-secondary);
      max-width: 750px;
      margin-bottom: 24px;
    }
    .social-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .btn-link {
      display: inline-flex;
      align-items: center;
      padding: 8px 16px;
      background-color: var(--accent-bg);
      color: var(--text-primary);
      text-decoration: none;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .btn-link:hover {
      opacity: 0.85;
      transform: translateY(-1px);
    }
    section {
      margin-bottom: 50px;
    }
    h2 {
      font-family: var(--font-heading);
      font-size: 1.6rem;
      margin-bottom: 24px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--border-color);
    }
    .skills-grid {
      display: grid;
      gap: 20px;
    }
    .skill-cat-title {
      font-size: 0.95rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-secondary);
      margin-bottom: 10px;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tag {
      padding: 6px 12px;
      background: var(--card-bg);
      color: var(--text-primary);
      font-size: 0.85rem;
      border-radius: 20px;
    }
    .item-card {
      background: var(--card-bg);
      padding: 24px;
      margin-bottom: 20px;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 6px;
      flex-wrap: wrap;
      gap: 8px;
    }
    .item-title {
      font-size: 1.15rem;
      font-weight: 600;
    }
    .item-subtitle {
      font-size: 0.95rem;
      color: var(--accent);
      font-weight: 500;
      margin-bottom: 12px;
    }
    .item-date {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }
    .achievements {
      margin-top: 12px;
      padding-left: 20px;
    }
    .achievements li {
      margin-bottom: 6px;
      color: var(--text-secondary);
      font-size: 0.95rem;
    }
    footer {
      text-align: center;
      padding-top: 40px;
      border-top: 1px solid var(--border-color);
      color: var(--text-secondary);
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>${fullName}</h1>
      <div class="headline">${headline}</div>
      ${summary ? `<p class="summary">${summary}</p>` : ''}
      <div class="social-links">
        ${contactInfo.email ? `<a class="btn-link" href="mailto:${contactInfo.email}">📧 ${contactInfo.email}</a>` : ''}
        ${contactInfo.location ? `<span class="btn-link">📍 ${contactInfo.location}</span>` : ''}
        ${contactInfo.linkedin ? `<a class="btn-link" href="${contactInfo.linkedin}" target="_blank">LinkedIn</a>` : ''}
        ${contactInfo.github ? `<a class="btn-link" href="${contactInfo.github}" target="_blank">GitHub</a>` : ''}
        ${contactInfo.website ? `<a class="btn-link" href="${contactInfo.website}" target="_blank">Website</a>` : ''}
      </div>
    </header>

    ${skills && skills.length > 0 ? `
    <section>
      <h2>Skills & Expertise</h2>
      <div class="skills-grid">
        ${skills.map((cat) => `
          <div>
            <div class="skill-cat-title">${cat.category}</div>
            <div class="tags">
              ${cat.skills.map((sk) => `<span class="tag badge-pill">${sk}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
    ` : ''}

    ${experiences && experiences.length > 0 ? `
    <section>
      <h2>Work Experience</h2>
      ${experiences.map((exp) => `
        <div class="item-card card-box">
          <div class="item-header">
            <span class="item-title">${exp.role}</span>
            <span class="item-date">${exp.startDate} – ${exp.isCurrent ? 'Present' : exp.endDate}</span>
          </div>
          <div class="item-subtitle">${exp.company} ${exp.location ? `• ${exp.location}` : ''}</div>
          ${exp.description ? `<p style="color:var(--text-secondary); font-size:0.95rem;">${exp.description}</p>` : ''}
          ${exp.achievements && exp.achievements.length > 0 ? `
            <ul class="achievements">
              ${exp.achievements.map((ach) => `<li>${ach}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `).join('')}
    </section>
    ` : ''}

    ${projects && projects.length > 0 ? `
    <section>
      <h2>Featured Projects</h2>
      ${projects.map((proj) => `
        <div class="item-card card-box">
          <div class="item-header">
            <span class="item-title">${proj.title}</span>
            <div style="display:flex; gap:10px;">
              ${proj.liveUrl ? `<a class="btn-link" href="${proj.liveUrl}" target="_blank" style="padding:4px 10px; font-size:0.8rem;">Live Demo</a>` : ''}
              ${proj.repoUrl ? `<a class="btn-link" href="${proj.repoUrl}" target="_blank" style="padding:4px 10px; font-size:0.8rem;">GitHub</a>` : ''}
            </div>
          </div>
          <p style="color:var(--text-secondary); margin-bottom:12px;">${proj.description}</p>
          ${proj.tags && proj.tags.length > 0 ? `
            <div class="tags">
              ${proj.tags.map((t) => `<span class="tag badge-pill" style="font-size:0.75rem;">${t}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </section>
    ` : ''}

    ${education && education.length > 0 ? `
    <section>
      <h2>Education</h2>
      ${education.map((edu) => `
        <div class="item-card card-box">
          <div class="item-header">
            <span class="item-title">${edu.degree}</span>
            <span class="item-date">${edu.startYear} – ${edu.endYear}</span>
          </div>
          <div class="item-subtitle">${edu.institution} ${edu.location ? `• ${edu.location}` : ''}</div>
          ${edu.fieldOfStudy ? `<p style="color:var(--text-secondary); font-size:0.9rem;">Field of Study: ${edu.fieldOfStudy}</p>` : ''}
        </div>
      `).join('')}
    </section>
    ` : ''}

    <footer>
      <p>© ${new Date().getFullYear()} ${fullName}. Generated with Dossier AI Portfolio Builder.</p>
    </footer>
  </div>
</body>
</html>`;

  return html;
}

export async function createPortfolioZip(data: ResumeData, theme: string = 'minimal'): Promise<Buffer> {
  const htmlContent = generateStaticHTML(data, theme);
  const zip = new JSZip();

  zip.file('index.html', htmlContent);
  zip.file(
    'README.txt',
    `Dossier Generated Portfolio
===========================
Owner: ${data.personalInfo.fullName}
Theme: ${theme}
Date: ${new Date().toISOString()}

Deployment Instructions:
1. Simply upload 'index.html' to Vercel, Netlify, GitHub Pages, Cloudflare Pages, or any static host.
2. Open 'index.html' directly in your browser to view offline.
`
  );

  const zipContent = await zip.generateAsync({ type: 'nodebuffer' });
  return zipContent;
}
