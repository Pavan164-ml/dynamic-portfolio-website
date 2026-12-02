import type { ReactNode } from "react";
import "./styles/Career.css";

type CareerEntry = {
  role: string;
  company: string;
  date: string;
  points: ReactNode[];
};

const experience: CareerEntry[] = [
  {
    role: "Data Engineer",
    company: "Deloitte USI",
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
    role: "Senior Data Engineer (AI/GenAI Systems)",
    company: "Deloitte USI",
    date: "SEP 2025 – AUG 2026",
    points: [
      <>
        Partnered with business stakeholders to extend curated fact tables with
        new targeting attributes, improving quarterly audience targeting by{" "}
        <strong>10%</strong>.
      </>,
      <>
        Designed and operated MetaForge, a Databricks Asset Bundle-deployed
        metadata platform using Meta-Llama-3.3-70B, OpenAI-compatible serving
        endpoints, and Pydantic-validated outputs to generate descriptions and
        PII/PHI/PCI classification tags.
      </>,
      <>
        Grounded metadata with Databricks Vector Search across wiki, Git, and
        knowledge-transfer transcripts; added schema-enforced controls and
        SharePoint human review before Unity Catalog updates, orchestrated
        through the Databricks Jobs API.
      </>,
      <>
        Configured and tuned Databricks Genie spaces, table metadata, and
        business glossaries to improve governed natural-language analytics.
      </>,
    ],
  },
  {
    role: "AI Data Engineer",
    company: "InfoCepts",
    date: "SEP 2026 – PRESENT",
    points: [
      <>
        Own end-to-end agentic AI solution delivery in the Databricks ecosystem,
        from requirements and solution architecture through implementation and
        production delivery.
      </>,
      <>
        Lead delivery teams applying agentic AI, LLM, and RAG patterns to
        enterprise data and business workflows.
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
          {experience.map((entry) => (
            <article className="career-info-box" key={entry.role}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.role}</h4>
                  <h5>{entry.company}</h5>
                </div>
                <h3>{entry.date}</h3>
              </div>
              <ul className="career-points">
                {entry.points.map((point, index) => (
                  <li key={`${entry.role}-${index}`}>{point}</li>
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
