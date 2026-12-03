type RevealAnimationState = {
  observer?: IntersectionObserver;
  observed?: WeakSet<Element>;
  cleanupBound?: boolean;
  initQueued?: boolean;
};

const globalState = globalThis as typeof globalThis & {
  __revealAnimationState?: RevealAnimationState;
};

const revealState = globalState.__revealAnimationState ??= {};

const getRevealObserver = (): IntersectionObserver => {
  if (revealState.observer) return revealState.observer;

  revealState.observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      const target = entry.target as HTMLElement;
      const videos = target.querySelectorAll<HTMLVideoElement>("video.lazy-video");
      videos.forEach((video) => {
        if (video.dataset.src) {
          video.src = video.dataset.src;
          video.removeAttribute("data-src");
        }
      });

      revealState.observer?.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: "0px 0px -28% 0px",
    threshold: 0.18
  });

  return revealState.observer;
};

const bindRevealCleanup = (): void => {
  if (revealState.cleanupBound) return;
  revealState.cleanupBound = true;

  document.addEventListener("astro:before-swap", () => {
    revealState.observer?.disconnect();
    revealState.observer = undefined;
    revealState.observed = new WeakSet<Element>();
  });
};

const splitAnimatedText = (el: HTMLElement): void => {
  if (el.dataset.splitted) return;
  el.dataset.splitted = "true";

  let wordIndex = 0;

  const processNode = (node: Node): void => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      if (!text || !text.trim()) return;

      const words = text.split(/(\s+)/);
      const fragment = document.createDocumentFragment();

      words.forEach((word) => {
        if (word.trim() === "") {
          fragment.appendChild(document.createTextNode(word));
          return;
        }

        const span = document.createElement("span");
        span.className = "reveal-word inline-block";
        span.style.setProperty("--word-index", wordIndex.toString());
        span.textContent = word;
        fragment.appendChild(span);
        wordIndex++;
      });

      node.parentNode?.replaceChild(fragment, node);
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE && !(node as Element).classList.contains("reveal-word")) {
      Array.from(node.childNodes).forEach(processNode);
    }
  };

  Array.from(el.childNodes).forEach(processNode);
};

const runRevealAnimations = (): void => {
  revealState.initQueued = false;
  bindRevealCleanup();

  document.querySelectorAll<HTMLElement>(".animate-text").forEach(splitAnimatedText);

  const observer = getRevealObserver();
  const observed = revealState.observed ??= new WeakSet<Element>();

  document.querySelectorAll(".animate-text, .animate-block").forEach((el) => {
    if (el.classList.contains("is-visible") || observed.has(el)) return;

    observed.add(el);
    observer.observe(el);
  });
};

export const initRevealAnimations = (): void => {
  if (revealState.initQueued) return;
  revealState.initQueued = true;

  window.requestAnimationFrame(runRevealAnimations);
};
