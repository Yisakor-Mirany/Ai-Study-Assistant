from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import init_db
from app.routes.ai_routes import router as ai_router
from app.routes.session_routes import router as session_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Run startup tasks (DB init) then yield to handle requests."""
    init_db()
    yield


app = FastAPI(
    title="AI Study Assistant API",
    description="Generate summaries, flashcards, and Q&A from your study notes.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai_router)
app.include_router(session_router)


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok", "service": "AI Study Assistant API"}
