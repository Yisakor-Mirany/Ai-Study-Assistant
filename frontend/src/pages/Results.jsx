import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SummarySection from "../components/SummarySection";
import FlashcardDeck from "../components/FlashcardDeck";
import QASection from "../components/QASection";
import { createSession } from "../services/api";

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(null);

  if (!state?.notes) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">No results to show.</p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Start a new session
        </button>
      </div>
    );
  }

  const { notes, summaryData, flashcardsData } = state;

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const title =
        summaryData?.bullet_points?.[0]?.slice(0, 80) ||
        notes.slice(0, 60) + "…";

      await createSession({
        title,
        notes_text: notes,
        summary: summaryData?.summary || null,
        flashcards: flashcardsData?.flashcards || [],
      });
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Study Results</h1>
        <div className="flex gap-3">
          <button className="btn-secondary" onClick={() => navigate("/")}>
            ← New Session
          </button>
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={saving || saved}
          >
            {saved ? "✓ Saved!" : saving ? "Saving…" : "💾 Save Session"}
          </button>
        </div>
      </div>

      {saveError && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {saveError}
        </div>
      )}

      {saved && (
        <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-700 flex items-center justify-between">
          Session saved successfully!
          <button
            className="underline text-green-700 hover:text-green-900"
            onClick={() => navigate("/sessions")}
          >
            View sessions →
          </button>
        </div>
      )}

      <SummarySection
        summary={summaryData?.summary}
        bulletPoints={summaryData?.bullet_points}
      />

      <FlashcardDeck flashcards={flashcardsData?.flashcards} />

      <QASection notes={notes} />
    </div>
  );
}
