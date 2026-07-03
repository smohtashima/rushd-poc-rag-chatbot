import type { Citation } from "@/lib/types";

/** "Sources" row shown under a bot answer: one clickable chip per cited document. */
export default function Citations({ citations }: { citations: Citation[] }) {
  if (!citations.length) return null;

  // De-duplicate by source filename (the same doc can be cited multiple times).
  const seen = new Set<string>();
  const unique = citations.filter((c) => {
    if (seen.has(c.source)) return false;
    seen.add(c.source);
    return true;
  });

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
      <span className="text-xs font-medium text-zinc-400">Sources</span>
      {unique.map((c, i) => (
        <a
          key={i}
          href={c.uri}
          target="_blank"
          rel="noopener noreferrer"
          title={c.text}
          className="max-w-[220px] truncate rounded-md bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900"
        >
          {c.source}
        </a>
      ))}
    </div>
  );
}
