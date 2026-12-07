import "./styles/About.css";
import { MdArrowOutward } from "react-icons/md";

type Credential = {
  name: string;
  url?: string;
  award?: boolean;
};

const credentials: Credential[] = [
  {
    name: "Databricks Certified Data Engineer Associate",
    url: "https://credentials.databricks.com/79197a97-3bc0-430d-a7d8-914bf429aba7#acc.aNwsWQ4h",
  },
  {
    name: "AWS Machine Learning – Specialty",
    url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/47f35b146e404ea2ab65166b1fa32c4d",
  },
  {
    name: "AWS Developer – Associate",
    url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/JJTEZQGDYN11Q45T",
  },
  { name: "Microsoft Certified: Azure Data Engineer Associate" },
  { name: "Claude Certified Developer" },
  {
    name: "2x Outstanding & 3x Applause Awards (Deloitte)",
    award: true,
  },
];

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
          datasets, and cloud-scale data products. At InfoCepts, I extend that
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
          {credentials.map((credential) => {
            const className = `cred-badge${credential.award ? " award-badge" : ""}`;
            const content = (
              <>
                {credential.name}
                {credential.url && (
                  <MdArrowOutward className="cred-link-icon" aria-hidden="true" />
                )}
              </>
            );

            return credential.url ? (
              <a
                className={className}
                href={credential.url}
                key={credential.name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${credential.name} (opens in a new tab)`}
              >
                {content}
              </a>
            ) : (
              <div className={className} key={credential.name}>
                {content}
              </div>
            );
          })}
        </div>
      </aside>
    </section>
  );
};

export default About;
