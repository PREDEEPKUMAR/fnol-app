# FNOL App

A **First Notice of Loss (FNOL)** insurance claims management application built with **FastAPI** (Python) and **React** (TypeScript).

## Features

- **Submit Claims** — File a new FNOL with policy number, claimant details, loss type, and description
- **Dashboard** — View claim statistics and recent submissions at a glance
- **Claims List** — Browse, filter, and search all submitted claims
- **Claim Details** — View full claim information and update status
- **Status Workflow** — Track claims through: Submitted → Under Review → Approved/Denied → Closed

## Tech Stack

| Layer    | Technology             |
| -------- | ---------------------- |
| Backend  | Python 3.11+, FastAPI  |
| Database | SQLite (SQLAlchemy)    |
| Frontend | React 19, TypeScript   |
| Bundler  | Vite                   |
| Styling  | Custom CSS             |

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 20+
- npm 10+

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`. Docs at `http://localhost:8000/docs`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## API Endpoints

| Method   | Endpoint             | Description          |
| -------- | -------------------- | -------------------- |
| `GET`    | `/health`            | Health check         |
| `POST`   | `/api/claims`        | Create a new claim   |
| `GET`    | `/api/claims`        | List all claims      |
| `GET`    | `/api/claims/{id}`   | Get claim details    |
| `PATCH`  | `/api/claims/{id}`   | Update claim status  |
| `DELETE` | `/api/claims/{id}`   | Delete a claim       |
| `GET`    | `/api/dashboard/stats` | Dashboard statistics |

## Project Structure

```
fnol-app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app entry point
│   │   ├── database.py      # Database configuration
│   │   ├── models.py        # SQLAlchemy models
│   │   ├── schemas.py       # Pydantic schemas
│   │   └── routes.py        # API routes
│   └── pyproject.toml
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── api.ts           # API client
│   │   ├── App.tsx          # Main app with routing
│   │   └── main.tsx         # Entry point
│   └── package.json
└── README.md
```

## License

MIT
