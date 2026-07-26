/// <reference path="../.astro/types.d.ts" />

interface Window {
  fbq?: (...args: unknown[]) => void;
}

declare const fbq: ((...args: unknown[]) => void) | undefined;
