import type { HTMLAttributes, Ref } from "react";

/**
 * Sakuga VFX `<sakuga-button>` custom element (vendor `public/vendor/sakuga/button.js`,
 * unmodified). Primary CTA. Fires an ordinary `click`. `done()` is intentionally
 * NOT used for route navigation. Appearance is adapted via `--sk-*` CSS vars.
 */
export interface SakugaButtonAttributes extends HTMLAttributes<HTMLElement> {
  /** `secondary` renders the lighter variant; default primary. */
  variant?: "primary" | "secondary";
  /** `submit` inside a form; we use ordinary navigation, so `button`. */
  type?: string;
  disabled?: boolean;
  /** Applied to the host element. */
  class?: string;
  ref?: Ref<SakugaButtonElement>;
}

/** Imperative API on `<sakuga-button>`. `done()` ONLY after confirmed success. */
export interface SakugaButtonElement extends HTMLElement {
  done(hold?: number): void;
}

/** Sakuga `<sakuga-toast>` custom element (vendor `public/vendor/sakuga/toast.js`, unmodified). */
export interface SakugaToastAttributes extends HTMLAttributes<HTMLElement> {
  /** Display duration in seconds (vendor `duration`, default 2.6; ~4 = 4000ms). */
  duration?: number | string;
  class?: string;
  ref?: Ref<SakugaToastElement>;
}

/** Imperative API on `<sakuga-toast>`. */
export interface SakugaToastElement extends HTMLElement {
  show(message: string): void;
  hide(): void;
}

/** Sakuga `<sakuga-progress>` custom element (vendor `public/vendor/sakuga/progress.js`, unmodified). */
export interface SakugaProgressAttributes extends HTMLAttributes<HTMLElement> {
  /** 0..1 progress (also used as initial value). */
  value?: number | string;
  /** Accessible label. */
  label?: string;
  /** NOT used here; vendor self-demo attribute. */
  demo?: boolean;
  class?: string;
}

/** Imperative API on `<sakuga-progress>`. */
export interface SakugaProgressElement extends HTMLElement {
  /** Set genuine progress 0..1 (`set(n, instant?)`). */
  set(n: number, instant?: boolean): void;
  /** Reset to 0. */
  reset(): void;
}

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": SakugaButtonAttributes;
      "sakuga-progress": SakugaProgressAttributes;
      "sakuga-toast": SakugaToastAttributes;
    }
  }
}

declare global {
  interface Window {
    /** Shared Sakuga core (vendor; first component loaded sets it, rest reuse it). */
    SakugaFX?: unknown;
  }
}

