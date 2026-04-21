# AutoPrep AI 🧠

An AI-powered interview preparation platform with resume analysis, mock interview questions, answer evaluation, and a progress dashboard.

---

## Features

- 📄 **Resume Upload** – Upload PDF or TXT résumés for automatic text extraction  
- 🔍 **Skill Extraction** – Matches resume content against a curated skills list  
- 📊 **Resume Score** – Rates your résumé out of 100 based on skills, length, and sections  
- 🎤 **Mock Interview** – Role-based questions for Python, Java, and Web Dev  
- 💬 **Answer Evaluation** – Scores answers via keyword presence and word count  
- 💡 **Feedback Engine** – Strengths, weaknesses, and actionable suggestions  
- 📈 **Dashboard** – Charts showing role activity and score history  

---

## Project Structure

```
AutoPrepAI/
├── backend/
│   ├── main.py                    # FastAPI app
│   ├── requirements.txt
│   ├── routes/
│   │   ├── resume_routes.py       # POST /upload-resume, POST /analyze-resume
│   │   ├── interview_routes.py    # GET /questions, POST /evaluate-answer
│   │   └── dashboard_routes.py   # GET /dashboard-data
│   └── services/
│       ├── resume_service.py      # PDF/TXT parsing, skill extraction, scoring
│       ├── interview_service.py   # Question bank
│       └── evaluation_service.py # Answer scoring and feedback
└── frontend/
    ├── package.json
    └── src/
        ├── App.jsx
        ├── index.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ResumeUpload.jsx
        │   ├── SkillsChart.jsx
        │   └── FeedbackCard.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── Interview.jsx
        │   └── Dashboard.jsx
        └── services/
            └── api.js             # Axios API client
```

---

## Getting Started

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API docs available at http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm start
```

Runs on http://localhost:3000

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload-resume` | Upload PDF/TXT and extract text |
| POST | `/analyze-resume` | Extract skills and calculate score |
| GET  | `/questions?role=python` | Get role-based interview questions |
| POST | `/evaluate-answer` | Evaluate answer with feedback |
| GET  | `/dashboard-data` | Get aggregated session stats |

---

## Notes

- No external AI APIs required – all logic is local and rule-based  
- In-memory storage – data resets when the server restarts  
- A fallback sample résumé is used when no file is uploaded
