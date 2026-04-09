from sqlalchemy.orm import Session
from app.models.models import StudySession, Flashcard
from app.schemas.schemas import SessionCreate, SessionOut, SessionListItem


def create_session(db: Session, payload: SessionCreate) -> StudySession:
    session = StudySession(
        title=payload.title,
        notes_text=payload.notes_text,
        summary=payload.summary,
    )
    db.add(session)
    db.flush()  # get the new id before inserting flashcards

    for card in payload.flashcards:
        db.add(Flashcard(
            session_id=session.id,
            question=card.question,
            answer=card.answer,
        ))

    db.commit()
    db.refresh(session)
    return session


def get_all_sessions(db: Session) -> list[SessionListItem]:
    sessions = db.query(StudySession).order_by(StudySession.created_at.desc()).all()
    return [
        SessionListItem(
            id=s.id,
            title=s.title,
            summary=s.summary,
            created_at=s.created_at,
            flashcard_count=len(s.flashcards),
        )
        for s in sessions
    ]


def get_session_by_id(db: Session, session_id: int) -> StudySession | None:
    return db.query(StudySession).filter(StudySession.id == session_id).first()
