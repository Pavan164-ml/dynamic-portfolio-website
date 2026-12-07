export type ArchNode = {
  title: string;
  tech: string;
  detail: string;
};

export type ArchStage = {
  label: string;
  nodes: ArchNode[];
};

/** Architecture flows keyed by project title. Kept high level, no client specifics. */
export const architectures: Record<string, ArchStage[]> = {
  "Lakehouse Migration": [
    {
      label: "Sources",
      nodes: [
        {
          title: "Legacy Hadoop",
          tech: "On-prem Hive / HDFS",
          detail:
            "The platform being retired. It kept running in parallel with the new Lakehouse until every pipeline was validated, so the business never saw downtime.",
        },
        {
          title: "Machine telemetry",
          tech: "Landed in S3",
          detail:
            "Device telemetry was landed in S3 by the product team. I owned the ingestion from there into the Lakehouse.",
        },
      ],
    },
    {
      label: "Compute",
      nodes: [
        {
          title: "Spark processing",
          tech: "PySpark · Spark SQL on EMR + Databricks",
          detail:
            "Heavy ingestion ran on AWS EMR, transformations on Azure Databricks. Together they process tens of TB per day.",
        },
      ],
    },
    {
      label: "Storage",
      nodes: [
        {
          title: "Medallion Lakehouse",
          tech: "Delta Lake on S3 + ADLS",
          detail:
            "Bronze keeps raw data, silver cleans and conforms it, and gold serves business-ready tables, including the CRM revenue module I owned a major part of.",
        },
      ],
    },
    {
      label: "Orchestration",
      nodes: [
        {
          title: "Scheduling",
          tech: "Managed Airflow + Databricks Jobs",
          detail:
            "Airflow DAGs coordinate cross-cloud work; Databricks Jobs run the native workloads.",
        },
        {
          title: "DAG-health monitor",
          tech: "Automated alerts",
          detail:
            "Alerts on any failure and reports the status of downstream jobs, replacing about 2 hours of manual checks every day.",
        },
      ],
    },
    {
      label: "Validation",
      nodes: [
        {
          title: "Parallel-run checks",
          tech: "Athena · ABC checks",
          detail:
            "Legacy and new outputs were compared side by side: duplicates, nulls, and audit-balance-control counts had to match before cutover.",
        },
      ],
    },
    {
      label: "Consumers",
      nodes: [
        {
          title: "Campaign analytics",
          tech: "Gold tables",
          detail:
            "Powers campaigns reaching 500K+ weekly users across 100+ countries, and the next steps in this journey: monitoring, metadata, and Genie.",
        },
      ],
    },
  ],
  "Anomaly Detection": [
    {
      label: "Tables",
      nodes: [
        {
          title: "Gold tables",
          tech: "8 production tables · Unity Catalog",
          detail:
            "The tables business reports depend on most, governed in Unity Catalog.",
        },
      ],
    },
    {
      label: "Profiling",
      nodes: [
        {
          title: "Lakehouse Monitoring",
          tech: "Azure Databricks",
          detail:
            "Builds daily profile and drift metrics for each table: row counts, null rates, distributions.",
        },
      ],
    },
    {
      label: "Baseline",
      nodes: [
        {
          title: "Same weekday last week",
          tech: "Season-aware baselines",
          detail:
            "Each day is compared with the same weekday a week earlier, with seasonality in mind, so weekend and holiday dips don't raise false alarms.",
        },
      ],
    },
    {
      label: "Thresholds",
      nodes: [
        {
          title: "Severity rules",
          tech: "Warning · Critical",
          detail:
            "Deviations are graded so small drifts are flagged for review and large ones demand action.",
        },
      ],
    },
    {
      label: "Alerts",
      nodes: [
        {
          title: "Notifications",
          tech: "Email + Slack",
          detail:
            "The right people hear about issues before Monday business reports go out.",
        },
      ],
    },
  ],
  Metaforge: [
    {
      label: "Inputs",
      nodes: [
        {
          title: "Table schemas",
          tech: "Unity Catalog",
          detail: "Column names, types, and sample stats for each target table.",
        },
        {
          title: "Context sources",
          tech: "Code · wikis · KT transcripts · glossaries",
          detail:
            "The knowledge that explains what the data means, mostly scattered across documents nobody reads twice.",
        },
      ],
    },
    {
      label: "Retrieval",
      nodes: [
        {
          title: "Vector index",
          tech: "Databricks Vector Search",
          detail:
            "Context is chunked and indexed so every prompt is grounded in real documentation, not guesses.",
        },
      ],
    },
    {
      label: "Generation",
      nodes: [
        {
          title: "LLM",
          tech: "Meta-Llama-3.3-70B",
          detail:
            "Writes table and column descriptions and suggests PII / PHI / PCI sensitivity tags.",
        },
        {
          title: "Structured output",
          tech: "Pydantic validation",
          detail:
            "Every response must match a schema; malformed output is rejected before anyone sees it.",
        },
      ],
    },
    {
      label: "Review",
      nodes: [
        {
          title: "Human in the loop",
          tech: "Reviewer sign-off",
          detail:
            "Data owners review every suggestion before anything is written back.",
        },
      ],
    },
    {
      label: "Publish",
      nodes: [
        {
          title: "Catalog update",
          tech: "Unity Catalog · Asset Bundles · Jobs API",
          detail:
            "Approved metadata lands in Unity Catalog for 10+ production tables, deployed as a repeatable job. This is what makes Genie accurate.",
        },
      ],
    },
  ],
  "Genie Analytics": [
    {
      label: "Data",
      nodes: [
        {
          title: "Curated tables",
          tech: "Gold + dimension tables",
          detail:
            "A focused set of trusted tables instead of the whole warehouse.",
        },
        {
          title: "Rich metadata",
          tech: "From Metaforge",
          detail:
            "Descriptions and tags give Genie the business meaning behind each column.",
        },
      ],
    },
    {
      label: "Semantics",
      nodes: [
        {
          title: "Genie space",
          tech: "Instructions · synonyms · joins",
          detail:
            "Business synonyms, join definitions, and example SQL teach Genie how the business talks about its data.",
        },
      ],
    },
    {
      label: "Evaluation",
      nodes: [
        {
          title: "Benchmark questions",
          tech: "95%+ accuracy",
          detail:
            "Real business questions are re-run after each tuning change until answers stay above 95% accuracy.",
        },
      ],
    },
    {
      label: "Users",
      nodes: [
        {
          title: "Plain-English answers",
          tech: "Databricks SQL",
          detail:
            "Business users get reach and revenue by country, product, and OS in seconds, without writing SQL.",
        },
      ],
    },
  ],
  Lakemind: [
    {
      label: "Ingest",
      nodes: [
        {
          title: "Orchestration",
          tech: "Airflow in Docker",
          detail: "Schedules the Bronze → Silver → Gold PySpark jobs.",
        },
        {
          title: "Documents",
          tech: "Markdown policies & FAQs",
          detail:
            "Chunked and embedded with sentence-transformers for retrieval.",
        },
      ],
    },
    {
      label: "Store",
      nodes: [
        {
          title: "Medallion lake",
          tech: "PySpark → Parquet",
          detail: "Raw CSVs become clean tables and a KPI star schema.",
        },
        {
          title: "Vector store",
          tech: "ChromaDB",
          detail: "Holds document embeddings for semantic search.",
        },
      ],
    },
    {
      label: "Query",
      nodes: [
        {
          title: "Semantic router",
          tech: "Approved SQL catalog",
          detail:
            "The LLM never picks tables or joins. Questions map to approved SQL, which avoids hallucinated columns and wrong metrics.",
        },
        {
          title: "Analytics engine",
          tech: "DuckDB",
          detail: "Runs the approved SQL over Parquet in milliseconds.",
        },
      ],
    },
    {
      label: "Answer",
      nodes: [
        {
          title: "RAG API",
          tech: "FastAPI + Ollama",
          detail:
            "Combines query results with retrieved documents and has a local LLM summarize only the approved context.",
        },
        {
          title: "UI",
          tech: "Streamlit",
          detail: "Query and chatbot interfaces on top of the API.",
        },
      ],
    },
  ],
  "Serverless AI": [
    {
      label: "Frontend",
      nodes: [
        {
          title: "Static site",
          tech: "Amazon S3",
          detail: "Hosts the HTML, CSS, and JavaScript chat UI.",
        },
      ],
    },
    {
      label: "API",
      nodes: [
        {
          title: "Front door",
          tech: "Amazon API Gateway",
          detail: "A secure REST endpoint that receives each chat message.",
        },
      ],
    },
    {
      label: "Backend",
      nodes: [
        {
          title: "Chat handler",
          tech: "AWS Lambda · Python",
          detail:
            "Adds the API key securely, calls the model, and returns the reply. No servers to manage, pay per request.",
        },
      ],
    },
    {
      label: "Model",
      nodes: [
        {
          title: "LLM",
          tech: "Google Gemini API",
          detail: "Generates fast, context-aware responses.",
        },
      ],
    },
  ],
};
