from fastapi import APIRouter
from database import db

router = APIRouter()

@router.get("/exams")
async def get_exams():
    exams = await db.exams.find().to_list(100)
    for e in exams:
        e["_id"] = str(e["_id"])
    return exams

@router.get("/exams/{exam_id}/subjects")
async def get_subjects(exam_id: str):
    subjects = await db.subjects.find({"exam_id": exam_id}).to_list(100)
    for s in subjects:
        s["_id"] = str(s["_id"])
    return subjects

@router.get("/subjects/{subject_id}/chapters")
async def get_chapters(subject_id: str):
    chapters = await db.chapters.find({"subject_id": subject_id}).to_list(100)
    for c in chapters:
        c["_id"] = str(c["_id"])
    return chapters

@router.get("/chapters/{chapter_id}/questions")
async def get_questions(chapter_id: str):
    questions = await db.questions.find({"chapter_id": chapter_id}).to_list(100)
    for q in questions:
        q["_id"] = str(q["_id"])
    return questions
