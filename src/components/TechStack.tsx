import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiApacheairflow,
  SiApachespark,
  SiDatabricks,
  SiDocker,
  SiDuckdb,
  SiFastapi,
  SiGithubactions,
  SiGooglegemini,
  SiLangchain,
  SiOllama,
  SiPostgresql,
  SiPydantic,
  SiPython,
} from "react-icons/si";
import { LuBrainCircuit, LuDatabase, LuSearch } from "react-icons/lu";
import "./styles/TechStack.css";

type TechItem = {
  name: string;
  note: string;
  color: string;
  icon?: IconType;
  image?: string;
};

const image = (name: string) =>
  `${import.meta.env.BASE_URL}images/tech/${name}.svg`;

const techGroups: { title: string; items: TechItem[] }[] = [
  {
    title: "Data Engineering",
    items: [
      { name: "Python", note: "Core language", color: "#ffd43b", icon: SiPython },
      {
        name: "Apache Spark",
        note: "Spark SQL & distributed compute",
        color: "#e25a1c",
        icon: SiApachespark,
      },
      {
        name: "PySpark",
        note: "Spark with Python",
        color: "#f0aa46",
        icon: SiApachespark,
      },
      {
        name: "Databricks",
        note: "Lakehouse platform",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Delta Lake",
        note: "Open table format",
        color: "#00d1c1",
        image: image("deltalake"),
      },
      {
        name: "Unity Catalog",
        note: "Governance & discovery",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Delta Live Tables",
        note: "Managed pipelines",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Databricks Jobs",
        note: "Native orchestration",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Amazon EMR",
        note: "Managed Spark processing",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "Amazon S3",
        note: "Cloud object storage",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "AWS Glue",
        note: "ETL & Data Catalog",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "Amazon Athena",
        note: "Serverless SQL analytics",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "AWS Lambda",
        note: "Event-driven serverless compute",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "Apache Airflow",
        note: "Workflow orchestration",
        color: "#00c7a2",
        icon: SiApacheairflow,
      },
      {
        name: "dbt",
        note: "SQL transformations",
        color: "#ff694b",
        icon: LuDatabase,
      },
      {
        name: "MetricFlow",
        note: "Semantic metrics",
        color: "#c2a4ff",
        icon: LuDatabase,
      },
      {
        name: "DuckDB",
        note: "In-process analytics",
        color: "#fff000",
        icon: SiDuckdb,
      },
      {
        name: "PostgreSQL",
        note: "Relational data",
        color: "#699eca",
        icon: SiPostgresql,
      },
    ],
  },
  {
    title: "Cloud & Engineering",
    items: [
      {
        name: "AWS",
        note: "Cloud services ecosystem",
        color: "#ff9900",
        image: image("aws"),
      },
      {
        name: "Azure Databricks",
        note: "Cloud data platform",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Docker",
        note: "Containers",
        color: "#2496ed",
        icon: SiDocker,
      },
      {
        name: "FastAPI",
        note: "Python APIs",
        color: "#009688",
        icon: SiFastapi,
      },
      {
        name: "GitHub Actions",
        note: "CI/CD automation",
        color: "#70a5ff",
        icon: SiGithubactions,
      },
    ],
  },
  {
    title: "AI & GenAI",
    items: [
      {
        name: "Agentic AI",
        note: "Tool-using agents",
        color: "#c2a4ff",
        icon: LuBrainCircuit,
      },
      {
        name: "Agentic Architecture",
        note: "Planning & tool orchestration",
        color: "#c2a4ff",
        icon: LuBrainCircuit,
      },
      {
        name: "MCP",
        note: "Model Context Protocol",
        color: "#8e75b2",
        icon: LuBrainCircuit,
      },
      {
        name: "LangGraph",
        note: "Stateful agent workflows",
        color: "#72a8ff",
        icon: SiLangchain,
      },
      {
        name: "LangChain",
        note: "LLM application framework",
        color: "#1c9b73",
        icon: SiLangchain,
      },
      {
        name: "LLMs & Prompting",
        note: "Anthropic Claude",
        color: "#d97757",
        icon: SiAnthropic,
      },
      {
        name: "RAG Pipelines",
        note: "Retrieval augmented generation",
        color: "#1c9b73",
        icon: LuSearch,
      },
      {
        name: "Vector Search",
        note: "Semantic retrieval",
        color: "#64c4ff",
        icon: LuSearch,
      },
      {
        name: "ChromaDB",
        note: "Vector database",
        color: "#7a52aa",
        icon: LuDatabase,
      },
      {
        name: "Ollama",
        note: "Local LLMs",
        color: "#f3eee9",
        icon: SiOllama,
      },
      {
        name: "Google Gemini API",
        note: "Generative AI",
        color: "#8e75b2",
        icon: SiGooglegemini,
      },
      {
        name: "Databricks Genie",
        note: "Natural-language analytics",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Mosaic AI",
        note: "Databricks AI platform",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "Databricks Apps",
        note: "Data & AI applications",
        color: "#ff5a43",
        icon: SiDatabricks,
      },
      {
        name: "OpenAI Models",
        note: "LLMs & tool calling",
        color: "#74aa9c",
        icon: LuBrainCircuit,
      },
      {
        name: "Claude Models",
        note: "Anthropic LLMs",
        color: "#d97757",
        icon: SiAnthropic,
      },
      {
        name: "MLflow",
        note: "Experiment & model lifecycle",
        color: "#0194e2",
        icon: LuBrainCircuit,
      },
      {
        name: "Pydantic",
        note: "Validated AI outputs",
        color: "#e92063",
        icon: SiPydantic,
      },
    ],
  },
];

const techGroupOrder = [
  "AI & GenAI",
  "Data Engineering",
  "Cloud & Engineering",
];

const TechStack = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`techstack${isVisible ? " is-visible" : ""}`}
      ref={sectionRef}
      aria-labelledby="techstack-title"
    >
      <div className="techstack-inner">
        <header className="techstack-heading">
          <p className="techstack-kicker">Tools I build with</p>
          <h2 id="techstack-title">
            My <span>Tech Stack</span>
          </h2>
          <p className="techstack-intro">
            Data platforms, cloud engineering and applied AI - all in one
            place.
          </p>
        </header>

        <div className="techstack-groups">
          {[...techGroups]
            .sort(
              (a, b) =>
                techGroupOrder.indexOf(a.title) -
                techGroupOrder.indexOf(b.title)
            )
            .map((group, groupIndex) => (
              <section
                className="techstack-group"
                key={group.title}
                aria-labelledby={`techstack-group-${groupIndex}`}
              >
                <div className="techstack-group-heading">
                  <h3 id={`techstack-group-${groupIndex}`}>{group.title}</h3>
                  <span>{String(group.items.length).padStart(2, "0")} skills</span>
                </div>
                <ul className="techstack-grid">
                  {group.items.map((skill, index) => {
                    const Icon = skill.icon;

                    return (
                      <li
                        className="tech-card"
                        key={skill.name}
                        style={{
                          transitionDelay: isVisible
                            ? `${groupIndex * 450 + index * 45}ms`
                            : "0ms",
                        }}
                      >
                        <span
                          className={`tech-card-mark${skill.image ? " has-image" : ""}`}
                          style={{ color: skill.color }}
                        >
                          {skill.image ? (
                            <img src={skill.image} alt="" loading="lazy" />
                          ) : (
                            Icon && <Icon aria-hidden="true" />
                          )}
                        </span>
                        <span className="tech-card-copy">
                          <span className="tech-card-name">{skill.name}</span>
                          <span className="tech-card-note">{skill.note}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
