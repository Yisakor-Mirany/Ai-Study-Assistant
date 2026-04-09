from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.schemas.schemas import SessionCreate, SessionOut, SessionListItem
from app.services import session_service

router = APIRouter(prefix="/sessions", tags=["Sessions"])


@router.post("", response_model=SessionOut, status_code=201)
def create_session(payload: SessionCreate, db: Session = Depends(get_db)):
    """Persist a new study session with optional summary and flashcards."""
    return session_service.create_session(db, payload)


@router.get("", response_model=list[SessionListItem])
def list_sessions(db: Session = Depends(get_db)):
    """Return all sessions sorted by most recent first."""
    return session_service.get_all_sessions(db)


@router.get("/{session_id}", response_model=SessionOut)
def get_session(session_id: int, db: Session = Depends(get_db)):
    """Return a single session with its flashcards."""
    session = session_service.get_session_by_id(db, session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found.")
    return session
