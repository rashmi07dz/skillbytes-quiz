from fastapi import APIRouter
from database import db
from datetime import datetime, timezone, timedelta

router = APIRouter()

@router.get("/daily-active-users")
async def daily_active_users():
    since = datetime.now(timezone.utc) - timedelta(days=1)
    users = await db.quiz_sessions.distinct("user_name", {"started_at": {"$gte": since}})
    return {"daily_active_users": len(users)}

@router.get("/weekly-active-users")
async def weekly_active_users():
    since = datetime.now(timezone.utc) - timedelta(days=7)
    users = await db.quiz_sessions.distinct("user_name", {"started_at": {"$gte": since}})
    return {"weekly_active_users": len(users)}

@router.get("/questions-served")
async def questions_served():
    pipeline = [{"$unwind": "$responses"}, {"$count": "total"}]
    result = await db.quiz_sessions.aggregate(pipeline).to_list(1)
    return {"questions_served": result[0]["total"] if result else 0}

@router.get("/avg-response-time")
async def avg_response_time():
    pipeline = [
        {"$unwind": "$responses"},
        {"$group": {"_id": None, "avg_ms": {"$avg": "$responses.response_duration_ms"}}}
    ]
    result = await db.quiz_sessions.aggregate(pipeline).to_list(1)
    avg = result[0]["avg_ms"] if result else 0
    return {"avg_response_time_ms": round(avg)}

@router.get("/completion-rate")
async def completion_rate():
    total = await db.quiz_sessions.count_documents({})
    completed = await db.quiz_sessions.count_documents({"completed": True})
    rate = (completed / total * 100) if total > 0 else 0
    return {"completion_rate_pct": round(rate, 1), "total": total, "completed": completed}

@router.get("/peak-hours")
async def peak_hours():
    pipeline = [
        {"$group": {"_id": {"$hour": "$started_at"}, "count": {"$sum": 1}}},
        {"$sort": {"_id": 1}}
    ]
    result = await db.quiz_sessions.aggregate(pipeline).to_list(24)
    return {"peak_hours": [{"hour": r["_id"], "sessions": r["count"]} for r in result]}

@router.get("/summary")
async def summary():
    total = await db.quiz_sessions.count_documents({})
    completed = await db.quiz_sessions.count_documents({"completed": True})
    pipeline = [{"$unwind": "$responses"}, {"$count": "total"}]
    served = await db.quiz_sessions.aggregate(pipeline).to_list(1)
    since_week = datetime.now(timezone.utc) - timedelta(days=7)
    wau = await db.quiz_sessions.distinct("user_name", {"started_at": {"$gte": since_week}})
    avg_pipeline = [
        {"$unwind": "$responses"},
        {"$group": {"_id": None, "avg_ms": {"$avg": "$responses.response_duration_ms"}}}
    ]
    avg_result = await db.quiz_sessions.aggregate(avg_pipeline).to_list(1)
    return {
        "total_sessions": total,
        "completed_sessions": completed,
        "completion_rate": round(completed / total * 100, 1) if total else 0,
        "questions_served": served[0]["total"] if served else 0,
        "weekly_active_users": len(wau),
        "avg_response_time_ms": round(avg_result[0]["avg_ms"]) if avg_result else 0
    }
