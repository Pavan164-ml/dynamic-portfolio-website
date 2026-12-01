import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX(): gsap.core.Timeline {
  const timeline = gsap.timeline();
  document.body.style.overflowY = "auto";
  if (smoother) {
    smoother.paused(false);
  }
  document.getElementsByTagName("main")[0].classList.add("main-active");
  timeline.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  // Simple text animations without SplitText
  const landingElements = [
    ".landing-eyebrow",
    ".landing-name",
    ".landing-role",
    ".landing-info-copy",
    ".landing-actions",
  ];

  landingElements.forEach((selector, index) => {
    timeline.fromTo(
      selector,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3 + index * 0.1,
      },
      "<"
    );
  });

  timeline.fromTo(
    ".landing-visual",
    { opacity: 0, y: 24, scale: 0.98 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
    },
    "<"
  );

  timeline.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    },
    "<"
  );
  return timeline;
}

export function cleanupInitialFX() {
  // gsap.killTweensOf can be used if needed
}