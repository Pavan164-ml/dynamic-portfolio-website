import { MdOutlineEmojiEvents } from "react-icons/md";
import "./styles/Highlights.css";

type Award = {
  name: string;
  count: string;
  org: string;
  /** What the award was for. Fill in from LinkedIn when available. */
  note?: string;
};

const awards: Award[] = [
  { name: "Outstanding Award", count: "2×", org: "Deloitte" },
  { name: "Applause Award", count: "3×", org: "Deloitte" },
];

const exploring = [
  {
    topic: "Amazon Bedrock AgentCore",
    detail: "Memory, gateway, and observability for running agents in production on AWS.",
  },
  {
    topic: "Multi-agent SRE",
    detail: "Specialized agents that take an incident from triage and diagnosis to a fix and a PR.",
  },
  {
    topic: "LLM inference vs. agentic performance",
    detail: "Where latency and cost really go when agents chain model and tool calls at scale.",
  },
  {
    topic: "MCP & context engineering",
    detail: "Clean tool boundaries so agents get only the context they need.",
  },
];

const Highlights = () => {
  return (
    <section className="highlights-section section-container" aria-label="Recognition and current focus">
      <div className="highlights-col">
        <p className="highlights-label">Recognition</p>
        <h3>Backed by the people I worked with</h3>
        <div className="highlights-awards">
          {awards.map((award) => (
            <div className="award-card" key={award.name}>
              <MdOutlineEmojiEvents className="award-icon" aria-hidden="true" />
              <div>
                <p className="award-count">{award.count}</p>
                <p className="award-name">
                  {award.name} <span>· {award.org}</span>
                </p>
                {award.note && <p className="award-note">{award.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="highlights-col">
        <p className="highlights-label">
          <span className="live-dot" aria-hidden="true" /> Currently exploring
        </p>
        <h3>What I'm learning next</h3>
        <ul className="exploring-list">
          {exploring.map((item) => (
            <li key={item.topic}>
              <strong>{item.topic}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Highlights;
