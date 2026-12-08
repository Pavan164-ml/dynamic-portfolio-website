import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const dataEngineeringTools = [
  { tool: "Python / PySpark", use: "Pipelines & transforms" },
  { tool: "Apache Spark / Spark SQL", use: "Distributed compute" },
  { tool: "Databricks / Delta Lake", use: "Lakehouse pipelines" },
  { tool: "Databricks Jobs", use: "Native orchestration" },
  { tool: "Apache Airflow", use: "Workflow orchestration" },
  { tool: "dbt / MetricFlow", use: "SQL transforms & metrics" },
  { tool: "AWS EMR / S3", use: "Cloud compute & storage" },
  { tool: "Unity Catalog", use: "Governance & access" },
  { tool: "GitHub Actions", use: "CI/CD automation" },
];

const aiEngineeringTools = [
  "Agentic AI & architecture",
  "MCP",
  "LangGraph",
  "LangChain",
  "RAG pipelines",
  "Vector Search",
  "Databricks Genie",
  "Mosaic AI",
  "Databricks Apps",
  "OpenAI models",
  "Claude models",
  "Google Gemini API",
  "Ollama",
  "MLflow",
  "FastAPI",
  "Pydantic",
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const cards = containerRef.current.filter(
      (container): container is HTMLDivElement => container !== null
    );
    const touchHandlers: Array<{
      container: HTMLDivElement;
      handler: () => void;
    }> = [];

    if (ScrollTrigger.isTouch) {
      cards.forEach((container) => {
        container.classList.remove("what-noTouch");
        const handler = () => handleClick(container);
        container.addEventListener("click", handler);
        touchHandlers.push({ container, handler });
      });
    }

    let activeCardIndex = -1;
    const setActiveCard = (index: number) => {
      if (activeCardIndex === index) return;
      activeCardIndex = index;
      cards.forEach((card, cardIndex) => {
        card.classList.toggle("what-content-active", cardIndex === index);
        card.classList.toggle("what-sibling", cardIndex !== index);
      });
    };
    const clearActiveCard = () => {
      activeCardIndex = -1;
      cards.forEach((card) => {
        card.classList.remove("what-content-active", "what-sibling");
      });
    };
    const scrollTrigger = ScrollTrigger.create({
      trigger: ".whatIDO",
      start: "top 75%",
      end: "bottom 25%",
      onUpdate: ({ progress }) => setActiveCard(progress < 0.5 ? 0 : cards.length - 1),
      onLeaveBack: clearActiveCard,
    });

    return () => {
      scrollTrigger.kill();
      touchHandlers.forEach(({ container, handler }) => {
        container.removeEventListener("click", handler);
      });
    };
  }, []);
  return (
    <section className="whatIDO" aria-label="What I do">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>{" "}
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>DATA ENGINEERING</h3>
              <h4>What I build</h4>
              <p>
                I build reliable, cloud-scale data platforms—from ingestion and
                transformation through orchestration and governance—so
                analytics and AI run on trusted, production-ready data.
              </p>
              <h5>Tools I use</h5>
              <div className="what-content-flex">
                {dataEngineeringTools.map(({ tool, use }) => (
                  <div className="what-tags what-tool-tag" key={tool}>
                    <span>{tool}</span>
                    <span className="what-tool-divider" aria-hidden="true">
                      |
                    </span>
                    <span className="what-tag-use">{use}</span>
                  </div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI ENGINEERING</h3>
              <h4>What I deliver</h4>
              <p>
                I build production GenAI and agentic systems that connect
                models to enterprise data using RAG, tool calling, and MCP—from
                architecture and evaluation through deployment.
              </p>
              <h5>Tools I use</h5>
              <div className="what-content-flex">
                {aiEngineeringTools.map((tool) => (
                  <div className="what-tags" key={tool}>
                    {tool}
                  </div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
