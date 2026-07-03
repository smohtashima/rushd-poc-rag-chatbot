// Shared types for the chatbot UI and the /api/ask proxy.

export type Role = "user" | "bot";

/** A citation returned by the backend alongside an answer. */
export interface Citation {
  text: string;
  source: string;
  uri: string;
}

/** A single message rendered in the chat thread. */
export interface Message {
  id: string;
  role: Role;
  content: string;
  citations?: Citation[];
  /** Set on a bot message when the request failed, so the UI can style it as an error. */
  isError?: boolean;
}

/** Request body the browser sends to our /api/ask proxy. */
export interface AskRequest {
  query: string;
  sessionId?: string | null;
}

/** Shape of the upstream backend response (POST /api/v1/bot/ask/). */
export interface UpstreamResponse {
  success: boolean;
  data?: {
    answer: string;
    sessionId: string | null;
    citations?: Citation[];
  };
  message?: string;
}

/** Normalized response our proxy returns to the browser. */
export interface AskResponse {
  answer: string;
  sessionId: string | null;
  citations: Citation[];
}
