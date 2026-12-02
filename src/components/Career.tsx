import type { ReactNode } from "react";
import "./styles/Career.css";

type CareerEntry = {
  role: string;
  company: string;
  level: string;
  date: string;
  isCurrent?: boolean;
  points: ReactNode[];
};

const experience: CareerEntry[] = [
  {
    role: "Data Engineer",
    company: "Deloitte USI",
    level: "Associate Analyst",
    date: "AUG 2022 – AUG 2025",
    points: [
      <>
        Led the migration from on-premises Hadoop to an AWS and Azure Databricks
        Lakehouse, standardizing on Delta Lake and the Medallion Architecture.
      </>,
      <>
        Built distributed PySpark and Spark SQL pipelines on AWS EMR and
        Databricks, processing <strong>tens of TB per day</strong> for campaigns
        reaching <strong>500K+ weekly users across 100+ countries</strong> and
        supporting initiatives worth <strong>$200M+ annually</strong>.
      </>,
      <>
        Implemented Azure Databricks Lakehouse Monitoring for{" "}
        <strong>8 production tables</strong>, using historical baselines and
        anomaly detection to surface metric drift; wrote custom scripts for
        trend analysis and reporting.
      </>,
      <>
        Used Apache Airflow as a core orchestration tool alongside Databricks
        Jobs and Workflows. Automated Airflow DAG health reporting every three
        hours, saving{" "}
        <strong>2 hours of manual effort per day</strong>, and ran large-scale
        analytics with AWS Athena.
      </>,
    ],
  },
  {
    role: "Data Engineer II",
    company: "Deloitte USI",
    level: "Analyst",
    date: "SEP 2025 – AUG 2026",
    points: [
      <>
        Partnered with business stakeholders to extend curated fact tables with
        new targeting attributes, improving quarterly audience targeting by{" "}
        <strong>10%</strong>.
      </>,
      <>
        Designed and operated <strong>MetaForge</strong>, a Databricks Asset
        Bundle-deployed metadata platform using Meta-Llama-3.3-70B,
        OpenAI-compatible serving endpoints, and{" "}
        <strong>Pydantic-validated outputs</strong> to generate descriptions
        and <strong>PII/PHI/PCI classification tags</strong>.
      </>,
      <>
        Grounded metadata with <strong>Databricks Vector Search</strong> across
        wiki, Git, and knowledge-transfer transcripts; added schema-enforced
        controls and <strong>SharePoint human review</strong> before Unity
        Catalog updates, orchestrated through the Databricks Jobs API.
      </>,
      <>
        Configured and tuned <strong>Databricks Genie</strong> spaces, table
        metadata, and business glossaries to improve{" "}
        <strong>governed natural-language analytics</strong>.
      </>,
    ],
  },
  {
    role: "AI Engineer",
    company: "InfoCepts",
    level: "Senior Executive",
    date: "Current",
    isCurrent: true,
    points: [
      <>
        Lead and own the team’s <strong>end-to-end delivery</strong> of an{" "}
        <strong>agentic AI solution</strong>, setting technical direction and
        guiding work from stakeholder discovery and architecture through
        implementation and production deployment.
      </>,
      <>
        Enable business stakeholders to ask questions in{" "}
        <strong>plain language</strong>. The agent{" "}
        <strong>deterministically translates</strong> each question into a data
        query, then returns a summarized, context-aware answer with support for
        follow-up questions.
      </>,
      <>
        Built and deployed the solution on <strong>Databricks</strong> across
        the stakeholder UI, agent backend, and{" "}
        <strong>Model Context Protocol (MCP)</strong> integrations, combining
        OpenAI APIs with Databricks Mosaic AI and MLflow.
      </>,
      <>
        Applied an <strong>adapter-based architecture</strong> to keep the
        agent and data layers decoupled, controlling the context available to
        the agent while preserving clear boundaries for data access. Established
        consistent coding standards and engineering practices across the team.
      </>,
    ],
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {[...experience].reverse().map((entry) => (
            <article
              className="career-info-box"
              key={`${entry.company}-${entry.level}`}
            >
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.role}</h4>
                  <h5>{entry.company}</h5>
                </div>
                <h3>{entry.level} · {entry.date}</h3>
                {entry.isCurrent && (
                  <span className="career-current-badge">Current role</span>
                )}
              </div>
              <ul className="career-points">
                {entry.points.map((point, index) => (
                  <li key={`${entry.company}-${entry.level}-${index}`}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
