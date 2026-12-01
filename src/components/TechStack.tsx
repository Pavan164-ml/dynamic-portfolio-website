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

const image = (name: string) => `/images/tech/${name}.svg`;

const techGroups: { title: string; items: TechItem[] }[] = [
  {
    title: "Data Engineering",
    items: [
      { name: "Python", note: "Core language", color: "#ffd43b", icon: SiPython },
      {
        name: "Apache Spark",
        note: "Distributed compute",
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
        name: "Apache Airflow",
        note: "Workflow orchestration",
        color: "#00c7a2",
        icon: SiApacheairflow,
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
        note: "EMR · S3 · Athena · Glue · Lambda",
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
        name: "CI/CD",
        note: "GitHub Actions",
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
        name: "LLMs & Prompting",
        note: "Anthropic Claude",
        color: "#d97757",
        icon: SiAnthropic,
      },
      {
        name: "RAG Pipelines",
        note: "Retrieval augmented generation",
        color: "#1c9b73",
        icon: SiLangchain,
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
        name: "Pydantic",
        note: "Validated AI outputs",
        color: "#e92063",
        icon: SiPydantic,
      },
    ],
  },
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
          {techGroups.map((group, groupIndex) => (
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
