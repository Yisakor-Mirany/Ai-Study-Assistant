from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from app.schemas.schemas import (
    NotesRequest,
    SummaryResponse,
    FlashcardsResponse,
    QuestionRequest,
    AnswerResponse,
)
from app.services import ai_service
from app.utils.helpers import extract_text_from_upload

router = APIRouter(tags=["AI"])


@router.post("/summarize", response_model=SummaryResponse)
async def summarize(payload: NotesRequest):
    """Generate a summary and key bullet points from study notes."""
    try:
        return await ai_service.generate_summary(payload.notes)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@router.post("/flashcards", response_model=FlashcardsResponse)
async def create_flashcards(payload: NotesRequest):
    """Generate Q&A flashcards from study notes."""
    try:
        return await ai_service.generate_flashcards(payload.notes)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@router.post("/ask", response_model=AnswerResponse)
async def ask_question(payload: QuestionRequest):
    """Answer a question strictly based on the provided study notes."""
    try:
        return await ai_service.answer_question(payload.notes, payload.question)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@router.post("/upload-notes", response_model=dict)
async def upload_notes(file: UploadFile = File(...)):
    """
    Accept a .txt or .pdf file and return its extracted text.
    The client can then use the returned text in other endpoints.
    """
    contents = await file.read()
    if len(contents) > 5 * 1024 * 1024:  # 5 MB cap
        raise HTTPException(status_code=413, detail="File must be smaller than 5 MB.")
    try:
        text = extract_text_from_upload(contents, file.filename or "upload.txt")
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    return {"notes": text, "filename": file.filename, "character_count": len(text)}
