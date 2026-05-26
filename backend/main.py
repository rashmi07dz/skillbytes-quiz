from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import exams, quiz, analytics

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(exams.router, prefix="/api")
app.include_router(quiz.router, prefix="/api")
app.include_router(analytics.router, prefix="/api/analytics")

@app.get("/")
def root():
    return {"status": "SkillBytes API running"}
