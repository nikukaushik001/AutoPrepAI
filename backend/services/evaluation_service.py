"""
Answer evaluation and feedback engine.
Uses word count and keyword presence to score answers.
"""
from typing import Dict, List


def evaluate_answer(question: str, answer: str, keywords: List[str]) -> Dict:
    """
    Evaluate a candidate's answer.

    Scoring breakdown (100 pts total):
    - 40 pts: keyword coverage
    - 30 pts: answer length (50-200 words is ideal)
    - 30 pts: clarity (no single-word / very short answers)
    """
    if not answer or not answer.strip():
        return _empty_response()

    answer_lower = answer.lower()
    words = answer.split()
    word_count = len(words)

    # Keyword score
    matched = [kw for kw in keywords if kw.lower() in answer_lower]
    keyword_score = (len(matched) / max(len(keywords), 1)) * 40

    # Length score
    if word_count < 10:
        length_score = 5
    elif word_count < 30:
        length_score = 15
    elif word_count <= 200:
        length_score = 30
    else:
        length_score = 20  # too verbose

    # Clarity score (simple heuristic)
    unique_words = len(set(w.lower() for w in words))
    diversity = unique_words / max(word_count, 1)
    clarity_score = min(diversity * 50, 30)

    total = round(keyword_score + length_score + clarity_score)

    strengths, weaknesses, suggestions = _generate_feedback(
        matched, keywords, word_count, total
    )

    return {
        "score": total,
        "word_count": word_count,
        "keywords_matched": matched,
        "strengths": strengths,
        "weaknesses": weaknesses,
        "suggestions": suggestions,
    }


def _empty_response() -> Dict:
    return {
        "score": 0,
        "word_count": 0,
        "keywords_matched": [],
        "strengths": [],
        "weaknesses": ["No answer provided."],
        "suggestions": ["Please write a detailed answer to receive feedback."],
    }


def _generate_feedback(
    matched: List[str],
    keywords: List[str],
    word_count: int,
    score: int,
) -> tuple:
    strengths: List[str] = []
    weaknesses: List[str] = []
    suggestions: List[str] = []

    # Keyword feedback
    if len(matched) >= len(keywords) * 0.8:
        strengths.append("Excellent keyword coverage — you addressed the core concepts.")
    elif len(matched) >= len(keywords) * 0.5:
        strengths.append("Good keyword coverage.")
    else:
        missing = [kw for kw in keywords if kw not in matched]
        weaknesses.append(f"Missing key concepts: {', '.join(missing[:4])}.")
        suggestions.append("Include the missing concepts in your answer.")

    # Length feedback
    if word_count < 10:
        weaknesses.append("Answer is too brief.")
        suggestions.append("Expand your answer with examples and explanations (aim for 50-200 words).")
    elif word_count < 30:
        weaknesses.append("Answer could be more detailed.")
        suggestions.append("Add concrete examples or code snippets to strengthen your answer.")
    elif word_count > 250:
        weaknesses.append("Answer is quite long — try to be more concise.")
        suggestions.append("Focus on the most important points and trim unnecessary content.")
    else:
        strengths.append("Good answer length — clear and appropriately detailed.")

    # Overall score feedback
    if score >= 80:
        strengths.append("Strong overall answer — well done!")
    elif score >= 60:
        strengths.append("Solid answer with room for improvement.")
    else:
        suggestions.append("Review the topic and try to incorporate more technical depth.")

    return strengths, weaknesses, suggestions
