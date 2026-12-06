import "./styles/Work.css";
import WorkImage from "./WorkImage";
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

const projects: Project[] = [
  {
    title: "Genie Analytics",
    category: "Applied AI",
    description: "Governed self-service analytics on curated lakehouse data.",
    highlights: [
      <>Configured and fine-tuned Databricks Genie spaces for natural-language analytics.</>,
      <>Curated table metadata and business glossaries to improve query accuracy.</>,
    ],
    skills: ["Databricks Genie", "Databricks SQL", "Unity Catalog", "Semantic curation"],
    image: projectImage("genie-analytics.svg"),
  },
  {
    title: "Lakehouse Migration",
    category: "Data Engineering",
    description:
      "Modernized legacy Hadoop into a cross-cloud AWS and Azure Databricks Lakehouse.",
    highlights: [
      <>Standardized data on Delta Lake and the Medallion Architecture.</>,
      <>
        Built PySpark and Spark SQL pipelines processing <strong>tens of TB per day</strong>,
        supporting campaigns reaching <strong>500K+ weekly users across 100+ countries</strong>.
      </>,
      <>
        Used Apache Airflow as a core orchestrator alongside Databricks Jobs and
        Workflows; automated DAG-health reporting to save{" "}
        <strong>2 hours of manual effort per day</strong>.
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
      "Databricks Workflows",
      "AWS Athena",
    ],
    image: projectImage("lakehouse-migration.svg"),
  },
  {
    title: "Anomaly Detection",
    category: "Data Observability",
    description:
      "Azure Databricks Lakehouse Monitoring with custom trend analysis and reporting.",
    highlights: [
      <>
        Monitored <strong>8 production tables</strong> with Azure Databricks Lakehouse
        Monitoring and Unity Catalog.
      </>,
      <>Configured historical baselines to detect metric drift before downstream use.</>,
      <>Wrote custom scripts to analyze trends and generate monitoring reports.</>,
    ],
    skills: [
      "Azure Databricks",
      "Lakehouse Monitoring",
      "Unity Catalog",
      "Historical baselines",
      "Trend analysis",
      "Custom reporting scripts",
    ],
    image: projectImage("lakehouse-monitoring.svg"),
  },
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
    title: "Metaforge",
    category: "Metadata Automation",
    description:
      "LLM-assisted metadata enrichment and sensitive-data classification for Unity Catalog.",
    highlights: [
      <>
        Used Meta-Llama-3.3-70B and Pydantic-validated outputs to generate table and
        column descriptions plus PII/PHI/PCI tags.
      </>,
      <>
        Grounded outputs with Databricks Vector Search and added human review before
        catalog updates.
      </>,
      <>Packaged with Databricks Asset Bundles and orchestrated through the Databricks Jobs API.</>,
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
    image: projectImage("metaforge.svg"),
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
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <article className="work-box" key={project.title}>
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
              <WorkImage
                image={project.image}
                alt={`${project.title} project preview`}
                link={project.github}
                youtubeId={project.youtubeId}
                videoTitle={`${project.title} walkthrough`}
              />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;