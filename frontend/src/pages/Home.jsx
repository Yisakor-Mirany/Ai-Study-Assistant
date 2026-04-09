import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { summarizeNotes, generateFlashcards, uploadNotesFile } from "../services/api";

export default function Home() {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const fileRef = useRef(null);
  const navigate = useNavigate();

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadLoading(true);
    setError(null);
    try {
      const data = await uploadNotesFile(file);
      setNotes(data.notes);
    } catch (err) {
      setError(`File upload failed: ${err.message}`);
    } finally {
      setUploadLoading(false);
      e.target.value = "";
    }
  };

  const handleGenerate = async () => {
    if (!notes.trim()) {
      setError("Please enter or upload your study notes first.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const [summaryData, flashcardsData] = await Promise.all([
        summarizeNotes(notes),
        generateFlashcards(notes),
      ]);
      navigate("/results", { state: { notes, summaryData, flashcardsData } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Study Smarter with AI
        </h1>
        <p className="text-gray-500 max-w-md mx-auto">
          Paste your notes below and instantly generate summaries, flashcards, and get
          answers to your questions.
        </p>
      </div>

      {/* Notes input card */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title mb-0">Your Study Notes</h2>
          <button
            className="btn-secondary text-xs"
            onClick={() => fileRef.current?.click()}
            disabled={uploadLoading}
          >
            {uploadLoading ? "Uploading…" : "📎 Upload file"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.pdf"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your study notes here… (minimum 10 characters)"
          rows={12}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-y"
        />

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{notes.length} characters</span>
          <button
            className="btn-primary"
            onClick={handleGenerate}
            disabled={loading || notes.trim().length < 10}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating…
              </>
            ) : (
              "✨ Generate Study Materials"
            )}
          </button>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Feature cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: "📝", title: "Smart Summaries", desc: "Concise summaries and key bullet points extracted from your notes." },
          { icon: "🃏", title: "Flashcards", desc: "Auto-generated Q&A cards to help you test yourself." },
          { icon: "💬", title: "Q&A Mode", desc: "Ask questions and get answers strictly grounded in your notes." },
        ].map((f) => (
          <div key={f.title} className="card text-center">
            <div className="text-3xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-1">{f.title}</h3>
            <p className="text-xs text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
