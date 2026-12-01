import gsap from "gsap";

let scrollTriggers: any[] = [];

export function cleanupGsapScroll() {
  scrollTriggers.forEach((trigger) => trigger.kill());
  scrollTriggers = [];
}

export function setAllTimeline() {
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "bottom 15%",
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });
  scrollTriggers.push(careerTimeline.scrollTrigger);
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "0%" },
      { maxHeight: "100%", duration: 1 },
      0
    )

    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );
}
