export type MuseEventType = "hello" | "status" | "ping" | "click";

export interface MuseEventDetail {
  type: MuseEventType;
  message?: string;
}

const MUSE_EVENT_NAME = "muse:command";

export function dispatchMuseEvent(detail: MuseEventDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<MuseEventDetail>(MUSE_EVENT_NAME, { detail }));
}

export function subscribeMuseEvent(
  handler: (detail: MuseEventDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => {};

  const listener = (event: Event) => {
    const custom = event as CustomEvent<MuseEventDetail>;
    if (custom.detail) {
      handler(custom.detail);
    }
  };

  window.addEventListener(MUSE_EVENT_NAME, listener);
  return () => window.removeEventListener(MUSE_EVENT_NAME, listener);
}
