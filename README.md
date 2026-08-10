# AI Resume Eligibility & Job Matching System

A complete, production-grade web application that allows students and job seekers to upload their resume (PDF or DOCX), select a target company and job role, and receive a comprehensive AI-powered eligibility analysis.

The application calculates a transparent, deterministic eligibility score (0–100%), performs skill matching (exact, related, and missing), provides prioritized skill gap action plans, and delivers actionable resume bullet rewrites and career path comparisons.

---

## 🌟 Key Features

1. **Multi-Format Resume Upload**: Supports PDF (`PyMuPDF`) and DOCX (`python-docx`) parsing with drag-and-drop support, file validation, and upload progress animation.
2. **Company + Job Role Matching**: Evaluates candidates against specific company requirements (e.g. Google Software Engineer, Microsoft Data Analyst, Accenture Cybersecurity Analyst).
3. **Transparent 0–100% Eligibility Score**:
   - Technical Skills: 45% (Required skills weighted 1.5x preferred skills)
   - Education Match: 15%
   - Experience Match: 15%
   - Project Relevance: 10%
   - Certifications: 10%
   - General Requirements: 5%
4. **Skill Matching & Taxonomy Normalization**:
   - **Exact Match**: Direct skill match (e.g., Python, SQL).
   - **Related Match**: Mapped transferable technologies (e.g., `PyTorch → Machine Learning`, `PostgreSQL → SQL`).
   - **Missing**: Critical skill gaps.
5. **AI Provider Abstraction (`AIProvider`)**:
   - Supports **Google Gemini API**, **OpenAI API**, **Local Ollama Model**, and an **Offline Rule-Based NLP Engine**.
   - Automatic fallback ensures 100% offline functionality without API keys.
6. **Prioritized Skill Gap Action Plans**: High, Medium, and Low priority gaps with "Why it matters", "What to learn", and "Suggested learning path".
7. **"Improve Your Resume" Bullet Rewrites**: Quantified before-and-after rewrite suggestions for resume bullet points.
8. **Job Explorer & Analysis History**: Search companies and job roles, inspect requirements, and store past analyses in database.
9. **Multi-Role Career Path Comparison**: Compare resume fit across multiple job roles side-by-side.

---

## 🏗️ Architecture & Tech Stack

### Frontend
- **Framework**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons & Charts**: Lucide React, Recharts
- **API Client**: Axios

### Backend
- **Framework**: Python 3.11, FastAPI
- **ORM & Validation**: SQLAlchemy, Pydantic v2
- **Parsers**: PyMuPDF (`fitz`), `python-docx`
- **Testing**: Pytest

### Database & Infrastructure
- **Primary Database**: PostgreSQL (via Docker Compose)
- **Fallback Database**: SQLite (`resume_eligibility.db`) automatically activated if PostgreSQL is offline
- **Containerization**: Docker Compose

---

## 📁 Project Structure

```text
ai-resume-eligibility/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/ (Navbar, Footer, GaugeChart)
│   │   │   ├── upload/ (ResumeUploader, ProgressOverlay)
│   │   │   ├── results/ (ScoreBreakdown, SkillMatrix, SkillGapList, ResumeOptimizer)
│   │   │   └── jobs/ (JobCard, JobRequirementModal)
│   │   ├── pages/ (LandingPage, AnalyzePage, ResultsPage, JobSearchPage, HistoryPage, ComparePage)
│   │   ├── services/ (api.ts)
│   │   ├── types/ (index.ts)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/ (resumes, companies, jobs, analyses, comparison)
│   │   ├── models/ (company, job_role, job_skill, job_certification, resume, analysis)
│   │   ├── schemas/ (resume, job, analysis, comparison)
│   │   ├── services/ (analysis_service.py)
│   │   ├── ai/ (provider.py, gemini_provider.py, openai_provider.py, ollama_provider.py, rule_based_provider.py, factory.py)
│   │   ├── parsers/ (resume_parser.py)
│   │   ├── matching/ (normalizer.py, engine.py, scoring.py)
│   │   └── database/ (connection.py, seed.py)
│   ├── tests/ (test_normalizer.py, test_matching.py, test_scoring.py, test_api.py)
│   └── requirements.txt
│
├── docker-compose.yml
├── .env.example
├── README.md
└── .gitignore
```

---

## ⚙️ Environment Variables (`.env`)

```env
# Database URL (PostgreSQL default or SQLite fallback)
DATABASE_URL=sqlite:///./resume_eligibility.db

# AI Provider: 'rule_based' (default offline), 'gemini', 'openai', 'ollama'
AI_PROVIDER=rule_based

# API Keys (Optional - falls back to rule_based if missing)
GEMINI_API_KEY=
OPENAI_API_KEY=

# Local Ollama Configuration (if AI_PROVIDER=ollama)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5:3b
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python**: 3.10+
- **Node.js**: v18+ & npm
- **Docker** (Optional, for PostgreSQL)

---

### Step 1: Start Database (Optional Docker PostgreSQL)

To start PostgreSQL:
```bash
docker compose up -d db
```
*Note: If Docker is not running, the backend automatically uses a local SQLite database file `resume_eligibility.db`.*

---

### Step 2: Set Up and Start Backend

1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Create virtual environment & activate:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Linux/macOS:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run automated test suite:
   ```bash
   pytest
   ```
5. Start backend development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   The backend API will be live at `http://localhost:8000` (Docs at `http://localhost:8000/docs`).

---

### Step 3: Set Up and Start Frontend

1. Open a new terminal and navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start Vite dev server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## 📡 REST API Documentation

- `POST /api/resumes/upload`: Accepts PDF/DOCX file and extracts structured JSON.
- `GET /api/companies`: Returns all seeded companies and job roles.
- `GET /api/jobs`: Search job roles by title, company, or technology.
- `POST /api/analyze`: Performs full skill matching, scoring, and qualitative AI analysis.
- `GET /api/analyses/{id}`: Retrieves complete analysis dashboard report.
- `POST /api/compare`: Runs multi-role eligibility comparison for a given resume.

---

## 🔬 Sample Seeded Data

Seeded company requirements include:
- **Google**: Software Engineer, AI/ML Engineer
- **Microsoft**: Software Engineer, Data Analyst
- **Amazon**: Software Development Engineer (SDE-1), Data Analyst
- **TCS**: Java Developer, System Engineer
- **Infosys**: Full Stack Developer
- **Wipro**: Web Developer
- **Accenture**: Cybersecurity Analyst, Cloud Engineer
- **IBM**: DevOps Engineer
- **Cognizant**: Software Developer

*All seeded job requirements are generalized sample data for demonstration.*

---

## 🛡️ License & Disclaimer

Built for educational and demonstration purposes. No live corporate posting data is fabricated or represented as official company policy.
