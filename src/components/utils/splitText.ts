import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
}

gsap.registerPlugin(ScrollTrigger);

let splitTextTriggers: any[] = [];

export function cleanupSplitText() {
  splitTextTriggers.forEach((trigger) => trigger.kill());
  splitTextTriggers = [];
  ScrollTrigger.removeEventListener("refresh", setSplitText);
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
    }

    // Simple fade-in animation instead of SplitText
    para.anim = gsap.fromTo(
      para,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
      }
    );
    if (para.anim.scrollTrigger) {
      splitTextTriggers.push(para.anim.scrollTrigger);
    }
  });
  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
    }
    title.anim = gsap.fromTo(
      title,
      { autoAlpha: 0, y: 40, rotate: 5 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
      }
    );
    if (title.anim.scrollTrigger) {
      splitTextTriggers.push(title.anim.scrollTrigger);
    }
  });

  ScrollTrigger.addEventListener("refresh", setSplitText);
}