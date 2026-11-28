import { Link } from "react-router-dom";
import { StoryScene } from "./StoryScene";

export function ContactClose() {
  return (
    <StoryScene id="contact" scene="contact" labelledBy="contact-title">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
        <h2
          id="contact-title"
          className="font-display text-[clamp(3rem,10vw,10rem)] font-bold uppercase leading-[0.82] tracking-[-0.035em] text-ink"
        >
          HAVE SOMETHING IN MIND?
        </h2>

        <p className="mt-8 max-w-[60ch] text-lg leading-8 text-ink sm:text-xl">
          Have an idea, an opportunity, or just want to connect? I'd love to hear
          from you.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-frame transition-colors hover:opacity-90"
          >
            Get in touch
          </Link>
          <a
            href="https://github.com/vaisakh06"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-ink/25 px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </StoryScene>
  );
}
