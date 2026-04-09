from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# AI request / response schemas
# ---------------------------------------------------------------------------

class NotesRequest(BaseModel):
    notes: str = Field(..., min_length=10, description="Study notes to process")

    model_config = {"json_schema_extra": {"example": {"notes": "Photosynthesis is the process..."}}}


class SummaryResponse(BaseModel):
    summary: str
    bullet_points: list[str]


class FlashcardItem(BaseModel):
    question: str
    answer: str


class FlashcardsResponse(BaseModel):
    flashcards: list[FlashcardItem]


class QuestionRequest(BaseModel):
    notes: str = Field(..., min_length=10)
    question: str = Field(..., min_length=3)


class AnswerResponse(BaseModel):
    answer: str
    source_found: bool


# ---------------------------------------------------------------------------
# Study Session schemas
# ---------------------------------------------------------------------------

class FlashcardCreate(BaseModel):
    question: str
    answer: str


class FlashcardOut(BaseModel):
    id: int
    question: str
    answer: str

    model_config = {"from_attributes": True}


class SessionCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    notes_text: str = Field(..., min_length=10)
    summary: Optional[str] = None
    flashcards: list[FlashcardCreate] = []


class SessionOut(BaseModel):
    id: int
    title: str
    notes_text: str
    summary: Optional[str]
    created_at: datetime
    flashcards: list[FlashcardOut] = []

    model_config = {"from_attributes": True}


class SessionListItem(BaseModel):
    id: int
    title: str
    summary: Optional[str]
    created_at: datetime
    flashcard_count: int = 0

    model_config = {"from_attributes": True}
