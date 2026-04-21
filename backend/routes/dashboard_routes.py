"""
Dashboard data route — returns aggregated in-memory stats.
"""
from fastapi import APIRouter
from services.interview_service import QUESTIONS, VALID_ROLES

router = APIRouter()

# In-memory session counters
_stats: dict = {
    "total_sessions": 0,
    "roles_attempted": {},
    "avg_scores": {},
    "score_history": [],
}


def record_session(role: str, score: int):
    """Call this whenever an answer is evaluated to update stats."""
    _stats["total_sessions"] += 1
    _stats["roles_attempted"][role] = _stats["roles_attempted"].get(role, 0) + 1

    if role not in _stats["avg_scores"]:
        _stats["avg_scores"][role] = []
    _stats["avg_scores"][role].append(score)
    _stats["score_history"].append({"role": role, "score": score})


@router.get("/dashboard-data")
async def get_dashboard_data():
    """Return aggregated dashboard statistics."""
    role_counts = {r: _stats["roles_attempted"].get(r, 0) for r in VALID_ROLES}

    avg_by_role = {}
    for role in VALID_ROLES:
        scores = _stats["avg_scores"].get(role, [])
        avg_by_role[role] = round(sum(scores) / len(scores)) if scores else 0

    return {
        "total_sessions": _stats["total_sessions"],
        "questions_per_role": {r: len(QUESTIONS[r]) for r in VALID_ROLES},
        "roles_attempted": role_counts,
        "avg_score_by_role": avg_by_role,
        "score_history": _stats["score_history"][-20:],  # last 20 entries
    }
