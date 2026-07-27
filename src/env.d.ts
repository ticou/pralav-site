/// <reference path="../.astro/types.d.ts" />

interface Window {
  fbq?: (...args: unknown[]) => void;
}

declare const fbq: ((...args: unknown[]) => void) | undefined;

/** toastify-js n'embarque pas de types. */
declare module 'toastify-js' {
  interface ToastifyOptions {
    text?: string;
    duration?: number;
    gravity?: 'top' | 'bottom';
    position?: 'left' | 'center' | 'right';
    close?: boolean;
    className?: string;
    style?: Partial<CSSStyleDeclaration> & Record<string, string>;
  }
  interface ToastifyInstance {
    showToast(): void;
    hideToast(): void;
  }
  const Toastify: (options: ToastifyOptions) => ToastifyInstance;
  export default Toastify;
}
