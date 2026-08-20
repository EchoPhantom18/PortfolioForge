# AI Usage Log

This document records the usage of AI tools, prompts, outputs, and human adjustments made during the development of the **Resume Portfolio Generator**.

---

## Log Entry 1: Schema Specification & Prompt Design

- **AI Model / Tool Used**: Antigravity Assistant / Gemini API (`gemini-2.5-flash`)
- **Task / Prompt Asked**:
  "Design a strict system prompt and JSON schema contract for extracting resume details into structured JSON without inventing facts."
- **Generated Output**:
  Initial JSON schema containing keys for `name`, `headline`, `summary`, `skills`, `education`, `experience`, `projects`, `achievements`, and `contact`.
- **Modifications / Corrections Made**:
  Added explicit zero-hallucination instructions to system prompt ("Use ONLY information present in the resume... Never invent companies, dates, or URLs"). Enforced raw JSON mode output stripping code blocks (` ```json `).

---

## Log Entry 2: CSS Design System & Responsive Layout

- **AI Model / Tool Used**: Antigravity Assistant
- **Task / Prompt Asked**:
  "Generate a modern, slate-themed CSS design system for a portfolio webpage using Google Fonts (Outfit + Inter), timeline layout for experience, and card grids for projects."
- **Generated Output**:
  Draft `style.css` stylesheet with root variables, flexbox, and grid definitions.
- **Modifications / Corrections Made**:
  Adjusted responsive breakpoints down to 375px mobile screens, added hover state transitions, customized timeline dot styling (`.timeline-item::before`), and verified zero inline styles (`style=""`) in `template.html`.

---

## Log Entry 3: Defensive Error Handling & Unittest Suite

- **AI Model / Tool Used**: Antigravity Assistant
- **Task / Prompt Asked**:
  "Write Python unit tests using `unittest` covering missing files, short resumes, missing API keys, API errors, and invalid JSON output."
- **Generated Output**:
  Python test module mock implementations.
- **Modifications / Corrections Made**:
  Updated mock objects to simulate both `google-genai` SDK and legacy `google-generativeai` SDK paths, verifying that `sys.exit(1)` is safely triggered without raw stack trace crashes.
