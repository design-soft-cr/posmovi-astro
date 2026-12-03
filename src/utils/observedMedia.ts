type ObservedMediaState = {
  cleanupBound?: boolean;
  initQueued?: boolean;
  videoObserver?: IntersectionObserver;
  youtubeObserver?: IntersectionObserver;
  observedVideos?: WeakSet<Element>;
  observedYoutube?: WeakSet<Element>;
};

const globalState = globalThis as typeof globalThis & {
  __observedMediaState?: ObservedMediaState;
};

const mediaState = globalState.__observedMediaState ??= {};

const loadLazyVideo = (video: HTMLVideoElement): void => {
  if (video.dataset.loaded === "true") return;

  const source = video.dataset.src;
  if (!source) return;

  video.src = source;
  video.dataset.loaded = "true";
  video.removeAttribute("data-src");
  video.load();
};

const unloadLazyVideo = (video: HTMLVideoElement): void => {
  if (video.dataset.keepLoaded === "true") return;
  if (video.dataset.loaded !== "true") return;

  video.pause();
  video.removeAttribute("src");
  video.load();
  if (video.dataset.originalSrc) {
    video.dataset.src = video.dataset.originalSrc;
  }
  video.dataset.loaded = "false";
};

const buildYoutubeSrc = (videoId: string): string =>
  `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0&modestbranding=1&loop=1&playlist=${videoId}`;

const loadYoutubeIframe = (root: HTMLElement): void => {
  if (root.dataset.loaded === "true") return;

  const videoId = root.dataset.youtubeId;
  const iframe = root.querySelector<HTMLIFrameElement>("[data-youtube-iframe]");
  if (!videoId || !iframe) return;

  iframe.src = buildYoutubeSrc(videoId);
  root.dataset.loaded = "true";
};

const unloadYoutubeIframe = (root: HTMLElement): void => {
  if (root.dataset.loaded !== "true") return;

  const iframe = root.querySelector<HTMLIFrameElement>("[data-youtube-iframe]");
  if (!iframe) return;

  iframe.src = "";
  root.dataset.loaded = "false";
};

const getVideoObserver = (): IntersectionObserver => {
  if (mediaState.videoObserver) return mediaState.videoObserver;

  mediaState.videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target as HTMLVideoElement;

      if (entry.isIntersecting) {
        loadLazyVideo(video);
        void video.play().catch(() => {});
        return;
      }

      video.pause();
      unloadLazyVideo(video);
    });
  }, {
    root: null,
    rootMargin: "180px 0px",
    threshold: 0.2
  });

  return mediaState.videoObserver;
};

const getYoutubeObserver = (): IntersectionObserver => {
  if (mediaState.youtubeObserver) return mediaState.youtubeObserver;

  mediaState.youtubeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const root = entry.target as HTMLElement;

      if (entry.isIntersecting) {
        loadYoutubeIframe(root);
        return;
      }

      unloadYoutubeIframe(root);
    });
  }, {
    root: null,
    rootMargin: "220px 0px",
    threshold: 0.35
  });

  return mediaState.youtubeObserver;
};

const bindObservedMediaCleanup = (): void => {
  if (mediaState.cleanupBound) return;
  mediaState.cleanupBound = true;

  document.addEventListener("astro:before-swap", () => {
    mediaState.videoObserver?.disconnect();
    mediaState.youtubeObserver?.disconnect();
    mediaState.videoObserver = undefined;
    mediaState.youtubeObserver = undefined;
    mediaState.observedVideos = new WeakSet<Element>();
    mediaState.observedYoutube = new WeakSet<Element>();
  });
};

const runObservedMedia = (): void => {
  mediaState.initQueued = false;
  bindObservedMediaCleanup();

  const videoObserver = getVideoObserver();
  const youtubeObserver = getYoutubeObserver();
  const observedVideos = mediaState.observedVideos ??= new WeakSet<Element>();
  const observedYoutube = mediaState.observedYoutube ??= new WeakSet<Element>();

  document.querySelectorAll<HTMLVideoElement>("video[data-observed-video]").forEach((video) => {
    if (!video.dataset.originalSrc && video.dataset.src) {
      video.dataset.originalSrc = video.dataset.src;
    }

    if (observedVideos.has(video)) return;
    observedVideos.add(video);
    videoObserver.observe(video);
  });

  document.querySelectorAll<HTMLElement>("[data-youtube-observer]").forEach((root) => {
    if (observedYoutube.has(root)) return;
    observedYoutube.add(root);
    youtubeObserver.observe(root);
  });
};

export const initObservedMedia = (): void => {
  if (mediaState.initQueued) return;
  mediaState.initQueued = true;

  window.requestAnimationFrame(runObservedMedia);
};
