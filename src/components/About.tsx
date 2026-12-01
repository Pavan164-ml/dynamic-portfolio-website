import "./styles/About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-copy-block">
        <h3 className="title">About Me</h3>
        <p className="about-lead">
          Engineering <span>intelligent data systems</span>, end to end.
        </p>
        <p className="para about-copy">
          Data engineer by foundation, I build reliable pipelines, trusted
          datasets, and cloud-scale data products. At Infocepts, I extend that
          foundation into end-to-end agentic and GenAI solutions, leading work
          from requirements through production delivery across the Databricks
          ecosystem.
        </p>
      </div>
      <aside
        className="about-highlights"
        aria-label="Certifications and recognition"
      >
        <p className="about-highlights-label">Certifications &amp; recognition</p>
        <div className="about-credentials">
          <div className="cred-badge">
            Databricks Certified Data Engineer Associate
          </div>
          <div className="cred-badge">Azure Data Engineer Associate</div>
          <div className="cred-badge">AWS Machine Learning – Specialty</div>
          <div className="cred-badge">AWS Developer – Associate</div>
          <div className="cred-badge">Claude Certified Developer</div>
          <div className="cred-badge award-badge">
            2x Outstanding &amp; 3x Applause Awards (Deloitte)
          </div>
        </div>
      </aside>
    </section>
  );
};

export default About;
