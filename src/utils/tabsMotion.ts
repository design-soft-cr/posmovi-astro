import { gsap } from "gsap";

// Una instancia por conjunto de pestañas; el último cambio interrumpe al anterior.
export function createTabsMotion() {
  const media = gsap.matchMedia();
  let play: (panel: HTMLElement) => void = () => {};
  let transition: (panels: HTMLElement[], index: number, previous: number) => void = () => {};

  media.add("(prefers-reduced-motion: no-preference)", () => {
    let timeline: gsap.core.Timeline | undefined;
    let touched: Element[] = [];
    const reset = () => {
      timeline?.kill();
      if (touched.length) gsap.set(touched, { clearProps: "opacity,visibility,filter,transform,willChange,zIndex" });
      touched = [];
    };
    transition = (panels, index, previous) => {
      reset();
      const incoming = panels[index];
      const outgoing = panels[previous];
      const inMedia = incoming.querySelector<HTMLElement>(".home-media");
      const outMedia = outgoing?.querySelector<HTMLElement>(".home-media");
      const outCopy = outgoing?.querySelector<HTMLElement>(".home-feature-copy");
      const parts = incoming.querySelectorAll<HTMLElement>(".home-feature-step, h3, .body-text");
      touched = [incoming, outgoing, inMedia, outMedia, outCopy, ...parts].filter((item): item is HTMLElement => !!item);
      gsap.set(incoming, { autoAlpha: 1, zIndex: 2 });
      if (outgoing && outgoing !== incoming) gsap.set(outgoing, { autoAlpha: 1, zIndex: 1 });
      if (outCopy) gsap.set(outCopy, { autoAlpha: 0 });
      timeline = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: reset });
      if (outMedia && outgoing !== incoming) timeline.to(outMedia, { opacity: 0, filter: "blur(8px)", scale: 1.03, duration: .6 }, 0);
      if (inMedia) timeline.fromTo(inMedia, { opacity: 0, filter: "blur(8px)", scale: 1.03 }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: .6 }, 0);
      timeline.fromTo(parts, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .06 }, 0);
    };
    // HomeAdmin también usa esta utilidad para la entrada de sus secciones.
    play = (panel) => {
      reset();
      const copy = panel.querySelectorAll<HTMLElement>(":scope > h2, :scope > .home-intro");
      touched = Array.from(copy);
      timeline = gsap.timeline({ onComplete: reset }).fromTo(copy, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .06, ease: "power3.out" });
    };
    return () => { reset(); play = () => {}; transition = () => {}; };
  });
  return { play: (panel: HTMLElement) => play(panel), transition: (panels: HTMLElement[], index: number, previous: number) => transition(panels, index, previous), dispose: () => media.revert() };
}
