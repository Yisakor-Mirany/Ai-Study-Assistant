export default function SummarySection({ summary, bulletPoints }) {
  if (!summary) return null;

  return (
    <section className="card">
      <h2 className="section-title flex items-center gap-2">
        <span>📝</span> Summary
      </h2>
      <p className="text-gray-700 leading-relaxed mb-5">{summary}</p>

      {bulletPoints && bulletPoints.length > 0 && (
        <>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Key Points
          </h3>
          <ul className="space-y-2">
            {bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-700">
                <span className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-brand-500" />
                {point}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
