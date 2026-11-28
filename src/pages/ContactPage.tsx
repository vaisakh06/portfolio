import { useEffect, useRef, useState, type FormEvent } from "react";
import { PageContainer } from "../components/layout/PageContainer";
import { PageMeta } from "../components/seo/PageMeta";
import { useRouteFocus } from "../hooks/useRouteFocus";
import { submitContact } from "../lib/contact";
import type { SakugaButtonElement, SakugaToastElement } from "../types/sakuga";

const MONO_LABEL =
  "font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em]";
const INPUT_CLS =
  "mt-2 w-full rounded-lg border border-ink/25 bg-frame px-4 py-3 text-ink placeholder:text-ink/50 transition-colors focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60";

const EMAIL = "vaisakhtg30@gmail.com";

const ONLINE = [
  { label: "GitHub", href: "https://github.com/vaisakh06" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vaisakhtg" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactPage() {
  useRouteFocus();

  const formRef = useRef<HTMLFormElement>(null);
  const sakugaBtnRef = useRef<SakugaButtonElement | null>(null);
  const toastRef = useRef<SakugaToastElement | null>(null);
  const pendingRef = useRef(false); // synchronous duplicate guard (not just React state)

  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const pending = status === "submitting";

  // Native-button fallback if the Sakuga custom element fails to load.
  const [sakugaReady, setSakugaReady] = useState<boolean>(
    () => typeof customElements !== "undefined" && !!customElements.get("sakuga-button"),
  );
  useEffect(() => {
    let cancelled = false;
    if (typeof customElements === "undefined") return;
    if (!customElements.get("sakuga-button")) {
      customElements
        .whenDefined("sakuga-button")
        .then(() => { if (!cancelled) setSakugaReady(true); })
        .catch(() => { /* missing vendor; native fallback remains */ });
    }
    return () => { cancelled = true; };
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pendingRef.current) return; // exactly one request per submission
    const form = event.currentTarget;

    // NOT calling done() on validation errors.
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      setFeedback("Please fill in all required fields with valid details.");
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const botcheck = String(data.get("botcheck") ?? ""); // Web3Forms honeypot

    pendingRef.current = true;
    setStatus("submitting");
    setFeedback(null);

    try {
      const result = await submitContact({ name, email, subject, message, botcheck });

      if (result.ok) {
        // Web3Forms CONFIRMED success -> official Sakuga `done()` ONLY here.
        // No artificial API delay; not called on validation/network/rejected/timeout.
        // Component is NOT unmounted/reset first, so animation isn't interrupted.
        sakugaBtnRef.current?.done?.();

        setStatus("success"); // label: MESSAGE SENT
        setFeedback("Message sent successfully!");
        form.reset(); // clear only after confirmed success

        // Official toast; persistent inline feedback retained; not duplicate-announced.
        toastRef.current?.show?.("Message sent successfully!");
      } else {
        setStatus("error"); // restore SEND MESSAGE + allow retry
        setFeedback(result.message); // preserve entered values on failure
        toastRef.current?.show?.("Couldn't send your message. Please try again.");
      }
    } finally {
      pendingRef.current = false; // always re-enable after settle
    }
  };

  const submitLabel = pending ? "SENDING..." : status === "success" ? "MESSAGE SENT" : "SEND MESSAGE";

  return (
    <div className="contact-page">
      <PageMeta
        title="Contact — Vaisakh TG"
        path="/contact"
        description="Get in touch with Vaisakh TG about projects, collaborations and opportunities."
      />
      <PageContainer>
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Left — introduction */}
          <section className="text-ink" aria-labelledby="contact-title">
            <p className={`${MONO_LABEL} text-accent`}>GET IN TOUCH</p>
            <h1
              id="contact-title"
              className="mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.035em] text-ink"
            >
              LET'S BUILD
              <br />
              SOMETHING.
            </h1>
            <p className="mt-6 max-w-[55ch] text-lg leading-8 text-ink/90">
              Have an idea, an opportunity, or just want to connect? I'd love to
              hear from you.
            </p>

            <div className="mt-10 border-t border-ink/15 pt-6">
              <h2 className={`${MONO_LABEL} text-accent`}>FIND ME ONLINE</h2>
              <ul className="mt-4 space-y-3">
                {ONLINE.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-baseline gap-3 font-mono text-[0.78rem] uppercase tracking-[0.1em] text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                    >
                      <span className="text-accent" aria-hidden="true">→</span>
                      <span>{link.label}</span>
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href={`mailto:${EMAIL}`}
                className="mt-4 inline-block font-mono text-[0.78rem] tracking-[0.04em] text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                {EMAIL}
              </a>
            </div>
          </section>

          {/* Right — contact form */}
          <section className="text-ink" aria-labelledby="contact-form-heading">
            <h2 id="contact-form-heading" className={`${MONO_LABEL} text-ink/70`}>
              SEND A MESSAGE
            </h2>

            <form
              ref={formRef}
              noValidate={false}
              onSubmit={onSubmit}
              className="mt-4 flex flex-col gap-5"
              aria-describedby="contact-form-feedback"
            >
              {/* Accessible validation summary */}
              <p id="contact-form-validation" role="alert" aria-live="polite" className="min-h-[1.25rem] font-mono text-[0.7rem] text-accent">
                {status === "error" && !pending ? (feedback ?? "") : ""}
              </p>

              <div>
                <label htmlFor="cf-name" className={`${MONO_LABEL} text-ink`}>Your name</label>
                <input id="cf-name" name="name" type="text" required disabled={pending} autoComplete="name" placeholder="John Doe" className={INPUT_CLS} />
              </div>

              <div>
                <label htmlFor="cf-email" className={`${MONO_LABEL} text-ink`}>Your email</label>
                <input id="cf-email" name="email" type="email" required disabled={pending} autoComplete="email" placeholder="john@example.com" className={INPUT_CLS} />
              </div>

              <div>
                <label htmlFor="cf-subject" className={`${MONO_LABEL} text-ink`}>Subject</label>
                <input id="cf-subject" name="subject" type="text" required disabled={pending} autoComplete="off" placeholder="What's on your mind?" className={INPUT_CLS} />
              </div>

              <div>
                <label htmlFor="cf-message" className={`${MONO_LABEL} text-ink`}>Your message</label>
                <textarea id="cf-message" name="message" required disabled={pending} rows={7} autoComplete="off" placeholder="Tell me a little about your idea..." className={`${INPUT_CLS} min-h-[10rem] resize-y`} />
              </div>

              {/* Web3Forms-compatible honeypot spam protection */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="cf-botcheck">Leave this field empty</label>
                <input id="cf-botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              {sakugaReady ? (
                <sakuga-button
                  ref={sakugaBtnRef}
                  className="sakuga-submit"
                  variant="primary"
                  type="submit"
                  disabled={pending}
                  aria-disabled={pending}
                >
                  {submitLabel}
                </sakuga-button>
              ) : (
                // Functional native-button fallback if Sakuga scripts fail to load.
                <button
                  type="submit"
                  disabled={pending}
                  aria-disabled={pending}
                  className="inline-flex items-center justify-center self-start rounded-full bg-accent px-6 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-frame transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitLabel}
                </button>
              )}

              {/* Persistent inline feedback (not duplicate-announced; toast is separate). */}
              <p id="contact-form-feedback" role="status" aria-live="off" className="font-mono text-[0.7rem] leading-5 text-ink/70">
                {feedback ?? ""}
              </p>
            </form>
          </section>
        </div>

        {/* ONE reusable Sakuga toast; not blocking; not layout space. */}
        <sakuga-toast ref={toastRef} className="contact-toast" duration={4} aria-hidden={false} />
      </PageContainer>
    </div>
  );
}
