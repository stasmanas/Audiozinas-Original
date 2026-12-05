type SoundCloudEvents = {
  READY: string;
  PLAY: string;
  PAUSE: string;
  FINISH: string;
};

export type SoundCloudWidget = {
  bind: (event: string, listener: () => void) => void;
  play: () => void;
  pause: () => void;
};

type SoundCloudApi = {
  Widget: ((iframe: HTMLIFrameElement) => SoundCloudWidget) & {
    Events: SoundCloudEvents;
  };
};

declare global {
  interface Window {
    SC?: SoundCloudApi;
  }
}

let apiPromise: Promise<SoundCloudApi> | null = null;

/**
 * Loads the SoundCloud Widget API once. The iframe itself is created with
 * auto_play, so a slow or blocked API never prevents the visible player from
 * working; it only removes the automatic FINISH callback.
 */
export function loadSoundCloudWidgetApi(): Promise<SoundCloudApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("SoundCloud player is browser-only"));
  }
  if (window.SC?.Widget) return Promise.resolve(window.SC);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://w.soundcloud.com/player/api.js";
    script.async = true;
    script.dataset.soundcloudWidgetApi = "true";
    script.addEventListener("load", () => {
      if (window.SC?.Widget) resolve(window.SC);
      else reject(new Error("SoundCloud Widget API did not initialise"));
    });
    script.addEventListener("error", () => reject(new Error("SoundCloud Widget API could not load")));
    document.head.appendChild(script);
  });

  return apiPromise;
}
