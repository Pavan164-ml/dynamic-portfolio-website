import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Genie Analytics",
    category: "Applied AI",
    image: "/images/projects/genie-analytics.svg",
  },
  {
    title: "Lakehouse Migration",
    category: "Data Engineering",
    image: "/images/projects/lakehouse-migration.svg",
  },
  {
    title: "Lakehouse Monitoring",
    category: "Data Observability",
    image: "/images/projects/lakehouse-monitoring.svg",
  },
  {
    title: "Lakemind",
    category: "AI Platform",
    image: "/images/projects/lakemind.svg",
  },
  {
    title: "Metaforge",
    category: "Metadata Automation",
    image: "/images/projects/metaforge.svg",
  },
  {
    title: "Serverless AI",
    category: "Cloud & AI",
    image: "/images/projects/serverless-ai.svg",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;
    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => {
          setTranslateX();
          return `+=${Math.ceil(
            Math.max(window.innerHeight * 1.5, translateX * 1.35)
          )}`;
        },
        scrub: 0.8,
        pin: true,
        pinType: !ScrollTrigger.isTouch ? "transform" : "fixed",
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -translateX,
      duration: 1,
    });
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>Data platforms, automation, and applied AI</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.title} project preview`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;