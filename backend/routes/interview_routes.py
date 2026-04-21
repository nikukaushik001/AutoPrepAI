"""
Interview question routes and answer evaluation.
"""
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from typing import List, Optional
from services.interview_service import get_questions, VALID_ROLES
from services.evaluation_service import evaluate_answer
from routes.dashboard_routes import record_session

router = APIRouter()


@router.get("/questions")
async def get_interview_questions(role: str = Query(..., description="Role: python | java | webdev")):
    """Return mock interview questions for the given role."""
    if not role:
        raise HTTPException(status_code=400, detail="'role' query parameter is required.")
    questions = get_questions(role)
    if not questions:
        raise HTTPException(
            status_code=404,
            detail=f"No questions found for role '{role}'. Valid roles: {', '.join(VALID_ROLES)}.",
        )
    return {"role": role, "questions": questions}


class EvaluateRequest(BaseModel):
    question: str
    answer: str
    keywords: Optional[List[str]] = []
    role: Optional[str] = "general"


@router.post("/evaluate-answer")
async def evaluate_answer_endpoint(body: EvaluateRequest):
    """Evaluate a candidate's answer and return feedback."""
    if not body.question.strip():
        raise HTTPException(status_code=400, detail="'question' field is required.")
    result = evaluate_answer(body.question, body.answer, body.keywords or [])
    record_session(body.role or "general", result["score"])
    return result
