import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSession } from "../services/api";
import SummarySection from "../components/SummarySection";
import FlashcardDeck from "../components/FlashcardDeck";
import QASection from "../components/QASection";
import LoadingSpinner from "../components/LoadingSpinner";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SessionDetail() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getSession(id)
      .then(setSession)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner message="Loading session…" />;

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <Link to="/sessions" className="btn-secondary">
          ← Back to Sessions
        </Link>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link
            to="/sessions"
            className="text-sm text-gray-500 hover:text-brand-600 mb-2 inline-block"
          >
            ← My Sessions
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{session.title}</h1>
          <p className="text-xs text-gray-400 mt-1">{formatDate(session.created_at)}</p>
        </div>
      </div>

      <SummarySection
        summary={session.summary}
        bulletPoints={[]}
      />

      <FlashcardDeck flashcards={session.flashcards} />

      <QASection notes={session.notes_text} />

      {/* Original notes toggle */}
      <details className="card cursor-pointer">
        <summary className="section-title mb-0 select-none">
          📄 Original Notes
        </summary>
        <p className="mt-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
          {session.notes_text}
        </p>
      </details>
    </div>
  );
}
