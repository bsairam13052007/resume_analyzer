import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import Base, engine, SessionLocal
from app.database.seed import seed_db
from app.api import resumes, companies, jobs, analyses, comparison

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI Resume Eligibility & Job Matching API",
    description="Backend service for parsing resumes, matching skills, calculating eligibility scores, and providing AI career recommendations.",
    version="1.0.0"
)

# CORS Middleware
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(resumes.router)
app.include_router(companies.router)
app.include_router(jobs.router)
app.include_router(analyses.router)
app.include_router(comparison.router)

@app.on_event("startup")
def startup_event():
    logger.info("Initializing database tables and seed data...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_db(db)
    finally:
        db.close()
    logger.info("Application startup complete.")

@app.get("/")
def read_root():
    return {
        "status": "healthy",
        "service": "AI Resume Eligibility & Job Matching System",
        "docs": "/docs"
    }
