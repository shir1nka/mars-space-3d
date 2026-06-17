# Mars Space 3D

An interactive space-themed educational platform with 3D visuals built with React 19 and Three.js. Explore Mars, complete courses, and track your learning journey.

## Features

- 3D Mars scene with procedural generation (terrain, asteroid fields, space background)
- Interactive planetary visualization with Three.js
- Course browser and learning paths
- User authentication and profiles
- Rating and review system
- Blog with educational content
- Shopping / points system
- AI chatbot "Marsiana" for space-related questions
- Bilingual interface (Russian / Uzbek)
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend:** React 19, TypeScript 6, Vite 8, Tailwind CSS 4
- **3D Rendering:** Three.js 0.184, Zustand
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL
- **Other:** i18next (RU/UZ), Axios, React Router 7

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

## License

MIT
