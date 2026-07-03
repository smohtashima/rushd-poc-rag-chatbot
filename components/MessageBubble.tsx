import type { Message } from "@/lib/types";
import Markdown from "./Markdown";
import Citations from "./Citations";

/** Renders a single chat message: user as a blue pill, bot as a bordered answer card. */
export default function MessageBubble({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] whitespace-pre-wrap break-words rounded-lg bg-blue-600 px-3.5 py-2 text-sm text-white">
          {message.content}
        </div>
      </div>
    );
  }

  if (message.isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {message.content}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="prose prose-sm prose-slate max-w-none prose-headings:font-semibold prose-headings:text-slate-900 prose-p:text-slate-900 prose-li:text-slate-900 prose-strong:text-slate-900 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline">
        <Markdown>{message.content}</Markdown>
      </div>
      {message.citations && <Citations citations={message.citations} />}
    </div>
  );
}
