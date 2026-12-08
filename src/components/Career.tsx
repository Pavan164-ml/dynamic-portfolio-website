import type { ReactNode } from "react";
import "./styles/Career.css";
import { workCardId } from "./workCardId";

type CareerEntry = {
  role: string;
  company: string;
  level: string;
  date: string;
  isCurrent?: boolean;
  points: ReactNode[];
  /** Titles of matching cards in My Work. */
  related?: string[];
};

const experience: CareerEntry[] = [
  {
    role: "Data Engineer",
    company: "Deloitte USI",
    level: "Associate Analyst",
    date: "AUG 2022 – AUG 2025",
    points: [
      <>
        Started in support, monitoring jobs on a legacy Hadoop platform, then moved
        into development.
      </>,
      <>
        Joined a 7-person migration team, owning machine telemetry ingestion and a
        major part of the customer CRM revenue module.
      </>,
      <>
        Took ownership of data quality, building monitoring and alerting for
        production tables.
      </>,
    ],
    related: ["Lakehouse Migration", "Anomaly Detection"],
  },
  {
    role: "Data Engineer II",
    company: "Deloitte USI",
    level: "Analyst",
    date: "SEP 2025 – AUG 2026",
    points: [
      <>Moved into AI and GenAI work on the same client platform.</>,
      <>
        Partnered with stakeholders to add targeting attributes to fact tables,
        improving quarterly audience targeting by <strong>10%</strong>.
      </>,
      <>
        Designed and ran the client's LLM metadata platform, then used it to power
        self-service analytics.
      </>,
    ],
    related: ["Metaforge", "Genie Analytics"],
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
    <section className="career-section section-container" aria-label="Career and experience">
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
            <article
              className="career-info-box"
              key={`${entry.company}-${entry.level}`}
            >
              <div className="career-info-in">
                <div className="career-role">
                  <h3 className="career-role-title">{entry.role}</h3>
                  <p className="career-company">{entry.company}</p>
                </div>
                <p className="career-date">{entry.level} · {entry.date}</p>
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
              {entry.related && (
                <div className="career-related">
                  <span className="career-related-label">Related work</span>
                  {entry.related.map((title) => (
                    <a
                      key={title}
                      className="career-related-chip"
                      href={`#${workCardId(title)}`}
                      data-cursor="disable"
                      onClick={(event) => {
                        event.preventDefault();
                        document
                          .getElementById(workCardId(title))
                          ?.scrollIntoView({ behavior: "smooth", block: "center" });
                      }}
                    >
                      {title} ↓
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
