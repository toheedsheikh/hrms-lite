# HRMS Lite

A lightweight Human Resource Management System (HRMS) built as a full-stack web application.

## 🚀 Live Demo (Assignment Submission)

- **Frontend Application**: [https://hrms-lite-vert.vercel.app](https://hrms-lite-vert.vercel.app)
- **Backend API Docs**: [https://hrms-backend-nfbi.onrender.com/docs](https://hrms-backend-nfbi.onrender.com/docs)
- **GitHub Repository**: [https://github.com/toheedsheikh/hrms-lite.git](https://github.com/toheedsheikh/hrms-lite.git)

## 🚀 One-Click Deployment

### Backend (Render)

1. Fork this repository.
2. Create a new **Web Service** on [Render](https://render.com/).
3. Connect your repository.
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Python Version**: 3.9+ (default)

### Frontend (Vercel)

1. Fork this repository.
2. Import project into [Vercel](https://vercel.com/).
3. Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Environment Variables**:
   - Add `VITE_API_URL` pointing to your deployed Render Backend URL (e.g. `https://hrms-lite-backend.onrender.com`).
   - _Note_: You will need to update `src/services/api.js` to use `import.meta.env.VITE_API_URL` if you want to use the env var, currently it is hardcoded to localhost for dev simplicity. (See instructions below).

## 🛠 Tech Stack

- **Frontend**: React (Vite), CSS Modules
- **Backend**: FastAPI (Python), SQLAlchemy, Pydantic
- **Database**: SQLite (Local) / Compatible with Postgres for Render
- **Deployment**: Vercel (Frontend), Render (Backend)

## 📦 Local Setup

### 1. Backend

```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 📚 API Endpoints

- `GET /employees`: List all employees
- `POST /employees`: Add new employee
- `DELETE /employees/{id}`: Remove employee
- `GET /attendance/{id}`: View attendance
- `POST /attendance`: Mark attendance (Present/Absent)
- `GET /dashboard`: View system statistics

## 📝 Configuration for Production

In `frontend/src/services/api.js`, update the `API_URL` before deploying if you are not using environment variables:

```javascript
const API_URL = "https://your-backend-app.onrender.com";
```

Or use `const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';` and set `VITE_API_URL` in Vercel.

## ⚠️ Limitations

- Single Admin User (No Authentication).
- SQLite Database is file-based (Data persists on Render Disk if configured, but ephemeral on free tier restarts). For production, replace SQLite with PostgreSQL on Render.

## 📄 License

MIT
