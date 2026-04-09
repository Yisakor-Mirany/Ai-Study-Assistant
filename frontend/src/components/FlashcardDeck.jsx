import { useState } from "react";

function Flashcard({ card, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      className="w-full text-left rounded-xl border-2 border-gray-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      aria-label={`Flashcard ${index + 1}: ${flipped ? "showing answer" : "showing question"}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          {flipped ? "Answer" : "Question"}
        </span>
        <span className="text-xs text-gray-400">#{index + 1} — tap to flip</span>
      </div>
      <p className="text-gray-800 font-medium leading-relaxed">
        {flipped ? card.answer : card.question}
      </p>
    </button>
  );
}

export default function FlashcardDeck({ flashcards }) {
  const [showAll, setShowAll] = useState(false);

  if (!flashcards || flashcards.length === 0) return null;

  const visible = showAll ? flashcards : flashcards.slice(0, 4);

  return (
    <section className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title flex items-center gap-2 mb-0">
          <span>🃏</span> Flashcards
        </h2>
        <span className="text-sm text-gray-500">{flashcards.length} cards</span>
      </div>

      <p className="text-xs text-gray-400 mb-4">Tap a card to reveal the answer.</p>

      <div className="grid gap-3 sm:grid-cols-2">
        {visible.map((card, idx) => (
          <Flashcard key={idx} card={card} index={idx} />
        ))}
      </div>

      {flashcards.length > 4 && (
        <button
          onClick={() => setShowAll((s) => !s)}
          className="mt-4 text-sm text-brand-600 hover:underline font-medium"
        >
          {showAll ? "Show less" : `Show all ${flashcards.length} cards`}
        </button>
      )}
    </section>
  );
}
