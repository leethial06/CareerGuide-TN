# CareerGuide TN

A full-stack career and college course recommendation web app for Tamil Nadu 12th-standard completed students.

## Tech Stack
- **Frontend:** React 18, Vite, Axios, React Router, CSS (responsive blue-purple theme)
- **Backend:** Python Flask REST API, PyJWT, Werkzeug PBKDF2-SHA256 hashing, PyMySQL
- **Database:** MySQL 8 (`students`, `courses`, `recommendations`, `admins`)

## 1. Database Setup
1. Start MySQL 8 and create the database/tables:
   ```sql
   SOURCE database/schema.sql;
   SOURCE database/seed.sql;
   ```
   *(Or run `python seed_admin.py` from `backend/` after configuring `.env`, which applies both SQL files and securely creates the admin account.)*

## 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit .env with your MySQL password, SECRET_KEY, and ADMIN_PASSWORD
python seed_admin.py
python app.py
```
Backend runs at `http://localhost:5000`.

Verify DB & all APIs:
```bash
python test_api.py
```

## 3. Frontend Setup
```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## API Overview
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | Public | API & MySQL health check |
| GET | `/api/public/stats` | Public | Live counts for home page |
| POST | `/api/auth/register` | Public | Student registration |
| POST | `/api/auth/login` | Public | Student login |
| GET | `/api/auth/me` | Student | Current student profile |
| POST | `/api/admin/login` | Public | Admin login |
| GET | `/api/admin/stats` | Admin | Live dashboard analytics |
| GET | `/api/courses` | Public | List/search/filter courses |
| GET | `/api/courses/:id` | Public | Course details |
| POST/PUT/DELETE | `/api/courses[/:id]` | Admin | Course CRUD |
| GET/POST/PUT/DELETE | `/api/students[/:id]` | Admin (self read/update for student) | Student CRUD |
| POST | `/api/recommendations` | Public / Student | Generate & store recommendations |
| GET | `/api/recommendations/session/:id` | Public | View session results |
| GET | `/api/recommendations/history` | Student | Student recommendation history |
| GET | `/api/recommendations` | Admin | All recommendations |
