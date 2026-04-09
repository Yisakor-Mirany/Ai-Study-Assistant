import json
import os
from openai import AsyncOpenAI
from app.schemas.schemas import (
    SummaryResponse,
    FlashcardsResponse,
    FlashcardItem,
    AnswerResponse,
)

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")


async def _chat(system_prompt: str, user_content: str) -> str:
    """Send a chat completion request and return the raw content string."""
    response = await client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ],
        response_format={"type": "json_object"},
        temperature=0.3,
    )
    return response.choices[0].message.content


async def generate_summary(notes: str) -> SummaryResponse:
    system = (
        "You are an expert study assistant. Given study notes, produce a concise summary "
        "and a list of the most important bullet points. "
        "Respond ONLY with valid JSON matching this schema:\n"
        '{"summary": "<one-paragraph summary>", "bullet_points": ["<point>", ...]}'
    )
    raw = await _chat(system, f"Study notes:\n\n{notes}")
    data = json.loads(raw)
    return SummaryResponse(
        summary=data["summary"],
        bullet_points=data.get("bullet_points", []),
    )


async def generate_flashcards(notes: str) -> FlashcardsResponse:
    system = (
        "You are an expert study assistant. Given study notes, create between 5 and 15 "
        "high-quality Q&A flashcards that test understanding of the key concepts. "
        "Questions should be clear and concise. Answers should be accurate and brief. "
        "Respond ONLY with valid JSON matching this schema:\n"
        '{"flashcards": [{"question": "<q>", "answer": "<a>"}, ...]}'
    )
    raw = await _chat(system, f"Study notes:\n\n{notes}")
    data = json.loads(raw)
    cards = [FlashcardItem(**card) for card in data.get("flashcards", [])]
    return FlashcardsResponse(flashcards=cards)


async def answer_question(notes: str, question: str) -> AnswerResponse:
    system = (
        "You are a precise study assistant. Answer the user's question ONLY using information "
        "found in the provided study notes. Do not use outside knowledge. "
        "If the answer is not in the notes, say so clearly. "
        "Respond ONLY with valid JSON matching this schema:\n"
        '{"answer": "<answer text>", "source_found": true|false}'
    )
    user_content = f"Study notes:\n\n{notes}\n\n---\n\nQuestion: {question}"
    raw = await _chat(system, user_content)
    data = json.loads(raw)
    return AnswerResponse(
        answer=data["answer"],
        source_found=data.get("source_found", True),
    )
