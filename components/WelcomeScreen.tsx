"use client";

const SUGGESTIONS = [
  "What should be my purpose in life?",
  "How do I set a vision for my life?",
  "How can I build good character?",
  "What does maturity really mean?",
];

/** Shown before any messages exist: a friendly hero + clickable starter questions. */
export default function WelcomeScreen({
  onSelect,
}: {
  onSelect: (query: string) => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-2 text-center">
      {/* Gradient icon badge */}
      <div className="relative mb-6">
        <div className="absolute inset-0 -z-10 rounded-3xl bg-blue-500/30 blur-2xl" />
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* sparkle */}
            <path d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
            <path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8L19 14z" />
          </svg>
        </div>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Ask me anything
      </h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        Your AI mentor. Answers are grounded in the source library and come with
        citations you can check.
      </p>

      {/* Suggested starter questions */}
      <div className="mt-8 grid w-full max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2">
        {SUGGESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSelect(q)}
            className="group flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-3 text-left text-sm text-slate-700 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:text-slate-900"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-blue-500"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="line-clamp-2">{q}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
