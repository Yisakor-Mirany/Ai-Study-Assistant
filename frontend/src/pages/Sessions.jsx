import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSessions } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getSessions()
      .then(setSessions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner message="Loading your sessions…" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Study Sessions</h1>
        <Link to="/" className="btn-primary">
          + New Session
        </Link>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!error && sessions.length === 0 && (
        <div className="card text-center py-16">
          <p className="text-4xl mb-4">📚</p>
          <p className="text-gray-600 font-medium mb-2">No saved sessions yet</p>
          <p className="text-sm text-gray-400 mb-6">
            Generate study materials from your notes, then save a session.
          </p>
          <Link to="/" className="btn-primary">
            Start studying
          </Link>
        </div>
      )}

      <div className="space-y-3">
        {sessions.map((session) => (
          <Link
            key={session.id}
            to={`/sessions/${session.id}`}
            className="card flex items-start justify-between gap-4 hover:border-brand-300 hover:shadow-md transition-all group"
          >
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors truncate">
                {session.title}
              </h3>
              {session.summary && (
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {session.summary}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-2">{formatDate(session.created_at)}</p>
            </div>
            <div className="flex-shrink-0 text-right">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 text-brand-600 px-2.5 py-1 text-xs font-medium">
                🃏 {session.flashcard_count} cards
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
