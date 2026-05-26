import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def seed():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["skillbytes"]

    await db.exams.drop(); await db.subjects.drop()
    await db.chapters.drop(); await db.questions.drop()

    exams = [
        {"_id": "e1", "name": "JEE Main", "description": "Engineering entrance"},
        {"_id": "e2", "name": "NEET", "description": "Medical entrance"},
    ]
    await db.exams.insert_many(exams)

    subjects = [
        {"_id": "s1", "exam_id": "e1", "name": "Physics"},
        {"_id": "s2", "exam_id": "e1", "name": "Mathematics"},
        {"_id": "s3", "exam_id": "e2", "name": "Biology"},
    ]
    await db.subjects.insert_many(subjects)

    chapters = [
        {"_id": "c1", "subject_id": "s1", "name": "Mechanics"},
        {"_id": "c2", "subject_id": "s1", "name": "Thermodynamics"},
        {"_id": "c3", "subject_id": "s2", "name": "Calculus"},
        {"_id": "c4", "subject_id": "s3", "name": "Cell Biology"},
    ]
    await db.chapters.insert_many(chapters)

    questions = [
        {"chapter_id": "c1", "text": "Newton's first law is about?",
         "options": ["Inertia","Acceleration","Force","Momentum"], "correct": 0},
        {"chapter_id": "c1", "text": "SI unit of force?",
         "options": ["Joule","Newton","Pascal","Watt"], "correct": 1},
        {"chapter_id": "c1", "text": "F = ma is Newton's which law?",
         "options": ["First","Second","Third","Zeroth"], "correct": 1},
        {"chapter_id": "c2", "text": "First law of thermodynamics is about?",
         "options": ["Entropy","Energy conservation","Heat death","Temperature"], "correct": 1},
        {"chapter_id": "c3", "text": "Derivative of x² is?",
         "options": ["x","2x","x²","2"], "correct": 1},
        {"chapter_id": "c4", "text": "Powerhouse of the cell?",
         "options": ["Nucleus","Ribosome","Mitochondria","Golgi"], "correct": 2},
    ]
    await db.questions.insert_many(questions)
    print("Seeded successfully!")

asyncio.run(seed())
8