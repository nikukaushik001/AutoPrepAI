"""
AutoPrep AI – FastAPI application entry point.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.resume_routes import router as resume_router
from routes.interview_routes import router as interview_router
from routes.dashboard_routes import router as dashboard_router

app = FastAPI(
    title="AutoPrep AI",
    description="AI-powered interview preparation: resume analysis, mock questions, and feedback.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(interview_router)
app.include_router(dashboard_router)


@app.get("/")
async def root():
    return {"message": "AutoPrep AI backend is running."}


@app.get("/health")
async def health():
    return {"status": "ok"}
