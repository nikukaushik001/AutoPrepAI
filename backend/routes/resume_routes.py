"""
Resume-related routes: upload + analyze.
"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from services.resume_service import (
    extract_text_from_file,
    analyze_resume,
    FALLBACK_RESUME,
)

router = APIRouter()

# In-memory store shared across requests
_resume_store: dict = {"text": ""}


class AnalyzeRequest(BaseModel):
    text: str = ""


@router.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    """Accept a PDF or TXT resume file and return its extracted text."""
    allowed = {".pdf", ".txt"}
    suffix = ""
    if file.filename:
        suffix = "." + file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""

    if suffix not in allowed:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload a PDF or TXT file.",
        )

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    text = extract_text_from_file(content, file.filename or "resume.txt")
    if not text.strip():
        text = FALLBACK_RESUME

    _resume_store["text"] = text
    return {"message": "Resume uploaded successfully.", "text": text}


@router.post("/analyze-resume")
async def analyze_resume_endpoint(body: AnalyzeRequest):
    """Analyze resume text (from request body or previously uploaded file)."""
    text = body.text.strip() if body.text.strip() else _resume_store.get("text", "")
    if not text.strip():
        text = FALLBACK_RESUME

    result = analyze_resume(text)
    return result
