from fastapi import APIRouter
from database import db
from datetime import datetime, timezone
from bson import ObjectId

router = APIRouter()

@router.post("/quiz/start")
async def start_quiz(data: dict):
    session = {
        "user_name": data.get("user_name", "Anonymous"),
        "chapter_id": data["chapter_id"],
        "started_at": datetime.now(timezone.utc),
        "completed": False,
        "responses": []
    }
    result = await db.quiz_sessions.insert_one(session)
    return {"session_id": str(result.inserted_id)}

@router.post("/quiz/answer")
async def submit_answer(data: dict):
    response = {
        "question_id": data["question_id"],
        "selected_option": data["selected_option"],
        "is_correct": data["is_correct"],
        "shown_at": data["shown_at"],
        "answered_at": datetime.now(timezone.utc).isoformat(),
        "response_duration_ms": data["response_duration_ms"]
    }
    await db.quiz_sessions.update_one(
        {"_id": ObjectId(data["session_id"])},
        {"$push": {"responses": response}}
    )
    return {"ok": True}

@router.post("/quiz/complete")
async def complete_quiz(data: dict):
    await db.quiz_sessions.update_one(
        {"_id": ObjectId(data["session_id"])},
        {"$set": {"completed": True, "completed_at": datetime.now(timezone.utc)}}
    )
    return {"ok": True}
