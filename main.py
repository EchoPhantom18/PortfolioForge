import os
import sys
import json
import html
from string import Template
from dotenv import load_dotenv

# Try importing official google-genai SDK or google-generativeai fallback
try:
  from google import genai
  GENAI_SDK = "google-genai"
except ImportError:
  try:
    import google.generativeai as genai_legacy
    GENAI_SDK = "google-generativeai"
  except ImportError:
    GENAI_SDK = None

JSON_SCHEMA_PROMPT = """
You are an expert resume parser. Transform the provided resume text into a structured JSON object.

STRICT RULES:
1. Use ONLY information present in the resume text. Never invent, hallucinate, or assume any skills, experience, projects, companies, achievements, dates, or URLs.
2. For missing information, use empty strings "" or empty arrays [].
3. Return ONLY raw valid JSON. Do not include markdown code block syntax (do not use ```json), preambles, or commentary.
4. Summary must be a concise, factual 2-3 sentence overview based strictly on the text.

REQUIRED JSON SCHEMA:
{
  "name": "Full Name",
  "headline": "Professional Title / Headline",
  "summary": "2-3 sentence summary",
  "skills": ["Skill 1", "Skill 2"],
  "education": [
    {
      "degree": "Degree Title",
      "institution": "University / School",
      "year": "Graduation Year"
    }
  ],
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "Dates (e.g. 2021 - Present)",
      "responsibilities": ["Bullet point 1", "Bullet point 2"]
    }
  ],
  "projects": [
    {
      "title": "Project Name",
      "description": "Project summary",
      "technologies": ["Tech 1", "Tech 2"]
    }
  ],
  "achievements": ["Achievement 1", "Achievement 2"],
  "contact": {
    "email": "email@example.com",
    "phone": "phone number",
    "linkedin": "linkedin url",
    "github": "github url",
    "links": ["other url 1"]
  }
}
"""

def validate_and_read_resume(file_path: str = "resume.txt") -> str:
    """Reads and validates the resume text file."""
    if not os.path.exists(file_path):
        print(f"Error: Required resume file '{file_path}' was not found.")
        print("Please create 'resume.txt' in the project root and add your resume text.")
        sys.exit(1)
        return ""

    try:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
    except Exception as e:
        print(f"Error reading '{file_path}': {e}")
        sys.exit(1)
        return ""

    cleaned = content.strip()
    if len(cleaned) < 50:
        print(f"Error: '{file_path}' is empty or too short (contains {len(cleaned)} characters).")
        print("Please provide a valid resume with at least 50 characters.")
        sys.exit(1)
        return ""

    return cleaned

def check_gemini_api_key() -> str:
    """Loads and verifies the GEMINI_API_KEY environment variable."""
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key or api_key == "your_gemini_api_key_here":
        print("Configuration Error: GEMINI_API_KEY is missing or invalid in your .env file.")
        print("Please add a valid API key to .env (e.g. GEMINI_API_KEY=AIzaSy...)")
        sys.exit(1)
        return ""

    return api_key

def call_gemini_api(api_key: str, resume_text: str) -> dict:
    """Calls the Gemini API to obtain structured JSON resume data."""
    if not GENAI_SDK:
        print("Error: Neither 'google-genai' nor 'google-generativeai' SDK is installed.")
        print("Please run: pip install -r requirements.txt")
        sys.exit(1)
        return {}

    prompt = f"{JSON_SCHEMA_PROMPT}\n\nRESUME TEXT TO PARSE:\n{resume_text}"
    raw_response_text = ""
    models_to_try = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.7-flash"]

    try:
        if GENAI_SDK == "google-genai":
            client = genai.Client(api_key=api_key)
            last_err = None
            for model_name in models_to_try:
                try:
                    response = client.models.generate_content(
                        model=model_name,
                        contents=prompt
                    )
                    raw_response_text = response.text
                    if raw_response_text:
                        break
                except Exception as e:
                    last_err = e
                    # Avoid printing raw traceback here, just a user-friendly message
                    err_msg = str(e)
                    if "503" in err_msg or "unavailable" in err_msg.lower():
                        print(f"[INFO] {model_name} is temporarily busy. Trying next model...")
                    else:
                        print(f"[INFO] {model_name} failed. Trying next model...")
            if not raw_response_text:
                raise last_err or Exception("All available models failed to respond.")
        else:
            genai_legacy.configure(api_key=api_key)
            model = genai_legacy.GenerativeModel("gemini-1.5-flash")
            response = model.generate_content(prompt)
            raw_response_text = response.text
    except Exception as e:
        print(f"Gemini API Call Error: Failed to communicate with Google Gemini API.")
        print(f"Details: {e}")
        sys.exit(1)
        return {}

    # Clean markdown syntax formatting if present
    cleaned_json_str = (raw_response_text or "").strip()
    if cleaned_json_str.startswith("```json"):
        cleaned_json_str = cleaned_json_str[7:]
    if cleaned_json_str.startswith("```"):
        cleaned_json_str = cleaned_json_str[3:]
    if cleaned_json_str.endswith("```"):
        cleaned_json_str = cleaned_json_str[:-3]
    cleaned_json_str = cleaned_json_str.strip()

    try:
        data = json.loads(cleaned_json_str)
        if not isinstance(data, dict):
            raise ValueError("Parsed JSON root is not an object.")
        return data
    except Exception as parse_err:
        print(f"JSON Parsing Error: Gemini API returned invalid JSON output.")
        print(f"Details: {parse_err}")
        print(f"Raw Output Received:\n{raw_response_text[:300]}...")
        sys.exit(1)
        return {}

def build_portfolio_html(data: dict, template_path: str = "template.html") -> str:
    """Injects structured JSON data into template.html using string templating."""
    if not os.path.exists(template_path):
        print(f"Error: Template file '{template_path}' not found.")
        sys.exit(1)
        return ""

    with open(template_path, "r", encoding="utf-8") as f:
        template_str = f.read()

    name = html.escape(str(data.get("name") or "Portfolio"))
    headline = html.escape(str(data.get("headline") or ""))
    summary = html.escape(str(data.get("summary") or ""))

    contact = data.get("contact") or {}
    email = html.escape(str(contact.get("email") or ""))
    phone = html.escape(str(contact.get("phone") or ""))
    linkedin = html.escape(str(contact.get("linkedin") or ""))
    github = html.escape(str(contact.get("github") or ""))
    links = contact.get("links") or []

    # 1. Hero Section
    contact_pills = []
    if email:
        contact_pills.append(f'<a href="mailto:{email}" class="contact-pill">📧 {email}</a>')
    if phone:
        contact_pills.append(f'<span class="contact-pill">📞 {phone}</span>')
    if linkedin:
        contact_pills.append(f'<a href="{linkedin}" target="_blank" class="contact-pill">🔗 LinkedIn</a>')
    if github:
        contact_pills.append(f'<a href="{github}" target="_blank" class="contact-pill">💻 GitHub</a>')
    for link in links:
        if link:
            esc_link = html.escape(str(link))
            contact_pills.append(f'<a href="{esc_link}" target="_blank" class="contact-pill">🌐 Website</a>')

    contact_html = "\n        ".join(contact_pills)
    hero_section = f"""
    <header class="hero-section">
      <h1 class="hero-name">{name}</h1>
      {f'<p class="hero-headline">{headline}</p>' if headline else ''}
      {f'<div class="contact-list">{contact_html}</div>' if contact_pills else ''}
    </header>"""

    # 2. Summary Section
    summary_section = ""
    if summary:
        summary_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Professional Summary</h2>
      <div class="summary-card">
        <p>{summary}</p>
      </div>
    </section>"""

    # 3. Skills Section
    skills = [html.escape(str(s)) for s in (data.get("skills") or []) if s]
    skills_section = ""
    if skills:
        pills = "\n        ".join([f'<span class="skill-pill">{sk}</span>' for sk in skills])
        skills_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Skills & Expertise</h2>
      <div class="skills-container">
        {pills}
      </div>
    </section>"""

    # 4. Education Section
    education_items = data.get("education") or []
    valid_edu = [e for e in education_items if isinstance(e, dict) and (e.get("degree") or e.get("institution"))]
    education_section = ""
    if valid_edu:
        cards = []
        for edu in valid_edu:
            deg = html.escape(str(edu.get("degree") or ""))
            inst = html.escape(str(edu.get("institution") or ""))
            yr = html.escape(str(edu.get("year") or ""))
            cards.append(f"""
        <div class="education-card">
          {f'<div class="education-degree">{deg}</div>' if deg else ''}
          {f'<div class="education-institution">{inst}</div>' if inst else ''}
          {f'<div class="education-year">{yr}</div>' if yr else ''}
        </div>""")
        edu_html = "\n".join(cards)
        education_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Education</h2>
      <div class="education-grid">
        {edu_html}
      </div>
    </section>"""

    # 5. Experience Section
    experience_items = data.get("experience") or []
    valid_exp = [e for e in experience_items if isinstance(e, dict) and (e.get("role") or e.get("company"))]
    experience_section = ""
    if valid_exp:
        timeline_items = []
        for exp in valid_exp:
            role = html.escape(str(exp.get("role") or ""))
            company = html.escape(str(exp.get("company") or ""))
            duration = html.escape(str(exp.get("duration") or ""))
            resp = exp.get("responsibilities") or []
            resp_lis = "\n            ".join([f'<li>{html.escape(str(r))}</li>' for r in resp if r])

            timeline_items.append(f"""
        <div class="timeline-item">
          <div class="timeline-header">
            <span class="timeline-role">{role}</span>
            {f'<span class="timeline-duration">{duration}</span>' if duration else ''}
          </div>
          {f'<div class="timeline-company">{company}</div>' if company else ''}
          {f'<ul class="timeline-responsibilities">{resp_lis}</ul>' if resp_lis else ''}
        </div>""")
        timeline_html = "\n".join(timeline_items)
        experience_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Work Experience</h2>
      <div class="timeline">
        {timeline_html}
      </div>
    </section>"""

    # 6. Projects Section
    project_items = data.get("projects") or []
    valid_projects = [p for p in project_items if isinstance(p, dict) and (p.get("title") or p.get("description"))]
    projects_section = ""
    if valid_projects:
        proj_cards = []
        for proj in valid_projects:
            title = html.escape(str(proj.get("title") or ""))
            desc = html.escape(str(proj.get("description") or ""))
            techs = [html.escape(str(t)) for t in (proj.get("technologies") or []) if t]
            tech_tags = "\n            ".join([f'<span class="project-tech-tag">{t}</span>' for t in techs])

            proj_cards.append(f"""
        <div class="project-card">
          <div>
            {f'<div class="project-title">{title}</div>' if title else ''}
            {f'<p class="project-desc">{desc}</p>' if desc else ''}
          </div>
          {f'<div class="project-tech-tags">{tech_tags}</div>' if tech_tags else ''}
        </div>""")
        proj_html = "\n".join(proj_cards)
        projects_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Featured Projects</h2>
      <div class="projects-grid">
        {proj_html}
      </div>
    </section>"""

    # 7. Achievements Section
    achievements = [html.escape(str(a)) for a in (data.get("achievements") or []) if a]
    achievements_section = ""
    if achievements:
        ach_items = "\n        ".join([
            f'<li class="achievement-item"><span class="achievement-bullet">★</span><span>{a}</span></li>'
            for a in achievements
        ])
        achievements_section = f"""
    <section class="portfolio-section">
      <h2 class="section-title">Key Achievements</h2>
      <ul class="achievements-list">
        {ach_items}
      </ul>
    </section>"""

    # 8. Footer Section
    footer_section = f"""
    <footer class="portfolio-footer">
      <p>© {name}. Portfolio webpage generated with Gemini API & Python.</p>
    </footer>"""

    template = Template(template_str)
    rendered_html = template.safe_substitute(
        page_title=f"{name} — Portfolio",
        page_description=f"Portfolio website for {name}, {headline}",
        hero_section=hero_section,
        summary_section=summary_section,
        skills_section=skills_section,
        education_section=education_section,
        experience_section=experience_section,
        projects_section=projects_section,
        achievements_section=achievements_section,
        footer_section=footer_section,
    )

    return rendered_html

def main():
    """Main execution flow."""
    print("=" * 60)
    print("  Resume Portfolio Generator — Powered by Google Gemini API")
    print("=" * 60)

    # 1. Read & validate resume.txt
    resume_text = validate_and_read_resume("resume.txt")
    print("[OK] Successfully loaded and validated 'resume.txt'")

    # 2. Verify API key
    api_key = check_gemini_api_key()
    print("[OK] Validated GEMINI_API_KEY configuration")

    # 3. Call Gemini API
    print("[INFO] Sending resume content to Gemini API for structured extraction...")
    structured_data = call_gemini_api(api_key, resume_text)
    print("[OK] Successfully extracted structured JSON from Gemini API")

    # 4. Generate HTML
    portfolio_html = build_portfolio_html(structured_data, "template.html")

    # 5. Save output file
    output_path = "portfolio.html"
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(portfolio_html)

    print("\n" + "=" * 60)
    print(f" SUCCESS: '{output_path}' generated successfully!")
    print(f" Open '{os.path.abspath(output_path)}' in your browser to view your portfolio.")
    print("=" * 60)

if __name__ == "__main__":
    main()
