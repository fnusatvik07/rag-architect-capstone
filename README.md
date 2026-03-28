# RAG Architect Capstone

## Enterprise-Grade Agentic RAG — Capstone Project

This capstone is the final assessment for the RAG Architect certification program. You will design, build, and deploy a **production-grade Agentic RAG system** that solves a real enterprise problem.

This is not a chatbot. This is not a PDF Q&A tool. This is an enterprise intelligence system that requires advanced retrieval architecture, knowledge graphs, multi-step agent reasoning, multimodal data handling, rigorous evaluation, and production deployment.

---

## Choose Your Project

You will select **one** of three enterprise projects. All three are calibrated to equal difficulty and graded on the same 500-point rubric.

| Project | Industry | Core Challenge |
|---------|----------|---------------|
| [PharmaSynth](projects/pharmasynth.md) | Healthcare / Pharma | Drug interaction safety intelligence across FDA labels, adverse events, clinical trials, and literature |
| [M&A Oracle](projects/ma-oracle.md) | Finance / Banking | Corporate due diligence with contradiction detection across SEC filings, earnings calls, patents, and litigation |
| [SupplyChainNexus](projects/supplychainnexus.md) | Manufacturing / Supply Chain | Multi-tier supplier risk assessment across financial, geopolitical, hazard, and trade data |

**Read all three project briefs before choosing.** Your choice should align with your interests and career goals — all three are equally valued.

---

## What You Must Build

Every project requires the same architectural components:

### RAG Architecture
- **RAG Router** — Route queries to the optimal retrieval strategy (minimum 3-4 routes)
- **Knowledge Graph** — Entity-relationship graph integrated into retrieval (not a standalone feature)
- **Book RAG / Hierarchical Indexing** — Section-aware, page-level document indexing for long documents
- **Agentic RAG** — Multi-step query decomposition, plan-and-execute, iterative retrieval
- **Multimodal RAG** — Handle tables, structured data, and at least one additional modality beyond text
- **Hybrid Retrieval** — Combine dense, sparse, structured, and graph-based retrieval

### Evaluation Framework
- **Retrieval Metrics** — Context precision, context recall, MRR, NDCG
- **Generation Metrics** — Faithfulness, answer relevance, hallucination rate (RAGAS or equivalent)
- **Domain-Specific Custom Metric** — Design one metric unique to your domain
- **Ablation Study** — Systematic evaluation of each component's contribution

### Enterprise Platform
- **Authentication** — Secure login with role-based access control
- **Multi-Tenant Architecture** — Data isolation, tenant-specific configurations, usage tracking
- **Document Lifecycle** — Upload, parse, chunk, index, version, monitor, archive, delete — with status tracking
- **Observability** — LLM tracing via LangSmith/LangFuse/equivalent, structured logging with correlation IDs, metrics dashboard
- **Notifications** — Slack/webhook integration for pipeline events and alerts
- **Audit Trail** — Query logs, document provenance, compliance logging

### Deployment
- **Live Deployed Application** — Accessible via public URL
- **React Frontend** — Query interface, document management, knowledge graph visualization, eval dashboard, admin panel
- **API Backend** — RESTful or GraphQL, documented, rate-limited, async processing
- **GitHub Repository** — Clean code, documentation, CI/CD, Docker support

---

## Scoring Rubric (500 Marks)

| Category | Marks | Weight | What We Evaluate |
|----------|-------|--------|-----------------|
| **RAG Architecture & Retrieval Quality** | 150 | 30% | Chunking strategy, router, knowledge graph, multimodal, agentic pipeline, hybrid retrieval |
| **Evaluation Framework** | 100 | 20% | Retrieval metrics, generation metrics, custom domain metric, ablation study |
| **System Architecture & Engineering** | 100 | 20% | Auth, multi-tenant, document lifecycle, API design, scalability, code quality |
| **Frontend & User Experience** | 75 | 15% | React UI, query experience with citations, admin dashboard, eval dashboard |
| **Deployment & Demo** | 75 | 15% | Live deployment, demo quality, documentation, GitHub repo |
| **Total** | **500** | **100%** | |

### Grade Boundaries

| Grade | Marks | Description |
|-------|-------|-------------|
| Outstanding | 450-500 | Production-quality system. Could be demoed to enterprise clients |
| Excellent | 400-449 | Strong across all categories. Minor gaps in 1-2 areas |
| Good | 325-399 | Solid implementation with some components basic but functional |
| Satisfactory | 250-324 | Core RAG works but missing advanced components or weak evals |
| Needs Improvement | < 250 | Significant gaps in architecture, evaluation, or deployment |

---

## Data Sources

Each project provides **5 core data sources** with download links and API documentation. You must find and integrate **2+ additional sources** on your own. Your choice of additional sources must be justified in your documentation.

See your chosen project's detailed brief for specific data sources.

---

## What We Provide vs. What You Decide

| We Provide | You Decide |
|-----------|-----------|
| Problem statement | Solution architecture |
| 5 core data sources | 2+ additional data sources |
| 30 evaluation queries (4 tiers) | Additional test cases |
| Scoring rubric (500 marks) | Depth of each component |
| Deployment requirements | Tech stack and tooling |
| Enterprise feature requirements | Implementation approach |
| This document | Everything else |

### What We Deliberately Do NOT Specify

- Which embedding model to use
- Which LLM to use
- Which vector database to use
- Which agent framework to use (LangGraph, CrewAI, custom — your choice)
- How to structure your chunking strategy
- How to design your knowledge graph schema
- How to implement your RAG router logic
- How to handle multimodal data

**The problem is defined. The solution is yours to architect.**

---

## Enterprise Feature Requirements

### Observability Stack

Your system must have production-grade observability:

```
LLM Calls ─────> LangSmith / LangFuse / Phoenix
                  (trace latency, tokens, cost, quality)

Application ────> Structured Logging (JSON)
                  (correlation IDs, request lifecycle)

Metrics ────────> Dashboard
                  (latency P50/P95, error rate, retrieval precision, usage per tenant)
```

### Notification System

Pipeline events must trigger external notifications:

```
Document Ingested ──────> Slack Channel / Webhook
Eval Run Complete ──────> Slack Channel / Webhook
Error / Alert ──────────> Slack Channel / Webhook
Risk Threshold Breach ──> Slack Channel / Webhook (SupplyChainNexus)
Safety Signal ──────────> Slack Channel / Webhook (PharmaSynth)
Anomaly Detected ───────> Slack Channel / Webhook (M&A Oracle)
```

### Audit & Compliance

Every query must produce an audit record:

```json
{
  "query_id": "uuid",
  "tenant_id": "tenant-abc",
  "user_id": "user-123",
  "timestamp": "2026-03-27T10:30:00Z",
  "query": "original user query",
  "route_taken": "financial_structured",
  "sources_retrieved": ["10-K-AAPL-2024-Item1A", "XBRL-AAPL-Q3-2024"],
  "retrieval_scores": [0.89, 0.76],
  "graph_paths_traversed": ["AAPL -> Subsidiary -> Patent"],
  "generated_answer": "...",
  "confidence_score": 0.82,
  "tokens_used": 4521,
  "latency_ms": 2340,
  "user_feedback": null
}
```

---

## Document Lifecycle

Your system must manage documents through their full lifecycle with UI status indicators:

```
Upload ──> Validate ──> Parse ──> Chunk ──> Embed ──> Index ──> Version
  |          |           |         |          |         |         |
  v          v           v         v          v         v         v
[Pending] [Valid/    [Extracted  [Section- [Vector   [VectorDB [v1, v2,
           Invalid]   text,       aware,    + Graph   + Graph   v3...]
                      tables,     hierarch- embed-    DB +
                      images]     ical]     dings]    Metadata]
                                                         |
                                                         v
                                              Monitor ──> Archive ──> Delete
                                              (query      (soft       (cascade
                                               perf)      delete)     cleanup)
```

---

## Timeline

| Week | Milestone |
|------|-----------|
| Week 1 | Project selection, data ingestion, chunking, embedding, initial RAG pipeline working end-to-end |
| Week 2 | Knowledge graph, RAG router, agentic pipeline, multimodal, NL-to-SQL, enterprise features (auth, multi-tenant, observability) |
| Week 3 | Evaluation framework, ablation study, frontend polish, deployment, documentation, demo prep |

---

## Submission

1. **GitHub Repository** — Public repo with README, architecture docs, setup instructions
2. **Live Deployed Application** — Accessible URL with working demo
3. **Demo** — 15-minute structured walkthrough:
   - Architecture overview (2 min)
   - Easy query → show basic retrieval (2 min)
   - Hard query → show where naive RAG fails → show your system succeeds (5 min)
   - Evaluation results + ablation study (3 min)
   - Enterprise features: observability, notifications, audit trail (3 min)
4. **Evaluation Report** — Metrics across all 4 query tiers, ablation results, custom metric analysis

---

## Getting Started

1. Read all three project briefs thoroughly
2. Choose your project
3. Explore the provided data sources — download, parse, understand the data
4. Design your architecture BEFORE writing code
5. Start with naive RAG as your baseline — measure how bad it is
6. Iteratively add advanced components and measure improvement at each step
7. Build the enterprise platform around your RAG pipeline
8. Evaluate rigorously — your ablation study is 25 marks

Good luck. Build something that would impress an enterprise engineering team.
