import { useState } from "react";
import { askQuestion } from "../services/api";

export default function QASection({ notes }) {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await askQuestion(notes, question);
      setResult(data);
      setHistory((h) => [{ question, ...data }, ...h]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <section className="card">
      <h2 className="section-title flex items-center gap-2">
        <span>💬</span> Ask a Question
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Ask anything about your notes — the AI will only answer from what you provided.
      </p>

      <form onSubmit={handleAsk} className="flex gap-2 mb-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. What is the main cause of photosynthesis?"
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={loading || !question.trim()}
        >
          {loading ? "Asking…" : "Ask"}
        </button>
      </form>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700 mb-4">
          {error}
        </div>
      )}

      {/* Q&A history */}
      {history.length > 0 && (
        <div className="space-y-3">
          {history.map((item, idx) => (
            <div key={idx} className="rounded-lg bg-gray-50 border border-gray-200 p-4">
              <p className="text-sm font-semibold text-gray-700 mb-1">Q: {item.question}</p>
              <p className="text-sm text-gray-700 leading-relaxed">A: {item.answer}</p>
              {!item.source_found && (
                <p className="text-xs text-amber-600 mt-1">
                  ⚠ This answer could not be directly found in your notes.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
