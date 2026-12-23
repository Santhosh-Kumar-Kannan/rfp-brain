# RFP Brain

React + Vite frontend with a FastAPI backend and a Postgres database.

```
frontend/            React 19 + TypeScript, built with Vite
backend/             FastAPI + SQLAlchemy, managed with uv
docker-compose.yml   Local Postgres
```

## Run in development

Start the database, then the two servers in separate terminals.

**Database** (Postgres 18 on `127.0.0.1:5432`, needs Docker):

```sh
docker compose up -d
```

The user, password and database are all `rfp_brain`. These defaults are for
local development only. Data is kept in the `postgres-data` Docker volume;
`docker compose down -v` deletes it.

**Backend** (http://127.0.0.1:8000, API docs at `/docs`):

```sh
cd backend
uv run alembic upgrade head
uv run fastapi dev src/rfp_brain_backend/main.py
```

`/api/health/db` reports whether the backend can reach the database. To point
at a different database, copy `backend/.env.example` to `backend/.env` and
edit `DATABASE_URL`.

**Frontend** (http://localhost:5173):

```sh
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api/*` to the backend, so the frontend calls
relative URLs such as `/api/health` and no CORS setup is needed.

## Database migrations

Schema changes are managed with Alembic. Define models as subclasses of `Base`
in `backend/src/rfp_brain_backend/db.py` (or import their modules in
`backend/migrations/env.py`), then from `backend/`:

```sh
uv run alembic revision --autogenerate -m "describe the change"
uv run alembic upgrade head
```

## Build the frontend

```sh
cd frontend
npm run build
```

The output goes to `frontend/dist/`.
