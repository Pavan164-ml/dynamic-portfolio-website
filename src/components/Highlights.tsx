import "./styles/Highlights.css";

const exploring = [
  {
    topic: "Agents on Databricks",
    detail: "Building, deploying, and serving agents with Mosaic AI, end to end.",
  },
  {
    topic: "Model Context Protocol (MCP)",
    detail: "Connecting agents to tools and governed data through MCP servers.",
  },
  {
    topic: "Agent evaluation & tracing",
    detail: "Using MLflow tracing and evaluation to measure quality before and after release.",
  },
  {
    topic: "Governed context for agents",
    detail: "Unity Catalog, Vector Search, and Genie as a data layer agents can trust.",
  },
];

const Highlights = () => {
  return (
    <section
      className="highlights-section section-container"
      aria-label="Currently exploring"
    >
      <div className="highlights-intro">
        <p className="highlights-label">
          <span className="live-dot" aria-hidden="true" /> Currently exploring
        </p>
        <h3>Agentic AI, end to end</h3>
        <p className="highlights-copy">
          I build end-to-end agentic AI solutions, mostly in the Databricks
          ecosystem, and keep learning the stack as it evolves.
        </p>
      </div>
      <ul className="exploring-list">
        {exploring.map((item) => (
          <li key={item.topic}>
            <strong>{item.topic}</strong>
            <span>{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Highlights;
