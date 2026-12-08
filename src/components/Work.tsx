import "./styles/Work.css";
import WorkImage from "./WorkImage";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { architectures } from "./architectures";
import { workCardId } from "./workCardId";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  category: string;
  description: string;
  highlights: ReactNode[];
  skills: string[];
  image: string;
  /** YouTube video id for a high-level walkthrough (optional). */
  youtubeId?: string;
  /** Public repo link — personal projects only (optional). */
  github?: string;
};

const projectImage = (filename: string) =>
  `${import.meta.env.BASE_URL}images/projects/${filename}`;

const clientProjects: Project[] = [
  {
    title: "Lakehouse Migration",
    category: "Data Engineering",
    description:
      "Moved a legacy on-prem Hadoop platform to a cross-cloud AWS and Azure Databricks Lakehouse, with zero downtime.",
    highlights: [
      <>
        Rebuilt pipelines on Delta Lake and the Medallion Architecture, validating
        end to end while both systems ran in parallel.
      </>,
      <>
        PySpark and Spark SQL on EMR and Databricks, processing{" "}
        <strong>tens of TB per day</strong> for campaigns reaching{" "}
        <strong>500K+ weekly users across 100+ countries</strong>.
      </>,
      <>
        Orchestrated with Managed Airflow and Databricks Jobs; automated DAG-health
        monitoring saved <strong>2 hours of manual effort per day</strong>.
      </>,
    ],
    skills: [
      "AWS EMR",
      "Azure Databricks",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Apache Airflow",
      "Databricks Jobs",
      "AWS Athena",
    ],
    image: projectImage("lakehouse-migration.webp"),
  },
  {
    title: "Anomaly Detection",
    category: "Data Observability",
    description:
      "With the data in the cloud, the next step was making sure it could be trusted every day.",
    highlights: [
      <>
        Monitored <strong>8 production gold tables</strong> with Azure Databricks
        Lakehouse Monitoring and Unity Catalog.
      </>,
      <>
        Compared each day with the same weekday last week, using season-aware
        baselines so holiday dips didn't raise false alarms.
      </>,
      <>
        Sent warning and critical alerts by email and Slack, catching issues before
        Monday business reports.
      </>,
    ],
    skills: [
      "Azure Databricks",
      "Lakehouse Monitoring",
      "Unity Catalog",
      "Historical baselines",
      "Seasonality",
      "Email + Slack alerts",
    ],
    image: projectImage("lakehouse-monitoring.webp"),
  },
  {
    title: "Metaforge",
    category: "Metadata Automation",
    description:
      "Trusted tables still lacked meaning, so this gave them business-aware descriptions and sensitivity tags.",
    highlights: [
      <>
        Used Meta-Llama-3.3-70B with Pydantic-validated outputs to generate table and
        column descriptions plus PII/PHI/PCI tags.
      </>,
      <>
        Grounded with Databricks Vector Search across code, wikis, KT transcripts and
        business glossaries.
      </>,
      <>
        Human review before every Unity Catalog update; enriched{" "}
        <strong>10+ production tables</strong> that now power Genie.
      </>,
    ],
    skills: [
      "Meta-Llama-3.3-70B",
      "Databricks Vector Search",
      "Unity Catalog",
      "Pydantic",
      "Asset Bundles",
      "Databricks Jobs API",
      "Human-in-the-loop review",
    ],
    image: projectImage("metaforge.webp"),
  },
  {
    title: "Genie Analytics",
    category: "Applied AI",
    description:
      "Built on Metaforge's metadata so business users can ask questions in plain English.",
    highlights: [
      <>Configured Databricks Genie spaces on curated gold and dimension tables.</>,
      <>
        Tuned with instructions, business synonyms and join definitions, reaching{" "}
        <strong>95%+ accuracy</strong> on business questions.
      </>,
      <>Reach and revenue answers by country, product and OS, in seconds.</>,
    ],
    skills: [
      "Databricks Genie",
      "Databricks SQL",
      "Unity Catalog",
      "Metaforge metadata",
      "Semantic curation",
    ],
    image: projectImage("genie-analytics.webp"),
  },
];

const personalProjects: Project[] = [
  {
    title: "Lakemind",
    category: "AI Platform",
    description:
      "A local lakehouse platform combining structured analytics with retrieval-augmented generation.",
    highlights: [
      <>Orchestrated Dockerized Airflow and PySpark pipelines that write Parquet datasets.</>,
      <>Combined DuckDB SQL analytics with ChromaDB vector search across structured and unstructured data.</>,
      <>Built an Ollama-powered RAG service with FastAPI for context-grounded responses.</>,
    ],
    skills: [
      "Apache Airflow",
      "PySpark",
      "Parquet",
      "DuckDB",
      "ChromaDB",
      "Ollama",
      "RAG",
      "FastAPI",
      "Docker",
    ],
    image: projectImage("lakemind.svg"),
    youtubeId: "3KFPUpVdedc",
    github: "https://github.com/Pavan164-ml/LakeMind-AI-Powered-Lakehouse-Platform-",
  },
  {
    title: "Serverless AI",
    category: "Cloud & AI",
    description:
      "A serverless conversational AI application connecting AWS services with Google Gemini.",
    highlights: [
      <>Built a Python backend on AWS Lambda, API Gateway, and S3.</>,
      <>Integrated Gemini for low-latency, context-aware responses and designed for future RAG knowledge sources.</>,
    ],
    skills: ["AWS Lambda", "API Gateway", "Amazon S3", "Python", "Gemini API", "RAG"],
    image: projectImage("serverless-ai.svg"),
    youtubeId: "59LytDsZP8s",
    github: "https://github.com/Pavan164-ml/google-flash-chatbo",
  },
];

const groups = [
  {
    label: "Client initiatives · Deloitte",
    note: "One connected journey: migrate, monitor, enrich, then ask.",
    projects: clientProjects,
  },
  {
    label: "Personal projects",
    note: "Built on my own time, with code and walkthrough videos.",
    projects: personalProjects,
  },
];

const Work = () => {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.utils.toArray<HTMLElement>(".work-box").forEach((box) => {
          gsap.fromTo(
            box,
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: box,
                start: "top 84%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    );

    return () => media.revert();
  }, []);
  return (
    <section className="work-section" id="work" aria-label="My work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        {groups.map((group) => (
          <section className="work-group" key={group.label} aria-label={group.label}>
            <div className="work-group-head">
              <p className="work-group-label">{group.label}</p>
              <p className="work-group-note">{group.note}</p>
            </div>
            <div className="work-flex">
              {group.projects.map((project, index) => (
                <article
                  className="work-box"
                  key={project.title}
                  id={workCardId(project.title)}
                >
                  <div className="work-info">
                    <div className="work-title">
                      <span className="work-number">0{index + 1}</span>
                      <div>
                        <h3>{project.title}</h3>
                        <p className="work-category">{project.category}</p>
                      </div>
                    </div>
                    <p className="work-description">{project.description}</p>
                    <ul className="work-highlights">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <li key={`${project.title}-highlight-${highlightIndex}`}>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="work-skills"
                      aria-label={`Skills used for ${project.title}`}
                    >
                      <span className="work-skills-label">Skills</span>
                      <div className="work-skill-list">
                        {project.skills.map((skill) => (
                          <span className="work-skill" key={skill}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    {project.github && (
                      <a
                        className="work-code-link"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="disable"
                      >
                        <FaGithub /> View code <MdArrowOutward />
                      </a>
                    )}
                  </div>
                  <div className="work-media">
                    <WorkImage
                      image={project.image}
                      alt={`${project.title} project preview`}
                      link={project.github}
                      youtubeId={project.youtubeId}
                      videoTitle={`${project.title} walkthrough`}
                    />
                    {architectures[project.title] && (
                      <ArchitectureDiagram
                        title={project.title}
                        stages={architectures[project.title]}
                      />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Work;