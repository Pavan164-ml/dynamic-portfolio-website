import "./styles/Career.css";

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
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Engineer</h4>
                <h5>Deloitte USI</h5>
              </div>
              <h3>AUG 2022-JUL 2025</h3>
            </div>
            <p>
              Led the migration from on-prem Hadoop to an AWS and Azure
              Databricks Lakehouse, then built Spark pipelines processing tens
              of TB/day for campaigns reaching 500K+ weekly users across 100+
              countries. Contributed to $200M+ annual initiatives, automated
              quality monitoring for 8 production tables, and saved 2 hours a
              day with Airflow health reporting.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Data Engineer</h4>
                <h5>Deloitte USI</h5>
              </div>
              <h3>AUG 2025-SEP 2026</h3>
            </div>
            <p>
              Extended curated fact tables to lift quarterly audience targeting
              by 10%. Designed and operated MetaForge, using Meta-Llama-3.3-70B,
              Databricks Vector Search and validated structured output to
              automate metadata and PII/PHI/PCI classification with human review
              before production updates. Tuned Genie spaces for governed
              self-service analytics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Data Engineer</h4>
                <h5>InfoCepts</h5>
              </div>
              <h3>SEP 2026-NOW</h3>
            </div>
            <p>
              Building end-to-end agentic solutions in the Databricks ecosystem,
              owning requirements and solution design through implementation
              and production delivery. Leading delivery teams and applying
              agentic AI, LLMs, RAG and enterprise data expertise to business
              workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
