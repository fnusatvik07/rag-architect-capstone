import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Layers,
  Brain,
  GitBranch,
  Route,
  Filter,
  Bot,
  BarChart3,
  Shield,
  Layout,
  Rocket,
  ChevronDown,
  ChevronRight,
  Check,
  Star,
  Zap,
  Server,
  Database,
} from "lucide-react";
import { pipelineSteps } from "../data/architecture";

const stepIcons: Record<string, React.ReactNode> = {
  download: <Download className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  brain: <Brain className="w-5 h-5" />,
  "git-branch": <GitBranch className="w-5 h-5" />,
  route: <Route className="w-5 h-5" />,
  filter: <Filter className="w-5 h-5" />,
  bot: <Bot className="w-5 h-5" />,
  "bar-chart": <BarChart3 className="w-5 h-5" />,
  shield: <Shield className="w-5 h-5" />,
  layout: <Layout className="w-5 h-5" />,
  rocket: <Rocket className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
};

const badgeStyles: Record<string, { bg: string; text: string; label: string }> = {
  recommended: { bg: "#ecfdf5", text: "#059669", label: "Recommended" },
  "open-source": { bg: "#eff6ff", text: "#2563eb", label: "Open Source" },
  enterprise: { bg: "#faf5ff", text: "#7c3aed", label: "Enterprise" },
  budget: { bg: "#fffbeb", text: "#d97706", label: "Budget-Friendly" },
};

export default function Architecture() {
  const [expandedStep, setExpandedStep] = useState<string | null>("data-ingestion");
  const [expandedOptions, setExpandedOptions] = useState<Record<string, boolean>>({});

  const toggleOption = (stepId: string, optName: string) => {
    const key = `${stepId}-${optName}`;
    setExpandedOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-purple-500/5" />
        <div className="relative max-w-6xl mx-auto px-4 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary no-underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-primary">
                A-to-Z Architecture Guide
              </h1>
              <p className="text-muted text-lg">
                12 steps from raw data to deployed enterprise RAG system
              </p>
            </div>
          </div>
          <p className="text-muted max-w-3xl mt-4 leading-relaxed">
            This guide shows every step of building an enterprise Agentic RAG system.
            At each step, you have <strong>multiple options</strong> — choose what
            fits your project, skill set, and constraints. We show the options; you
            make the architectural decisions.
          </p>
        </div>
      </section>

      {/* Pipeline Overview — Visual Step Map */}
      <section className="bg-surface-dark border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5">
            {pipelineSteps.map((step) => (
              <button
                key={step.id}
                onClick={() => setExpandedStep(step.id === expandedStep ? null : step.id)}
                className={`flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition-all border-2 cursor-pointer ${
                  expandedStep === step.id
                    ? "text-white shadow-lg"
                    : "bg-white text-primary border-border hover:border-accent/30"
                }`}
                style={
                  expandedStep === step.id
                    ? { backgroundColor: step.color, borderColor: step.color }
                    : {}
                }
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                  expandedStep === step.id ? "bg-white/20" : "bg-surface"
                }`}>
                  {step.number}
                </span>
                <span className="text-xs leading-tight text-center truncate w-full">
                  {step.title.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full System Architecture Diagram */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary mb-2">
          Full System Architecture
        </h2>
        <p className="text-muted text-sm mb-6">
          The complete end-to-end pipeline — from user query to generated answer with citations
        </p>
        <div className="rounded-2xl bg-primary p-6 sm:p-8 overflow-x-auto">
          <pre className="text-xs leading-relaxed text-slate-200 font-mono whitespace-pre">{`
┌─────────────────────────────────────────────────────────────────────────┐
│                          USER INTERFACE (React)                         │
│  ┌──────────────┐  ┌─────────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Query Input  │  │ Doc Manager │  │ KG View  │  │ Eval Dashboard│  │
│  │ + Streaming  │  │ + Lifecycle │  │ + Search │  │ + Ablation    │  │
│  └──────┬───────┘  └──────┬──────┘  └──────────┘  └───────────────┘  │
└─────────┼──────────────────┼─────────────────────────────────────────────┘
          │ Query            │ Upload
          ▼                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           API GATEWAY                                   │
│  Auth (JWT) │ Rate Limit │ Tenant Context │ Correlation ID │ Logging   │
└─────────┬──────────────────┬────────────────────────────────────────────┘
          │                  │
          ▼                  ▼
┌──────────────────┐  ┌────────────────────────────────────────────────┐
│   RAG ROUTER     │  │           DOCUMENT PIPELINE                    │
│                  │  │                                                │
│  Semantic Router │  │  Upload → Validate → Parse → Chunk → Embed    │
│  + LLM fallback  │  │    │        │         │        │        │     │
│                  │  │    ▼        ▼         ▼        ▼        ▼     │
│  Routes:         │  │  Store   Format    Docling  Recursive  Vector │
│  ├─ Vector Search│  │  Raw     Check    /Llama   /Hierarch  DB +   │
│  ├─ Graph Query  │  │         + Size    Parse    ical       Graph  │
│  ├─ SQL/Struct   │  │                                        DB     │
│  └─ Agentic      │  │  Status: [Pending] [Valid] [Parsed]          │
│                  │  │          [Chunked] [Indexed] [Ready]          │
└────────┬─────────┘  └────────────────────────────────────────────────┘
         │
         ├─────────────────────┬──────────────────────┐
         ▼                     ▼                      ▼
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│ Vector Search│      │ Graph Query  │      │ SQL/Struct   │
│              │      │              │      │              │
│ Dense + BM25 │      │ Cypher/Graph │      │ XBRL, FAERS  │
│ Hybrid Search│      │ Multi-hop    │      │ Comtrade     │
│ + Metadata   │      │ Traversal    │      │ Numerical    │
│   Filtering  │      │              │      │ Computation  │
└──────┬───────┘      └──────┬───────┘      └──────┬───────┘
       │                     │                      │
       └─────────────────────┼──────────────────────┘
                             ▼
                    ┌──────────────┐
                    │   RERANKER   │  Cohere Rerank / ColBERT
                    │   + Merger   │  +10-25% precision
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │   AGENTIC    │  For Tier 3-4 queries:
                    │   PIPELINE   │  Plan → Execute → Reflect
                    │              │  Multi-step reasoning
                    │  ┌────────┐  │  Tool selection
                    │  │Reflect │  │  Self-correction
                    │  │"Enough │  │
                    │  │evidence│──┤──▶ If NO: re-plan + retry
                    │  │?"      │  │
                    │  └────────┘  │──▶ If YES: synthesize
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  GENERATOR   │  LLM synthesizes answer
                    │  + Citations │  with source citations
                    │  + Confidence│  and confidence score
                    └──────┬───────┘
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Audit Log   │  │ Observability│  │ Notifications│
│              │  │              │  │              │
│ query_id     │  │ LangSmith/   │  │ Slack alert  │
│ tenant_id    │  │ LangFuse     │  │ if safety    │
│ sources      │  │ traces       │  │ signal or    │
│ tokens/cost  │  │              │  │ error        │
└──────────────┘  └──────────────┘  └──────────────┘
          `.trim()}</pre>
        </div>
      </section>

      {/* Expandable Pipeline Steps */}
      <section className="max-w-6xl mx-auto px-4 pb-16 space-y-4">
        <h2 className="text-2xl font-bold text-primary mb-2">
          Step-by-Step Pipeline
        </h2>
        <p className="text-muted text-sm mb-8">
          Click each step to see detailed options, architecture notes, and diagrams.
          You decide which tools and approaches to use at each step.
        </p>

        {pipelineSteps.map((step) => {
          const isExpanded = expandedStep === step.id;
          return (
            <div
              key={step.id}
              className="rounded-2xl border-2 overflow-hidden transition-all"
              style={{
                borderColor: isExpanded ? step.color : "#e2e8f0",
                boxShadow: isExpanded ? `0 4px 24px ${step.color}15` : "none",
              }}
            >
              {/* Step Header */}
              <button
                onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                className="w-full flex items-center gap-4 p-5 sm:p-6 text-left cursor-pointer bg-white hover:bg-surface/50 transition-colors"
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: step.color }}
                >
                  {stepIcons[step.icon]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className="text-xs font-black px-2 py-0.5 rounded-md text-white"
                      style={{ backgroundColor: step.color }}
                    >
                      STEP {step.number}
                    </span>
                    <h3 className="font-bold text-primary text-lg truncate">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted">{step.subtitle}</p>
                </div>
                <div className="shrink-0 text-muted">
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </div>
              </button>

              {/* Step Content */}
              {isExpanded && (
                <div className="border-t border-border">
                  {/* Description */}
                  <div className="p-5 sm:p-6 bg-surface/30">
                    <p className="text-primary leading-relaxed">{step.description}</p>
                  </div>

                  {/* Deliverables */}
                  <div className="p-5 sm:p-6 border-t border-border">
                    <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                      <Check className="w-4 h-4" style={{ color: step.color }} />
                      What You Must Deliver
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {step.deliverables.map((d) => (
                        <div
                          key={d}
                          className="flex items-start gap-2 p-3 rounded-lg bg-white border border-border"
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                            style={{ backgroundColor: step.color }}
                          />
                          <span className="text-sm text-primary">{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tool Options */}
                  <div className="p-5 sm:p-6 border-t border-border">
                    <h4 className="font-bold text-primary mb-1 flex items-center gap-2">
                      <Server className="w-4 h-4" style={{ color: step.color }} />
                      Tool & Approach Options
                    </h4>
                    <p className="text-xs text-muted mb-4">
                      You choose. Click each option to see detailed pros/cons.
                    </p>
                    <div className="space-y-2">
                      {step.options.map((opt) => {
                        const optKey = `${step.id}-${opt.name}`;
                        const isOptOpen = expandedOptions[optKey];
                        const badge = opt.badge ? badgeStyles[opt.badge] : null;
                        return (
                          <div
                            key={opt.name}
                            className="rounded-xl border border-border bg-white overflow-hidden"
                          >
                            <button
                              onClick={() => toggleOption(step.id, opt.name)}
                              className="w-full flex items-center gap-3 p-4 text-left cursor-pointer hover:bg-surface/50 transition-colors"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-semibold text-primary text-sm">
                                    {opt.name}
                                  </span>
                                  {badge && (
                                    <span
                                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                                      style={{ backgroundColor: badge.bg, color: badge.text }}
                                    >
                                      {badge.label}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-muted mt-0.5">{opt.bestFor}</p>
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 text-muted shrink-0 transition-transform ${
                                  isOptOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                            {isOptOpen && (
                              <div className="px-4 pb-4 border-t border-border pt-3">
                                <div className="grid sm:grid-cols-2 gap-4">
                                  <div>
                                    <div className="text-xs font-bold text-pharma mb-2">
                                      Pros
                                    </div>
                                    {opt.pros.map((p) => (
                                      <div
                                        key={p}
                                        className="flex items-start gap-1.5 text-xs text-primary mb-1"
                                      >
                                        <span className="text-pharma mt-0.5">+</span>
                                        {p}
                                      </div>
                                    ))}
                                  </div>
                                  <div>
                                    <div className="text-xs font-bold text-danger mb-2">
                                      Cons
                                    </div>
                                    {opt.cons.map((c) => (
                                      <div
                                        key={c}
                                        className="flex items-start gap-1.5 text-xs text-primary mb-1"
                                      >
                                        <span className="text-danger mt-0.5">-</span>
                                        {c}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Architecture Notes */}
                  <div className="p-5 sm:p-6 border-t border-border bg-surface/30">
                    <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4" style={{ color: step.color }} />
                      Architect's Notes
                    </h4>
                    <div className="space-y-2">
                      {step.architectureNotes.map((note, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-lg bg-white border border-border"
                        >
                          <span
                            className="text-xs font-black shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white"
                            style={{ backgroundColor: step.color }}
                          >
                            {i + 1}
                          </span>
                          <p className="text-sm text-primary leading-relaxed">{note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ASCII Diagram */}
                  {step.diagramAscii && (
                    <div className="p-5 sm:p-6 border-t border-border">
                      <h4 className="font-bold text-primary mb-3">Architecture Diagram</h4>
                      <div className="rounded-xl bg-primary p-4 sm:p-6 overflow-x-auto">
                        <pre className="text-xs leading-relaxed text-slate-200 font-mono whitespace-pre">
                          {step.diagramAscii}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Recommended Starter Stack */}
      <section className="bg-surface border-t border-border py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-primary mb-2">
            Recommended Starter Stack
          </h2>
          <p className="text-muted text-sm mb-8">
            If you're unsure where to start, this is a battle-tested combination for 2026.
            You can deviate from any of these — this is just a starting point.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {starterStack.map((item) => (
              <div key={item.category} className="p-5 rounded-xl bg-white border border-border">
                <div className="text-xs font-bold text-accent mb-2">{item.category}</div>
                <div className="font-bold text-primary text-sm mb-1">{item.pick}</div>
                <p className="text-xs text-muted">{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Decisions Framework */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-primary mb-2">
          Key Architectural Decisions
        </h2>
        <p className="text-muted text-sm mb-8">
          These are the decisions that will define your system. There are no wrong
          answers — but you must justify your choices in your documentation.
        </p>
        <div className="space-y-3">
          {keyDecisions.map((d, i) => (
            <div key={i} className="p-5 rounded-xl border border-border bg-white">
              <div className="flex items-start gap-3">
                <span className="text-xs font-black w-6 h-6 rounded-lg bg-accent flex items-center justify-center text-white shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-bold text-primary text-sm">{d.question}</h4>
                  <p className="text-xs text-muted mt-1">{d.tradeoff}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {d.options.map((o) => (
                      <span key={o} className="text-xs px-2 py-0.5 rounded bg-surface text-muted font-medium">
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const starterStack = [
  { category: "Document Parsing", pick: "Docling", why: "97.9% table accuracy, open-source, best structure preservation" },
  { category: "Chunking", pick: "Recursive 512-token + Contextual Headers", why: "69% benchmark baseline + contextual enrichment for high-value docs" },
  { category: "Embeddings", pick: "Cohere Embed v4 or Voyage AI 3.5", why: "Top MTEB scores; Voyage for budget, Cohere for multimodal" },
  { category: "Vector Database", pick: "Qdrant", why: "Best filtering + vector search combo, solved filtered HNSW with ACORN" },
  { category: "Knowledge Graph", pick: "Neo4j + LightRAG", why: "Broadest ecosystem + lighter indexing than Microsoft GraphRAG" },
  { category: "RAG Router", pick: "Semantic Router + LLM fallback", why: "50x faster than pure LLM routing, handles edge cases" },
  { category: "Reranking", pick: "Cohere Rerank 3.5", why: "+10-25% precision, 100+ languages, production-ready" },
  { category: "Agent Framework", pick: "LangGraph", why: "Best persistence, graph visualization, LangSmith observability" },
  { category: "Evaluation", pick: "DeepEval + RAGAS", why: "pytest-compatible TDD + most popular open-source metrics" },
  { category: "Observability", pick: "Langfuse", why: "Open-source, self-hostable, framework-agnostic, prompt management" },
  { category: "Frontend", pick: "Next.js + Tailwind + shadcn/ui", why: "Vercel AI SDK 5 for streaming, shadcn for AI components" },
  { category: "Deployment", pick: "Vercel (FE) + Railway (BE)", why: "Standard 2026 pattern, good DX, free tiers for capstone" },
];

const keyDecisions = [
  {
    question: "How do you handle documents with tables and structured data?",
    tradeoff: "Parse to text (simpler, loses structure) vs. preserve as structured (harder, better for numerical queries)",
    options: ["Text-only chunking", "Table-aware chunking", "SQL + Vector hybrid", "ColPali visual retrieval"],
  },
  {
    question: "When does a query need the knowledge graph vs. vector search?",
    tradeoff: "Router accuracy vs. latency. Wrong routing = wrong answers. Over-routing to graph = unnecessary latency",
    options: ["Always vector first", "Router decides", "Parallel search + merge", "Agent decides per-step"],
  },
  {
    question: "How deep should your agentic pipeline go?",
    tradeoff: "More agent steps = better answers for hard queries, but more latency, cost, and failure modes",
    options: ["Single-shot + rerank", "2-step (plan + execute)", "Full ReAct loop", "Adaptive depth by query tier"],
  },
  {
    question: "Self-hosted vs. managed services?",
    tradeoff: "More control vs. more ops burden. Managed = faster, but vendor lock-in and cost at scale",
    options: ["Fully managed (Pinecone, Neo4j Aura)", "Hybrid (managed DB, self-hosted app)", "Fully self-hosted (Docker)", "Cloud-native (AWS/GCP)"],
  },
  {
    question: "How do you evaluate 'good enough'?",
    tradeoff: "More metrics = better understanding, but diminishing returns. Some metrics conflict",
    options: ["RAGAS only", "RAGAS + custom domain metric", "Full suite + ablation", "Continuous eval on live traffic"],
  },
  {
    question: "How do you handle document versioning?",
    tradeoff: "Keep all versions (complete but noisy) vs. only latest (clean but loses history)",
    options: ["Latest only", "Version-tagged with recency weighting", "Full version history with temporal filtering", "Diff-based indexing"],
  },
];
