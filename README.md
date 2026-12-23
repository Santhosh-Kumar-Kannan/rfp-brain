# RFP Brain

React + Vite frontend with a FastAPI backend.

```
frontend/   React 19 + TypeScript, built with Vite
backend/    FastAPI, managed with uv
```

## Run in development

Start the two servers in separate terminals.

**Backend** (http://127.0.0.1:8000, API docs at `/docs`):

```sh
cd backend
uv run fastapi dev src/rfp_brain_backend/main.py
```

**Frontend** (http://localhost:5173):

```sh
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api/*` to the backend, so the frontend calls
relative URLs such as `/api/health` and no CORS setup is needed.

## Build the frontend

```sh
cd frontend
npm run build
```

The output goes to `frontend/dist/`.
