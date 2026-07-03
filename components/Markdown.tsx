import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders a bot answer as Markdown (headings, bold, lists, links, tables, etc.).
 * remark-gfm adds GitHub-flavored extras like autolinked URLs and tables.
 * Styling comes from the `prose` classes applied by the parent.
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Open all links in a new tab safely.
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
