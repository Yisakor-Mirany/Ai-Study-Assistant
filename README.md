# AI Study Assistant

A full-stack AI-powered web application that transforms your study notes into summaries, flashcards, and an interactive Q&A session.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18 + Vite + Tailwind CSS      |
| Backend   | FastAPI (Python 3.11+)              |
| Database  | PostgreSQL                          |
| ORM       | SQLAlchemy 2                        |
| AI        | OpenAI API (gpt-4o-mini by default) |

---

## Project Structure

```
Ai-Study-Assistant/
├── backend/
│   ├── app/
│   │   ├── main.py               # FastAPI app + CORS + lifespan
│   │   ├── database/
│   │   │   └── connection.py     # Engine, session factory, Base, init_db()
│   │   ├── models/
│   │   │   └── models.py         # SQLAlchemy ORM models
│   │   ├── schemas/
│   │   │   └── schemas.py        # Pydantic request/response schemas
│   │   ├── routes/
│   │   │   ├── ai_routes.py      # /summarize  /flashcards  /ask  /upload-notes
│   │   │   └── session_routes.py # /sessions CRUD
│   │   ├── services/
│   │   │   ├── ai_service.py     # OpenAI prompt logic
│   │   │   └── session_service.py# DB query helpers
│   │   └── utils/
│   │       └── helpers.py        # File extraction, title sanitiser
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/           # Navbar, SummarySection, FlashcardDeck, QASection, LoadingSpinner
│   │   ├── pages/                # Home, Results, Sessions, SessionDetail
│   │   ├── services/
│   │   │   └── api.js            # Axios wrapper for all API calls
│   │   ├── App.jsx               # Router setup
│   │   ├── main.jsx
│   │   └── index.css             # Tailwind directives + custom component classes
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js            # Dev proxy -> FastAPI :8000
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

---

## Database Schema

```sql
CREATE TABLE study_sessions (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(255)              NOT NULL,
    notes_text  TEXT                      NOT NULL,
    summary     TEXT,
    created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE flashcards (
    id          SERIAL PRIMARY KEY,
    session_id  INTEGER REFERENCES study_sessions(id) ON DELETE CASCADE,
    question    TEXT NOT NULL,
    answer      TEXT NOT NULL
);
```

> Tables are created automatically on startup via `SQLAlchemy Base.metadata.create_all()`.

---

## Setup Instructions

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- An OpenAI API key

---

### 1. Clone & configure

```bash
git clone <repo-url>
cd Ai-Study-Assistant
```

### 2. Backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY and DATABASE_URL

# Start the API server (tables are auto-created on first run)
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend

npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

> The Vite dev server proxies `/api/*` to `http://localhost:8000/*`, so no CORS issues during development.

---

## API Reference

### POST /summarize

**Request**
```json
{ "notes": "Photosynthesis is the process by which..." }
```

**Response**
```json
{
  "summary": "Photosynthesis converts light energy into chemical energy...",
  "bullet_points": [
    "Occurs in chloroplasts",
    "Requires sunlight, CO2, and water",
    "Produces glucose and oxygen"
  ]
}
```

---

### POST /flashcards

**Request**
```json
{ "notes": "..." }
```

**Response**
```json
{
  "flashcards": [
    { "question": "What is the primary pigment used in photosynthesis?", "answer": "Chlorophyll" },
    { "question": "What gas is released as a byproduct?", "answer": "Oxygen" }
  ]
}
```

---

### POST /ask

**Request**
```json
{ "notes": "...", "question": "What does chlorophyll do?" }
```

**Response**
```json
{
  "answer": "Chlorophyll absorbs light energy to power the photosynthesis reaction.",
  "source_found": true
}
```

---

### POST /sessions

**Request**
```json
{
  "title": "Biology Chapter 3",
  "notes_text": "...",
  "summary": "...",
  "flashcards": [
    { "question": "...", "answer": "..." }
  ]
}
```

**Response** - `201 Created` - full `SessionOut` object with `id`, `created_at`, etc.

---

### GET /sessions

Returns a list of all sessions (without full notes/flashcards):

```json
[
  {
    "id": 1,
    "title": "Biology Chapter 3",
    "summary": "...",
    "created_at": "2025-01-15T14:32:00Z",
    "flashcard_count": 8
  }
]
```

---

### GET /sessions/{id}

Returns the full session including all flashcards and original notes.

---

### POST /upload-notes

Accepts a `.txt` or `.pdf` file (multipart/form-data). Returns extracted text:

```json
{
  "notes": "Extracted text content...",
  "filename": "chapter3.pdf",
  "character_count": 4521
}
```

---

## Future Improvements

- **Authentication** - user accounts with JWT so each user only sees their own sessions
- **Note editing** - allow editing saved notes and regenerating materials
- **Spaced repetition** - track flashcard performance and schedule reviews (SM-2 algorithm)
- **Export** - download flashcards as CSV / Anki deck
- **Multiple note formats** - DOCX, Markdown, image OCR support
- **Streaming responses** - stream AI responses token-by-token for a better UX
- **Session search & tagging** - full-text search and tags/categories for organisation
- **Dark mode** - Tailwind `dark:` variant support
- **Docker Compose** - single-command local setup with `docker-compose up`
