"""
Resume parsing and analysis service.
Handles PDF/TXT extraction, skill matching, and scoring.
"""
import io
from typing import List, Dict

try:
    from pdfminer.high_level import extract_text as pdf_extract
    PDF_SUPPORT = True
except ImportError:
    PDF_SUPPORT = False

PREDEFINED_SKILLS = [
    # Programming languages
    "python", "java", "javascript", "typescript", "c++", "c#", "ruby", "go",
    "rust", "swift", "kotlin", "php", "scala", "r", "matlab",
    # Web
    "html", "css", "react", "angular", "vue", "node", "nodejs", "express",
    "django", "flask", "fastapi", "spring", "rest", "graphql",
    # Data / ML
    "sql", "mysql", "postgresql", "mongodb", "redis", "elasticsearch",
    "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "keras",
    "machine learning", "deep learning", "nlp", "data science",
    # DevOps / Cloud
    "docker", "kubernetes", "aws", "azure", "gcp", "git", "github",
    "ci/cd", "linux", "bash", "jenkins", "terraform",
    # Soft skills
    "communication", "teamwork", "leadership", "problem solving",
    "agile", "scrum",
]

FALLBACK_RESUME = """
John Doe
Software Engineer

Skills: Python, Java, React, SQL, Docker, Git, Agile

Experience:
- 2 years of Python development building REST APIs with Flask and FastAPI
- 1 year of React frontend development
- Experience with PostgreSQL and MongoDB databases
- Familiar with Docker and CI/CD pipelines

Education:
B.Tech in Computer Science, 2022
"""


def extract_text_from_file(file_bytes: bytes, filename: str) -> str:
    """Extract plain text from uploaded PDF or TXT file."""
    name_lower = filename.lower()
    if name_lower.endswith(".txt"):
        try:
            return file_bytes.decode("utf-8")
        except UnicodeDecodeError:
            return file_bytes.decode("latin-1", errors="replace")

    if name_lower.endswith(".pdf"):
        if not PDF_SUPPORT:
            return ""
        try:
            return pdf_extract(io.BytesIO(file_bytes))
        except Exception:
            return ""

    return ""


def extract_skills(text: str) -> List[str]:
    """Return skills found in the resume text."""
    text_lower = text.lower()
    found = []
    for skill in PREDEFINED_SKILLS:
        if skill in text_lower:
            found.append(skill)
    return found


def calculate_score(skills: List[str], text: str) -> int:
    """
    Score 0-100 based on:
    - 60 pts: skill coverage (up to 15 skills = full marks)
    - 20 pts: resume length (word count)
    - 20 pts: presence of key sections
    """
    skill_score = min(len(skills) / 15, 1.0) * 60

    words = len(text.split())
    length_score = min(words / 300, 1.0) * 20

    sections = ["experience", "education", "skills", "project"]
    text_lower = text.lower()
    section_hits = sum(1 for s in sections if s in text_lower)
    section_score = (section_hits / len(sections)) * 20

    return round(skill_score + length_score + section_score)


def analyze_resume(text: str) -> Dict:
    """Full resume analysis: skills + score."""
    skills = extract_skills(text)
    score = calculate_score(skills, text)
    return {"skills": skills, "score": score, "word_count": len(text.split())}
