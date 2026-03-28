import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  Bell,
  FileText,
  Activity,
  Shield,
  Upload,
  FileCheck,
  SplitSquareVertical,
  Database,
  Layers,
  Archive,
  Trash2,
  Search,
} from "lucide-react";

export default function Enterprise() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary no-underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-primary">Enterprise Requirements</h1>
              <p className="text-muted">Production-grade features expected in every submission</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">
        {/* Observability */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Eye className="w-5 h-5 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Observability & Logging</h2>
          </div>

          <div className="space-y-4">
            <Card
              title="LLM Observability"
              description="Integrate LangSmith, LangFuse, Arize Phoenix, or equivalent platform to trace every LLM call, retrieval step, and agent decision."
              details={[
                "Trace latency per component (retrieval, generation, reranking)",
                "Token usage and estimated cost per query",
                "Quality scores per trace (if using online evaluation)",
                "Agent decision tree visualization",
              ]}
              tools={["LangSmith", "LangFuse", "Arize Phoenix", "OpenTelemetry"]}
            />
            <Card
              title="Structured Logging"
              description="JSON-structured application logs with correlation IDs. Every request must be traceable end-to-end."
              details={[
                "Correlation ID propagated: query → route → retrieve → generate → respond",
                "Log levels: DEBUG, INFO, WARN, ERROR with appropriate usage",
                "Request/response logging with sensitive data redaction",
                "Performance timing at each pipeline stage",
              ]}
              tools={["Winston", "Pino", "Python logging", "Structlog"]}
            />
            <Card
              title="Metrics Dashboard"
              description="Track operational metrics in a visual dashboard accessible from the admin panel."
              details={[
                "Latency: P50, P95, P99 response times",
                "Error rate and error categorization",
                "Retrieval precision per query tier",
                "Token usage and cost per tenant",
                "Document pipeline throughput",
              ]}
              tools={["Grafana", "Custom React dashboard", "Prometheus"]}
            />
          </div>

          {/* Architecture diagram */}
          <div className="mt-6 p-6 rounded-xl bg-primary text-white font-mono text-sm">
            <div className="text-accent-light font-bold mb-3">// Observability Architecture</div>
            <pre className="overflow-x-auto whitespace-pre leading-relaxed">{`
LLM Calls ──────> LangSmith / LangFuse
                  (trace latency, tokens, cost, quality)

Application ────> Structured Logging (JSON)
                  (correlation IDs, request lifecycle)

Metrics ────────> Dashboard (Admin Panel)
                  (P50/P95 latency, error rate, retrieval precision)

Alerts ─────────> Slack / Webhook
                  (threshold breaches, errors, anomalies)
            `.trim()}</pre>
          </div>
        </section>

        {/* Notifications */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-supply/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-supply" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Notification System</h2>
          </div>

          <p className="text-muted mb-6">
            Pipeline events must trigger external notifications via Slack webhooks or equivalent.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {notificationEvents.map((evt) => (
              <div key={evt.event} className="p-4 rounded-xl border border-border bg-white">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: evt.severity === "info" ? "#3b82f6" : evt.severity === "warning" ? "#f59e0b" : "#ef4444" }}
                  />
                  <span className="font-semibold text-primary text-sm">{evt.event}</span>
                </div>
                <p className="text-xs text-muted">{evt.description}</p>
                <div className="mt-2 text-xs font-mono px-2 py-1 rounded bg-surface text-muted">
                  Channel: {evt.channel}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-5 rounded-xl bg-supply-bg border border-supply-border">
            <h4 className="font-semibold text-primary text-sm mb-2">Project-Specific Alerts</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-pharma">PharmaSynth:</span>
                <span className="text-muted">Safety signal detected in query results</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-finance">M&A Oracle:</span>
                <span className="text-muted">Contradiction detected between filings and earnings calls</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-supply">SupplyChainNexus:</span>
                <span className="text-muted">New sanctioned entity match detected</span>
              </div>
            </div>
          </div>
        </section>

        {/* Audit Trail */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-pharma/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-pharma" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Audit Trail</h2>
          </div>

          <p className="text-muted mb-6">
            Every query must produce a complete audit record. This is not optional —
            enterprise systems require full traceability.
          </p>

          <div className="p-6 rounded-xl bg-primary text-sm font-mono overflow-x-auto">
            <div className="text-accent-light font-bold mb-2">// Example Audit Record</div>
            <pre className="text-slate-200 leading-relaxed whitespace-pre">{`{
  "query_id": "uuid-a1b2c3d4",
  "tenant_id": "tenant-abc",
  "user_id": "user-123",
  "timestamp": "2026-03-27T10:30:00Z",
  "query": "What drug interactions exist for warfarin + amiodarone?",
  "route_taken": "drug_interaction_graph",
  "sources_retrieved": [
    "FDA-Label-Warfarin-2024-Section4",
    "DrugBank-CYP2C9-Pathway",
    "FAERS-Bleeding-Events-2020-2024"
  ],
  "retrieval_scores": [0.92, 0.87, 0.76],
  "graph_paths_traversed": [
    "Warfarin → CYP2C9 → Amiodarone (inhibitor)",
    "Warfarin + Amiodarone → FAERS Bleeding Events"
  ],
  "generated_answer": "...",
  "confidence_score": 0.88,
  "tokens_used": {
    "retrieval": 1200,
    "generation": 3321,
    "total": 4521
  },
  "latency_ms": 2340,
  "user_feedback": null
}`}</pre>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">Query Provenance</h4>
              <p className="text-xs text-muted">Which data sources and graph paths contributed to each answer, with scores</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">User Activity</h4>
              <p className="text-xs text-muted">Every query logged with user, tenant, timestamp, and feedback</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">Compliance Logging</h4>
              <p className="text-xs text-muted">Domain-specific: sanctions screenings, safety checks, financial data access</p>
            </div>
          </div>
        </section>

        {/* Document Lifecycle */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-finance/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-finance" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Document Lifecycle Management</h2>
          </div>

          <p className="text-muted mb-6">
            Every document must be managed through its full lifecycle with UI status
            indicators at each stage.
          </p>

          <div className="flex flex-wrap gap-2 items-center justify-center p-6 rounded-xl bg-surface border border-border">
            {lifecycleStages.map((stage, i) => (
              <div key={stage.name} className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: stage.color }}
                  >
                    {stage.icon}
                  </div>
                  <span className="text-xs font-semibold text-primary">{stage.name}</span>
                  <span className="text-xs text-muted">{stage.status}</span>
                </div>
                {i < lifecycleStages.length - 1 && (
                  <div className="text-muted mx-1">{"\u2192"}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">Version Control</h4>
              <p className="text-xs text-muted">Track document versions. When a new version is uploaded, re-index while preserving query history against the old version.</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">Cascade Cleanup</h4>
              <p className="text-xs text-muted">Deleting a document must cascade: remove vectors from vector DB, remove entities from graph DB, remove metadata from all stores.</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-1">Status Tracking</h4>
              <p className="text-xs text-muted">UI must show the current lifecycle stage for every document. Failed stages must be retryable.</p>
            </div>
          </div>
        </section>

        {/* Multi-Tenant */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-danger/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-danger" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Multi-Tenant Architecture</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-2">Data Isolation</h4>
              <ul className="space-y-1 text-xs text-muted">
                <li>Tenant A cannot access Tenant B's documents</li>
                <li>Vector DB collections scoped per tenant</li>
                <li>Knowledge graph partitioned per tenant</li>
                <li>Query results filtered by tenant context</li>
              </ul>
            </div>
            <div className="p-5 rounded-xl border border-border bg-white">
              <h4 className="font-semibold text-primary text-sm mb-2">Tenant Configuration</h4>
              <ul className="space-y-1 text-xs text-muted">
                <li>Tenant-specific retrieval settings</li>
                <li>Custom notification channels per tenant</li>
                <li>Per-tenant usage tracking and analytics</li>
                <li>Role-based access within each tenant</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tech Stack Suggestions */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Suggested Tool Ecosystem</h2>
          <p className="text-sm text-muted mb-6">
            You choose your own stack. These are suggestions — not requirements.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {techSuggestions.map((cat) => (
              <div key={cat.category} className="p-4 rounded-xl border border-border bg-white">
                <h4 className="font-semibold text-primary text-sm mb-2">{cat.category}</h4>
                <div className="flex flex-wrap gap-1">
                  {cat.tools.map((tool) => (
                    <span key={tool} className="text-xs px-2 py-0.5 rounded bg-surface text-muted">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Card({
  title,
  description,
  details,
  tools,
}: {
  title: string;
  description: string;
  details: string[];
  tools: string[];
}) {
  return (
    <div className="p-5 rounded-xl border border-border bg-white">
      <h3 className="font-bold text-primary mb-1">{title}</h3>
      <p className="text-sm text-muted mb-3">{description}</p>
      <ul className="space-y-1 mb-3">
        {details.map((d) => (
          <li key={d} className="flex items-start gap-2 text-xs text-primary">
            <span className="text-accent mt-0.5">{">"}</span>
            {d}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1">
        {tools.map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent font-medium">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const notificationEvents = [
  { event: "Document Ingestion Complete", description: "All processing stages finished for an uploaded document", channel: "#pipeline-events", severity: "info" },
  { event: "Document Ingestion Failed", description: "A processing stage failed with error details", channel: "#pipeline-alerts", severity: "error" },
  { event: "Evaluation Run Complete", description: "Eval suite finished with summary metrics attached", channel: "#eval-results", severity: "info" },
  { event: "Latency SLA Breach", description: "Response time exceeded configured threshold", channel: "#system-alerts", severity: "warning" },
  { event: "Retrieval Quality Drop", description: "Rolling precision dropped below threshold", channel: "#system-alerts", severity: "warning" },
  { event: "Error Rate Spike", description: "Error rate exceeded 5% in a 5-minute window", channel: "#system-alerts", severity: "error" },
];

const lifecycleStages = [
  { name: "Upload", status: "Pending", color: "#64748b", icon: <Upload className="w-5 h-5" /> },
  { name: "Validate", status: "Valid/Invalid", color: "#3b82f6", icon: <FileCheck className="w-5 h-5" /> },
  { name: "Parse", status: "Extracted", color: "#8b5cf6", icon: <SplitSquareVertical className="w-5 h-5" /> },
  { name: "Chunk", status: "Sectioned", color: "#6366f1", icon: <Layers className="w-5 h-5" /> },
  { name: "Index", status: "Indexed", color: "#10b981", icon: <Database className="w-5 h-5" /> },
  { name: "Monitor", status: "Active", color: "#f59e0b", icon: <Search className="w-5 h-5" /> },
  { name: "Archive", status: "Archived", color: "#f97316", icon: <Archive className="w-5 h-5" /> },
  { name: "Delete", status: "Removed", color: "#ef4444", icon: <Trash2 className="w-5 h-5" /> },
];

const techSuggestions = [
  { category: "LLM Providers", tools: ["OpenAI", "Anthropic Claude", "Google Gemini", "Local (Ollama)"] },
  { category: "Embeddings", tools: ["text-embedding-3-large", "Cohere Embed v3", "BGE-M3", "Voyage AI"] },
  { category: "Vector Database", tools: ["Pinecone", "Weaviate", "Qdrant", "ChromaDB", "Milvus"] },
  { category: "Graph Database", tools: ["Neo4j", "Amazon Neptune", "ArangoDB", "TigerGraph"] },
  { category: "Agent Framework", tools: ["LangGraph", "CrewAI", "AutoGen", "Custom"] },
  { category: "Observability", tools: ["LangSmith", "LangFuse", "Arize Phoenix", "OpenTelemetry"] },
  { category: "Frontend", tools: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"] },
  { category: "Backend", tools: ["FastAPI", "Flask", "Express.js", "Django"] },
  { category: "Deployment", tools: ["Vercel", "Railway", "AWS", "Docker", "Fly.io"] },
];
