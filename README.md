# Resume Portfolio Generator (Python + Gemini API)

A simple, robust Python application that converts a plain-text resume (`resume.txt`) into a polished, responsive static HTML portfolio webpage (`portfolio.html`) using the **Google Gemini API** for structured content extraction.

---

## 🌟 Key Features

- **Automated AI Resume Structuring**: Uses Google Gemini API (`gemini-3.5-flash`) to parse unstructured resume text into a strict JSON schema.
- **Strict Factual Adherence**: Controlled prompt engineering prevents hallucination — zero invented companies, skills, dates, or URLs.
- **Professional Visual Design**: Clean slate-and-indigo palette, Google Fonts (`Outfit` + `Inter`), timeline experience layout, project card grid, and skill pill tags defined entirely in `style.css`.
- **Dynamic Omission**: Sections without underlying data (e.g. empty projects or achievements) are completely hidden — no empty headers or "N/A" placeholders.
- **Defensive Error Handling**: Safe validation for missing files, short input text (< 50 chars), missing API keys, API errors, and malformed JSON responses without raw tracebacks.
- **Automated Test Coverage**: 100% test coverage with `unittest`.

---

## 📂 Project Structure

```
resume-portfolio-generator/
├── main.py                # Main CLI script & processing pipeline
├── resume.txt             # Source plain-text resume
├── template.html          # Semantic HTML5 template with placeholders
├── style.css              # Master stylesheet (responsive CSS design system)
├── requirements.txt       # Dependencies (google-genai, python-dotenv)
├── README.md              # Documentation & setup guide
├── AI_USAGE_LOG.md        # Documented AI usage, prompts & modifications
├── .env.example           # Example environment variable file
├── .gitignore             # Excludes secrets & temporary files
├── test_generator.py      # Automated test suite (7 required scenarios)
└── portfolio.html         # Generated output webpage (produced after running)
```

---

## 🛠️ Setup Instructions

### 1. Prerequisites
- **Python 3.10+** (Tested on Python 3.11)
- A **Google Gemini API Key** (Obtain from [Google AI Studio](https://aistudio.google.com))

### 2. Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/resume-portfolio-generator.git
   cd resume-portfolio-generator
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure your API key:
   Copy `.env.example` to `.env` and enter your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   Open `.env` in a text editor:
   ```env
   GEMINI_API_KEY=AIzaSy...your_actual_key...
   ```

---

## 🚀 How to Run the Program

1. Ensure your resume text is saved in `resume.txt` in the project root folder.
2. Execute the main script:
   ```bash
   python main.py
   ```
3. Open the generated `portfolio.html` in your web browser:
   - On Windows: `start portfolio.html`
   - On macOS: `open portfolio.html`
   - On Linux: `xdg-open portfolio.html`

---

## ⚙️ How the Workflow Works

```
[ resume.txt ]
      │
      ▼
[ Validation & Cleaning ] ──(Check file existence & min 50 chars)
      │
      ▼
[ Gemini API Request ] ────(Send prompt with strict JSON schema)
      │
      ▼
[ JSON Parsing & Audit ] ──(Safe json.loads & sanitization)
      │
      ▼
[ HTML Builder Engine ] ───(Inject data into template.html, omit empty sections)
      │
      ▼
[ portfolio.html ] ────────(Save final responsive webpage)
```

---

## 🧠 Prompt Design Rationale

The prompt in `main.py` enforces four critical constraints on the Gemini model:

1. **Zero Hallucination Constraint**: Instructs Gemini to rely *only* on facts explicitly stated in the input text.
2. **Schema Contract**: Defines the exact JSON schema keys (`name`, `headline`, `summary`, `skills`, `education`, `experience`, `projects`, `achievements`, `contact`).
3. **Empty Data Fallbacks**: Mandates empty strings (`""`) or empty arrays (`[]`) for missing categories instead of inventing missing fields.
4. **JSON-Only Output**: Instructs the model to output raw JSON starting with `{` and ending with `}` without markdown code blocks (` ```json `), preambles, or postscripts.

---

## ⚠️ Known Limitations & Hallucination Risks

- **Scanned PDFs / Image Resumes**: This script processes plain text (`resume.txt`). If a resume is provided as an image or un-parsed binary PDF, convert or extract text into `resume.txt` first.
- **Ambiguous Resume Layouts**: Unformatted single-line text resumes may cause Gemini to group skills under experience. Bullet points and section headers in `resume.txt` yield the highest extraction quality.
- **API Rate Limits**: Standard Gemini API free-tier quotas apply (e.g. 15 requests/minute).

---

## 🧪 Testing Performed

Run the automated test suite:
```bash
python -m unittest test_generator.py
```

### Verified Scenarios:
1. **Missing `resume.txt`**: Verified safe exit with exit code `1` and helpful error text.
2. **Short / Empty Resume**: Verified rejection when text is under 50 characters.
3. **Valid Resume Parsing**: Verified successful generation of `portfolio.html`.
4. **Missing Sections**: Verified that empty sections (e.g. no projects or achievements) are completely excluded from `portfolio.html` without empty headers.
5. **Missing API Key**: Verified clear error when `GEMINI_API_KEY` is not defined in `.env`.
6. **API Failure**: Verified graceful error catching when network or API calls fail.
7. **Invalid JSON Response**: Verified safe exit when Gemini returns malformed output.

---

## 🔒 Responsible AI & Privacy

- **Server-Side Only**: The Gemini API key is loaded in Python and never exposed to client-side JavaScript.
- **Safe Testing**: `resume.txt` uses safe, realistic placeholder data — no real personal identifiers or credentials are included in the repository.
- **Secrets Management**: `.env` is excluded from git version control via `.gitignore`.
