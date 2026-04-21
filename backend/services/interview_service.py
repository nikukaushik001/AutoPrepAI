"""
Interview question bank organised by role.
"""
from typing import List, Dict

QUESTIONS: Dict[str, List[Dict]] = {
    "python": [
        {"id": 1, "question": "What are Python decorators and how do you use them?",
         "keywords": ["decorator", "function", "wrap", "@", "closure"]},
        {"id": 2, "question": "Explain the difference between a list and a tuple in Python.",
         "keywords": ["mutable", "immutable", "list", "tuple", "hashable"]},
        {"id": 3, "question": "What is the GIL (Global Interpreter Lock)?",
         "keywords": ["GIL", "thread", "CPython", "concurrency", "multiprocessing"]},
        {"id": 4, "question": "How does Python manage memory?",
         "keywords": ["garbage", "reference counting", "heap", "allocation", "gc"]},
        {"id": 5, "question": "What are Python generators and when would you use them?",
         "keywords": ["yield", "generator", "iterator", "lazy", "memory"]},
        {"id": 6, "question": "Explain list comprehensions vs generator expressions.",
         "keywords": ["comprehension", "generator", "memory", "lazy", "syntax"]},
        {"id": 7, "question": "What is the difference between *args and **kwargs?",
         "keywords": ["args", "kwargs", "positional", "keyword", "unpack"]},
    ],
    "java": [
        {"id": 1, "question": "What is the difference between an abstract class and an interface in Java?",
         "keywords": ["abstract", "interface", "implement", "extends", "multiple inheritance"]},
        {"id": 2, "question": "Explain the concept of JVM, JDK, and JRE.",
         "keywords": ["JVM", "JDK", "JRE", "bytecode", "runtime"]},
        {"id": 3, "question": "What is the difference between == and .equals() in Java?",
         "keywords": ["equals", "reference", "value", "object", "compare"]},
        {"id": 4, "question": "Explain Java's garbage collection.",
         "keywords": ["garbage", "heap", "GC", "mark", "sweep", "generation"]},
        {"id": 5, "question": "What are Java Streams and how do you use them?",
         "keywords": ["stream", "filter", "map", "reduce", "lambda", "functional"]},
        {"id": 6, "question": "What is multithreading and how is it implemented in Java?",
         "keywords": ["thread", "runnable", "synchronized", "concurrent", "lock"]},
        {"id": 7, "question": "What are the SOLID principles?",
         "keywords": ["single", "open", "liskov", "interface", "dependency", "SOLID"]},
    ],
    "webdev": [
        {"id": 1, "question": "What is the difference between GET and POST HTTP methods?",
         "keywords": ["GET", "POST", "idempotent", "body", "URL", "safe"]},
        {"id": 2, "question": "Explain the CSS box model.",
         "keywords": ["margin", "padding", "border", "content", "box"]},
        {"id": 3, "question": "What is the virtual DOM in React?",
         "keywords": ["virtual DOM", "diff", "reconciliation", "performance", "React"]},
        {"id": 4, "question": "What is CORS and how do you handle it?",
         "keywords": ["CORS", "origin", "header", "preflight", "allow"]},
        {"id": 5, "question": "Explain the difference between localStorage and sessionStorage.",
         "keywords": ["localStorage", "sessionStorage", "persist", "session", "browser"]},
        {"id": 6, "question": "What are React hooks?",
         "keywords": ["useState", "useEffect", "hook", "functional component", "side effect"]},
        {"id": 7, "question": "What is REST and what are its constraints?",
         "keywords": ["REST", "stateless", "uniform interface", "resource", "HTTP"]},
    ],
}

VALID_ROLES = list(QUESTIONS.keys())


def get_questions(role: str) -> List[Dict]:
    """Return questions for the given role (case-insensitive)."""
    return QUESTIONS.get(role.lower(), [])
