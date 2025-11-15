# Feedback Management Dashboard

This workspace contains a Node/Express backend and a React (Vite) frontend for submitting and viewing feedback.

## Backend (server)

1. Open a terminal in `backend/`
2. Create a `.env` with `MONGO_URI` set to your MongoDB connection string.
3. Install and run:

```powershell
cd backend; npm install
npm run dev
```

Server will listen on `http://localhost:5000` by default.

## Frontend (React + Vite)

1. Open a terminal in `frontend/`
2. Install and run:

```powershell
cd frontend; npm install
npm run dev
```

The frontend will run on `http://localhost:5173` (Vite default) and expects the backend at `http://localhost:5000`.

If your backend is hosted elsewhere, create a file `.env` inside `frontend/` with:

```
VITE_API_BASE=https://your-backend.example.com
```
