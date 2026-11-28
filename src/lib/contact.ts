/**
 * Reusable contact submission adapter (Phase 3C.2).
 *
 * Native Fetch API → Web3Forms. No extra dependencies, no custom backend.
 * Access key read ONLY from `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`
 * (never hardcoded, logged, or returned). Missing config -> typed failure.
 * Checks HTTP status AND response `success`. Handles network, invalid
 * response, and timeout. `access_key` is required + sufficient; never logged.
 *
 * NOTE: Vite exposes `VITE_*` env to the compiled frontend — treat as public;
 * not a secret. Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` locally and
 * in Cloudflare Pages env for production.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const DEFAULT_TIMEOUT_MS = 15000;
const FROM_NAME = "Vaisakh Portfolio";

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Web3Forms honeypot: empty = human; ignore/return ok-silent if filled. */
  botcheck?: string;
}

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "network" | "invalid-response" | "rejected" | "timeout"; message: string };

function getAccessKey(): string {
  // Never log or echo the key.
  const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  return typeof key === "string" ? key.trim() : "";
}

export async function submitContact(
  input: ContactSubmission,
  options: { timeoutMs?: number; signal?: AbortSignal } = {},
): Promise<ContactResult> {
  const accessKey = getAccessKey();
  if (!accessKey) {
    return { ok: false, reason: "not-configured", message: "Contact form isn't configured. Please try another way to reach me." };
  }

  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  // chain external signal
  if (options.signal) {
    if (options.signal.aborted) controller.abort();
    else options.signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject,
        message,
        from_name: FROM_NAME,
        // visitor email available for replies
        replyto: email,
        // Web3Forms honeypot spam protection (empty = human)
        botcheck: (input.botcheck ?? "").trim(),
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return { ok: false, reason: "rejected", message: `Submission failed (HTTP ${res.status}). Your message wasn't sent.` };
    }

    let data: unknown;
    try {
      data = await res.json();
    } catch {
      return { ok: false, reason: "invalid-response", message: "Unexpected response. Your message may not have been sent." };
    }

    const success = typeof data === "object" && data !== null && (data as { success?: unknown }).success === true;
    if (!success) {
      const msg = typeof data === "object" && data !== null && typeof (data as { message?: unknown }).message === "string"
        ? (data as { message: string }).message
        : "Submission was rejected. Your message wasn't sent.";
      return { ok: false, reason: "rejected", message: msg };
    }

    return { ok: true };
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return { ok: false, reason: "timeout", message: "The request timed out. Your message wasn't sent." };
    }
    return { ok: false, reason: "network", message: "Network error. Your message wasn't sent." };
  } finally {
    window.clearTimeout(timeout);
  }
}

