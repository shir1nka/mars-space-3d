"""Seed script to populate the database with initial test data.
Run with: python -m app.seed
"""
import asyncio
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import async_session_factory
from app.core.security import get_password_hash
from app.models.user import User, Student, UserRole
from app.models.course import Course, CourseElement
from app.models.gamification import Badge
from app.models.shop import ShopItem


async def seed():
    async with async_session_factory() as db:
        # Check if already seeded
        result = await db.execute(select(User).limit(1))
        if result.scalar_one_or_none():
            print("Database already seeded, skipping.")
            return

        # Users & Students
        users_data = [
            ("+998901234567", "password123", "Алишер", "Каримов"),
            ("+998907654321", "password123", "Зарина", "Азимова"),
            ("+998905555555", "password123", "Тимур", "Рахимов"),
            ("+998904444444", "password123", "Малика", "Юсупова"),
        ]

        students = []
        for phone, pw, first, last in users_data:
            user = User(
                phone=phone,
                password_hash=get_password_hash(pw),
                role=UserRole.STUDENT,
            )
            db.add(user)
            await db.flush()

            student = Student(
                user_id=user.id,
                first_name=first,
                last_name=last,
                coins=100 + users_data.index((phone, pw, first, last)) * 50,
                xp=1000 + users_data.index((phone, pw, first, last)) * 200,
                level=1 + users_data.index((phone, pw, first, last)),
            )
            db.add(student)
            await db.flush()
            students.append(student)

        # Courses
        courses_data = [
            ("Python для начинающих", "Основы программирования на Python: переменные, циклы, функции", "🐍"),
            ("Веб-разработка", "HTML, CSS, JavaScript, React — создай свой первый сайт", "🌐"),
            ("Алгоритмы и структуры данных", "Научись решать сложные задачи эффективно", "🧠"),
            ("Базы данных", "SQL, PostgreSQL, проектирование БД", "🗄️"),
        ]

        courses = []
        for title, desc, _ in courses_data:
            course = Course(title=title, description=desc)
            db.add(course)
            await db.flush()
            courses.append(course)

            # Add elements
            for i in range(5):
                elem = CourseElement(
                    course_id=course.id,
                    title=f"Урок {i + 1}: {title} — модуль {i + 1}",
                    content=f"Содержание урока {i + 1} по теме «{title}»",
                    order=i + 1,
                )
                db.add(elem)

        # Badges
        badges_data = [
            ("Первый шаг", "Заверши первый урок", "🏅", 100),
            ("Звездный ученик", "Набери 1000 XP", "⭐", 1000),
            ("Космический странник", "Посети 7 дней подряд", "🌙", None),
            ("Мастер кода", "Напиши 100 строк кода", "💻", 5000),
            ("Богач", "Собери 500 монет", "🪙", None),
        ]

        for name, desc, icon, xp in badges_data:
            badge = Badge(name=name, description=desc, icon_url=icon, required_xp=xp)
            db.add(badge)

        # Shop items
        items_data = [
            ("Космический скафандр", "Эксклюзивный скин для аватара", 500),
            ("Неоновый нимб", "Сияющий ореол вокруг профиля", 300),
            ("Ускорение опыта", "2x XP на 24 часа", 200),
            ("Тёмная материя", "Тёмная тема для профиля", 150),
            ("Золотая монета", "Множитель монет на 1 час", 100),
            ("Кристалл знаний", "Открывает скрытый урок", 400),
        ]

        for name, desc, price in items_data:
            item = ShopItem(name=name, description=desc, price_coins=price)
            db.add(item)

        await db.commit()
        print("Database seeded successfully!")
        print(f"  - {len(users_data)} users")
        print(f"  - {len(courses_data)} courses (5 lessons each)")
        print(f"  - {len(badges_data)} badges")
        print(f"  - {len(items_data)} shop items")


if __name__ == "__main__":
    asyncio.run(seed())
