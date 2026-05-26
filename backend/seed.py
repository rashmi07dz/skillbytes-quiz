import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def seed():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["skillbytes"]

    await db.exams.drop()
    await db.subjects.drop()
    await db.chapters.drop()
    await db.questions.drop()

    await db.exams.insert_many([
        {"_id": "e1", "name": "JEE Main", "description": "Engineering entrance exam"},
        {"_id": "e2", "name": "NEET", "description": "Medical entrance exam"},
        {"_id": "e3", "name": "UPSC", "description": "Civil services exam"},
    ])

    await db.subjects.insert_many([
        {"_id": "s1", "exam_id": "e1", "name": "Physics"},
        {"_id": "s2", "exam_id": "e1", "name": "Mathematics"},
        {"_id": "s3", "exam_id": "e1", "name": "Chemistry"},
        {"_id": "s4", "exam_id": "e2", "name": "Biology"},
        {"_id": "s5", "exam_id": "e2", "name": "Chemistry"},
        {"_id": "s6", "exam_id": "e3", "name": "General Knowledge"},
    ])

    await db.chapters.insert_many([
        {"_id": "c1", "subject_id": "s1", "name": "Mechanics"},
        {"_id": "c2", "subject_id": "s1", "name": "Thermodynamics"},
        {"_id": "c3", "subject_id": "s1", "name": "Optics"},
        {"_id": "c4", "subject_id": "s2", "name": "Calculus"},
        {"_id": "c5", "subject_id": "s2", "name": "Algebra"},
        {"_id": "c6", "subject_id": "s4", "name": "Cell Biology"},
        {"_id": "c7", "subject_id": "s4", "name": "Genetics"},
        {"_id": "c8", "subject_id": "s6", "name": "Indian History"},
    ])

    await db.questions.insert_many([
        {"chapter_id": "c1", "text": "Newton's first law is also called?", "options": ["Law of Inertia", "Law of Acceleration", "Law of Action", "Law of Gravity"], "correct": 0},
        {"chapter_id": "c1", "text": "SI unit of force is?", "options": ["Joule", "Newton", "Pascal", "Watt"], "correct": 1},
        {"chapter_id": "c1", "text": "F = ma represents Newton's?", "options": ["First Law", "Second Law", "Third Law", "Zeroth Law"], "correct": 1},
        {"chapter_id": "c1", "text": "A body at rest tends to remain at rest. This is?", "options": ["Inertia", "Momentum", "Impulse", "Velocity"], "correct": 0},
        {"chapter_id": "c2", "text": "First law of thermodynamics is based on?", "options": ["Entropy", "Energy conservation", "Pressure", "Temperature"], "correct": 1},
        {"chapter_id": "c2", "text": "Unit of temperature in SI system?", "options": ["Celsius", "Fahrenheit", "Kelvin", "Rankine"], "correct": 2},
        {"chapter_id": "c3", "text": "Speed of light in vacuum?", "options": ["3x10^6 m/s", "3x10^8 m/s", "3x10^10 m/s", "3x10^4 m/s"], "correct": 1},
        {"chapter_id": "c4", "text": "Derivative of x^2 is?", "options": ["x", "2x", "x^2", "2"], "correct": 1},
        {"chapter_id": "c4", "text": "Integration of 2x dx is?", "options": ["x", "x^2 + C", "2x^2", "x^2"], "correct": 1},
        {"chapter_id": "c5", "text": "What is the value of i^2?", "options": ["1", "-1", "0", "i"], "correct": 1},
        {"chapter_id": "c6", "text": "Powerhouse of the cell is?", "options": ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], "correct": 2},
        {"chapter_id": "c6", "text": "Cell wall is absent in?", "options": ["Plant cell", "Bacterial cell", "Animal cell", "Fungal cell"], "correct": 2},
        {"chapter_id": "c7", "text": "DNA stands for?", "options": ["Deoxyribose Nucleic Acid", "Deoxyribonucleic Acid", "Diribonucleic Acid", "None"], "correct": 1},
        {"chapter_id": "c8", "text": "Who was the first President of India?", "options": ["Nehru", "Rajendra Prasad", "Patel", "Ambedkar"], "correct": 1},
        {"chapter_id": "c8", "text": "India got independence in?", "options": ["1945", "1947", "1950", "1942"], "correct": 1},
    ])

    print("? Database seeded successfully!")
    print("   - 3 exams, 6 subjects, 8 chapters, 15 questions")

asyncio.run(seed())
