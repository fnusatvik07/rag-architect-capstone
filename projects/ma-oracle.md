# M&A Oracle: Corporate Due Diligence Intelligence

**Industry:** Finance / Investment Banking / Private Equity
**Difficulty:** Enterprise-Grade
**Estimated Effort:** 4-6 weeks

> **Architecture Guide**: See the [A-to-Z Architecture Guide](../web/src/data/architecture.ts) and [RAG Technology Landscape 2026](../RAG_TECHNOLOGY_LANDSCAPE_2026.md) for detailed tool options at every pipeline step. The strategy (which tools, frameworks, and approaches you use) is YOUR decision.

---

## Problem Statement

A private equity firm evaluates 200+ potential acquisition targets per year. Each due diligence process requires analysts to synthesize information across SEC filings, earnings call transcripts, patent portfolios, and litigation records — looking for hidden risks, overstated assets, and strategic misalignments. The most valuable insights live in the **contradictions**: what management says on calls vs. what footnotes reveal, how risk factor language shifts quarter-over-quarter, and where patent portfolio gaps create competitive vulnerability.

Build an **Agentic RAG system** that can perform automated due diligence analysis by reasoning across financial filings, transcripts, structured financial data, patent records, and legal proceedings.

### Why This Problem Exists

- A single 10-K filing is **100-300 pages** with legally mandated sections
- Management incentives cause **deliberate obfuscation** in financial language
- The real risks hide in **footnotes**, not headlines
- **Contradictions between sources** are the actual signal (earnings call optimism vs. 10-K risk disclosures)
- A missed liability during due diligence can cost the acquirer **billions**

### Why Semantic Search Alone Will Fail

| Failure Mode | Example | Why Embeddings Can't Handle It |
|---|---|---|
| **Deliberate vagueness** | "Goodwill impairment", "material weakness in internal controls" | Precise legal meanings that generic embeddings blur |
| **Numerical reasoning** | "Did revenue growth decelerate Q3 2024 vs Q3 2023 on constant-currency basis?" | Requires extracting numbers from tables and computing ratios |
| **Cross-document contradictions** | CEO says "strong pipeline" on call, 10-K says "significant customer concentration risk" | Both embed as positive/negative — contradiction detection needs structured comparison |
| **Version sensitivity** | Same risk described differently across 10 filings | Naive retrieval returns wrong version of the same disclosure |
| **Entity disambiguation** | Company X has 47 subsidiaries, 3 joint ventures, and 200+ patents under different names | Graph relationships needed to connect entities |

---

## Data Sources

### Provided (5 Core Sources)

#### 1. SEC EDGAR — Full-Text 10-K and 10-Q Filings
- **URL**: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&type=10-K&dateb=&owner=include&count=40
- **API**: https://efts.sec.gov/LATEST/search-index?q=%22annual+report%22&dateRange=custom&startdt=2020-01-01
- **Full-Text Search**: https://efts.sec.gov/LATEST/search-index
- **Format**: HTML + embedded tables + XBRL inline
- **Size**: Millions of filings, recommend scoping to S&P 500 companies (last 5 years)
- **What's Inside**: Complete annual and quarterly reports with Items 1, 1A (Risk Factors), 7 (MD&A), 7A (Quantitative Market Risk), 8 (Financial Statements + Footnotes)
- **Why It's Hard**: HTML parsing varies by filer. Tables are embedded in HTML (not separate files). Footnotes to financial statements are buried deep but contain critical risk data. XBRL tags provide structured data but coverage is inconsistent.

#### 2. SEC EDGAR — 8-K Material Event Filings
- **URL**: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&type=8-K&dateb=&owner=include&count=40
- **Format**: HTML text + attachments (earnings releases, presentations)
- **Size**: 100,000+ per year across all filers
- **What's Inside**: Material event disclosures: earnings releases, executive changes, acquisitions, litigation outcomes, guidance updates
- **Why It's Hard**: Temporal sequencing matters — events must be ordered chronologically. Attachments (ex-99.1) contain earnings presentations with charts and tables. Event types (Items 2.02, 5.02, 8.01, etc.) must be classified correctly.

#### 3. SEC Financial Statement Data Sets (XBRL)
- **URL**: https://www.sec.gov/dera/data/financial-statement-data-sets
- **Format**: Structured TSV files (submissions, numbers, tags)
- **Size**: All XBRL-tagged financial data from SEC filers
- **What's Inside**: Standardized financial metrics: revenue, net income, total assets, total debt, cash flow — tagged with XBRL taxonomy
- **Why It's Hard**: This is STRUCTURED numerical data — not text. Your system must query it like a database for precise financial calculations (growth rates, margins, ratios). XBRL taxonomy has thousands of tags with subtle differences.

#### 4. Earnings Call Transcripts
- **Sources**:
  - SEC 8-K filings (Item 2.02) contain earnings release text
  - Public sources: Motley Fool Transcripts (https://fool.com/earnings-call-transcripts/), SeekingAlpha (limited free)
  - Alternative: Build from SEC FWP (Free Writing Prospectus) filings
- **Format**: Text (conversational — Q&A format)
- **Size**: 4 quarters x 5+ years x target companies
- **What's Inside**: Management prepared remarks + analyst Q&A. Reveals sentiment, hedging language, deflection patterns, forward guidance
- **Why It's Hard**: Conversational text requires different chunking than formal filings. The signal is in HOW things are said (hedging, qualifying), not just WHAT is said. Must be compared against formal filing language for contradiction detection.

#### 5. USPTO PatentsView
- **URL**: https://patentsview.org/download/data-download-tables
- **API**: https://search.patentsview.org/docs/docs/Search%20API/SearchAPIReference/
- **Format**: Structured TSV/CSV + claim text
- **Size**: 13M+ patents with claims, descriptions, citations, assignees
- **What's Inside**: Patent claims (independent + dependent), assignee information, citation networks, technology classification (CPC codes), filing and grant dates
- **Why It's Hard**: Patent claims use deliberately abstract language. Citation networks reveal competitive positioning. Patent family trees (continuations, divisionals) create complex version relationships. Mapping patents to business segments requires entity resolution.

### Find Yourself (2+ Additional Sources)

You must identify, justify, and integrate at least **2 additional data sources**. Consider:

- **CourtListener / RECAP** — federal court opinions and dockets (litigation exposure)
- **SEC DEF 14A Proxy Statements** — executive compensation, board composition, related-party transactions
- **SEC S-1/F-1 Filings** — IPO prospectuses with detailed risk disclosures
- **EDGAR Company Facts API** — structured company metadata
- **News APIs** — for sentiment and event correlation
- **Industry benchmarks** — for comparative financial analysis
- **ESG ratings/reports** — environmental, social, governance risk data

---

## Required Advanced Concepts

### Knowledge Graph
Build a graph connecting: **Company** → **Subsidiary** → **Board Member** → **Filing** → **Risk Factor** → **Patent** → **Litigation** → **Competitor**

Cross-entity reasoning: "Show me all companies where Board Member X has connections, and check if any related-party transactions exist across those entities."

### RAG Router
Minimum 4 routes:
- Financial metrics queries → XBRL structured data pipeline (SQL/computation)
- Narrative risk analysis → 10-K/10-Q text retrieval (hierarchical document search)
- Management sentiment → Earnings transcripts (conversational text search)
- IP / patent queries → PatentsView (structured + text search)
- Material events → 8-K filings (temporal event retrieval)

### Book RAG / Page Indexing
SEC filings are legally structured documents. Your system must:
- Index by Item number (Item 1, 1A, 7, 7A, 8)
- Preserve footnote relationships to financial statements
- Handle exhibit cross-references (Ex-99.1 earnings release attached to 8-K)
- Cite exact section and filing date in answers

### Agentic RAG
Due diligence requires multi-step analysis:
1. Identify the target company and all related entities (subsidiaries, JVs)
2. Retrieve financial metrics across time (XBRL structured query)
3. Analyze risk factor evolution across filings (text comparison)
4. Cross-reference management statements with filed disclosures
5. Assess patent portfolio strength and expiration timeline
6. Flag contradictions and anomalies
7. Synthesize a risk-scored due diligence summary

### Multimodal RAG
- **Financial Tables**: Balance sheets, income statements, cash flow — extract and compute
- **XBRL Structured Data**: Query as database, not text
- **Earnings Presentation Charts**: Extract data points from management's visual framing
- **Patent Diagrams**: Understand technical scope of IP holdings

### Evaluation
- **Numerical Accuracy**: Zero tolerance for hallucinated financial figures
- **Contradiction Detection**: Can the system find where management says X but the filing says Y?
- **Citation Accuracy**: Every claim must trace to a specific filing, section, and date
- **Completeness**: Did the system surface all material risk factors?
- **Custom Metric**: Design a "Due Diligence Confidence Score" that weights high-risk findings

---

## Evaluation Queries

### Tier 1 — Basic Retrieval (7 queries)
1. "What was Apple's total revenue in fiscal year 2024?"
2. "List the risk factors disclosed in Tesla's most recent 10-K Item 1A."
3. "Who are the current board members of Microsoft?"
4. "How many patents does Alphabet/Google hold related to machine learning?"
5. "What was Amazon's operating cash flow in Q3 2024?"
6. "What material events did Nvidia disclose in 8-K filings in 2024?"
7. "What is Meta's revenue breakdown by segment?"

### Tier 2 — Version/Specificity (8 queries)
8. "Compare Amazon's revenue recognition policy language across the last 4 annual filings. Has anything material changed?"
9. "What percentage of Nvidia's patents filed in the last 3 years are classified under CPC codes related to inference optimization vs. training?"
10. "How has Tesla's risk factor language about 'production capacity' evolved from 2021 to 2024?"
11. "What was the quarter-over-quarter change in Apple's gross margin for each quarter in fiscal 2024, computed from XBRL data?"
12. "Compare the CEO compensation structure in Alphabet's DEF 14A proxy statements from 2022 and 2024."
13. "Which specific Item 1A risk factors were added new (not modified) in Microsoft's most recent 10-K vs. the prior year?"
14. "What is the trend in Meta's R&D spending as a percentage of revenue over the last 8 quarters?"
15. "How many of Amazon's patents granted in 2023-2024 cite their own earlier patents vs. competitor patents?"

### Tier 3 — Multi-Source Cross-Referencing (8 queries)
16. "Identify all instances where Meta's CEO's statements on earnings calls about metaverse investment timeline contradicted the CapEx guidance in their 10-K filings from 2022-2024."
17. "For Microsoft's Activision acquisition, compare the risk factors in the proxy statement vs. what was discussed on earnings calls. Where did language diverge?"
18. "Cross-reference Nvidia's patent filing activity in autonomous driving with their revenue disclosures for the automotive segment. Is patent investment proportional to revenue?"
19. "Analyze the language used to describe AI-related risks across the 10-K filings of Apple, Google, Microsoft, Amazon, and Meta. Which company's disclosures are most specific vs. most boilerplate?"
20. "For Tesla, correlate the timing of 8-K material event disclosures (executive departures, facility changes) with changes in risk factor language in subsequent 10-Q filings."
21. "Compare the 'customer concentration' risk factor disclosures of the top 5 cloud infrastructure providers. Cross-reference with their actual revenue concentration data from XBRL."
22. "Which S&P 500 tech companies have the highest ratio of patent applications to granted patents in the AI/ML space, and how does this correlate with their R&D spending trajectory?"
23. "Identify instances where a company's earnings call forward guidance was contradicted by risk factor changes in the subsequent quarterly filing."

### Tier 4 — Full Agentic Pipeline (7 queries)
24. "Build a complete due diligence risk profile for Snowflake: financial health trajectory (XBRL), IP portfolio strength and differentiation (patents), management credibility (earnings call vs. filing consistency), and competitive positioning vs. Databricks (cross-entity patent analysis)."
25. "Analyze Company X's last 3 years of 10-K filings: extract ALL related-party transactions from footnotes, cross-reference with board member affiliations from proxy statements, compute total related-party transaction value as % of revenue, and flag any that exceed 1% of revenue."
26. "For a hypothetical acquisition of CrowdStrike by a PE firm: identify the top 10 risk factors from filings, assess IP defensibility from patent portfolio, compute key financial ratios from XBRL, analyze management tone shift over the last 4 earnings calls, and produce a scored risk matrix."
27. "Trace the complete patent citation chain for Nvidia's H100/Blackwell GPU architecture patents. Who are the most-cited prior art holders, and do any create freedom-to-operate risk based on claim overlap analysis?"
28. "Identify ALL S&P 500 companies that disclosed 'material weakness in internal controls' in any filing in the last 3 years. For each, track: did the earnings call preceding the disclosure show any hedging language on financial reporting? Was the weakness remediated in subsequent filings?"
29. "Compare the due diligence risk profiles of two potential acquisition targets in the cybersecurity space (e.g., Fortinet vs. Palo Alto Networks) across all dimensions: financial trajectory, IP portfolio, litigation exposure, management credibility, and customer concentration."
30. "A PE firm is evaluating a take-private of a public SaaS company. Using filings from the last 3 years: compute the LTM (last twelve months) financial metrics from XBRL, identify all change-of-control provisions in filed agreements, assess patent portfolio value, and flag any undisclosed related-party risks from cross-referencing management bios with subsidiary filings."

---

## Enterprise Requirements

### Observability & Logging
- **LLM Observability**: Integrate LangSmith, LangFuse, or equivalent — trace every LLM call, retrieval step, agent decision with latency and token cost
- **Structured Logging**: JSON-structured application logs with correlation IDs. Every request must be traceable end-to-end: query → route → retrieve → generate → respond
- **Cost Tracking**: Per-query token usage and estimated cost. Per-tenant usage aggregation

### Notifications
- **Slack/Webhook Integration**: Pipeline events must trigger notifications:
  - Document ingestion pipeline: start, complete, error
  - Evaluation runs: complete with summary metrics
  - System alerts: latency spikes, error rate increases, retrieval quality drops
- **Configurable Alert Thresholds**: Admin can set thresholds for automated alerts

### Audit Trail
- **Query Audit Log**: Every query with full context — user, tenant, timestamp, retrieval sources, generated answer, confidence score, user feedback
- **Document Provenance**: Which documents contributed to which answers, with retrieval scores
- **Financial Data Handling**: Given this involves financial filings, demonstrate awareness of data integrity practices — version-locked references, no stale data in answers

---

## Deliverables Checklist

- [ ] Deployed web application (live URL)
- [ ] Authentication with role-based access
- [ ] Multi-tenant architecture with data isolation
- [ ] Document lifecycle management (upload through archive)
- [ ] React frontend with query interface + admin dashboard
- [ ] Knowledge graph with visualization
- [ ] RAG router with minimum 4 retrieval strategies
- [ ] Agentic pipeline for multi-hop queries
- [ ] Multimodal handling (financial tables + XBRL + at least 1 other modality)
- [ ] Evaluation framework with RAGAS + custom due diligence metric
- [ ] Ablation study (contribution of each component)
- [ ] LLM observability integration (LangSmith/LangFuse)
- [ ] Slack/webhook notifications for pipeline events
- [ ] Structured logging with correlation IDs
- [ ] GitHub repository with documentation
- [ ] Demo video or live walkthrough
