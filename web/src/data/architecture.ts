export interface ToolOption {
  name: string;
  badge?: string; // "recommended" | "budget" | "open-source" | "enterprise"
  pros: string[];
  cons: string[];
  bestFor: string;
}

export interface PipelineStep {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  deliverables: string[];
  options: ToolOption[];
  architectureNotes: string[];
  diagramAscii?: string;
}

export const pipelineSteps: PipelineStep[] = [
  {
    id: "data-ingestion",
    number: 1,
    title: "Data Ingestion & Parsing",
    subtitle: "Raw documents → Structured content",
    description:
      "Transform raw documents (PDF, HTML, XML, XBRL, CSV) into clean, structured text with preserved formatting, extracted tables, and identified images. This is your foundation — garbage in, garbage out.",
    icon: "download",
    color: "#6366f1",
    deliverables: [
      "Document parser that handles all source formats for your project",
      "Table extraction pipeline with >90% accuracy on your domain tables",
      "Image/chart extraction and cataloging",
      "Metadata extraction (date, version, document type, sections)",
      "Raw content storage with original-to-parsed mapping",
    ],
    options: [
      {
        name: "Docling (IBM)",
        badge: "recommended",
        pros: ["97.9% accuracy on complex tables", "Open-source", "DocLayNet + TableFormer", "Best structure preservation"],
        cons: ["Slower than LlamaParse", "Requires self-hosting"],
        bestFor: "Complex enterprise docs with financial/scientific tables",
      },
      {
        name: "LlamaParse",
        badge: "budget",
        pros: ["Fastest processing (~6s regardless of size)", "Good structure preservation", "Cloud API"],
        cons: ["Struggles on complex layouts", "Paid API", "Closed-source"],
        bestFor: "Speed-sensitive pipelines, simpler document layouts",
      },
      {
        name: "Unstructured.io",
        badge: "enterprise",
        pros: ["100% accuracy on simple tables", "Broad format support", "Enterprise platform"],
        cons: ["75% on complex tables", "Heavier infrastructure"],
        bestFor: "Enterprise pipelines needing broad format coverage",
      },
      {
        name: "Reducto",
        badge: "enterprise",
        pros: ["20% higher accuracy on real-world docs", "Agentic OCR self-correction", "Bounding-box provenance for citations", "SOC 2 + HIPAA"],
        cons: ["Paid API", "Newer ecosystem"],
        bestFor: "Regulated industries needing field-level citation provenance",
      },
      {
        name: "Marker",
        badge: "open-source",
        pros: ["Fast", "Open-source", "Good PDF to Markdown conversion"],
        cons: ["Less accurate on complex layouts", "Limited table handling"],
        bestFor: "Quick Markdown conversion, preprocessing for LLMs",
      },
    ],
    architectureNotes: [
      "Use a hybrid strategy: Docling for complex docs, LlamaParse for simple ones",
      "Always store the original document alongside the parsed output",
      "Extract and store table data separately — they need a different retrieval strategy than text",
      "Build format-specific parsers: SEC HTML filings need different handling than FDA XML labels",
      "Implement retry logic for failed parsing — some documents need OCR fallback",
    ],
    diagramAscii: `Raw Documents                     Parsed Output
┌─────────┐     ┌──────────┐     ┌──────────────┐
│  PDF     │────▶│          │────▶│ Sections     │
│  HTML    │     │  Parser  │     │ Tables       │
│  XML     │     │  Engine  │     │ Images       │
│  CSV     │     │          │     │ Metadata     │
│  XBRL    │────▶│ (Docling │────▶│ Raw Text     │
└─────────┘     │  /Llama  │     └──────┬───────┘
                │  Parse)  │            │
                └──────────┘     ┌──────▼───────┐
                                 │  Document    │
                                 │  Store       │
                                 │  (S3/Local)  │
                                 └──────────────┘`,
  },
  {
    id: "chunking",
    number: 2,
    title: "Chunking & Indexing Strategy",
    subtitle: "Structured content → Retrievable units",
    description:
      "Split parsed documents into retrievable units that preserve semantic meaning AND document structure. Your chunking strategy directly determines retrieval quality — this is where most RAG systems fail silently.",
    icon: "layers",
    color: "#8b5cf6",
    deliverables: [
      "Section-aware chunking that respects document hierarchy",
      "Hierarchical index with parent-child relationships (page → section → chunk)",
      "Metadata attached to every chunk (source doc, section, page, version, date)",
      "Chunk overlap strategy that prevents information loss at boundaries",
      "Table chunks stored separately with structured representation",
    ],
    options: [
      {
        name: "Recursive Character (512 tokens, 50-100 overlap)",
        badge: "recommended",
        pros: ["Benchmark winner at 69% accuracy (Feb 2026 Vecta test)", "Simple", "Predictable", "Works everywhere"],
        cons: ["No semantic awareness", "May split mid-concept"],
        bestFor: "Default starting point for any RAG system",
      },
      {
        name: "Contextual Chunking (Anthropic-style)",
        badge: "recommended",
        pros: ["Prepend title/heading/summary to each chunk", "Chunks are self-contained", "Big retrieval gains"],
        cons: ["Requires LLM call per chunk (expensive)", "Adds ingestion latency"],
        bestFor: "High-value document collections where quality justifies cost",
      },
      {
        name: "Hierarchical (Parent-Child)",
        badge: "recommended",
        pros: ["Multiple granularities", "Retrieve child, return parent for context", "Best of both worlds"],
        cons: ["Complex indexing", "More storage", "Query-time overhead"],
        bestFor: "Long documents where section context matters (SEC filings, FDA labels, legal docs)",
      },
      {
        name: "Adaptive / Structure-Aware",
        pros: ["87% accuracy in clinical study", "Aligns to logical topic boundaries", "Respects document structure"],
        cons: ["Requires understanding document format", "More complex implementation"],
        bestFor: "Structured docs with clear section boundaries (legal, medical, financial)",
      },
      {
        name: "Late Chunking (Jina)",
        pros: ["Preserves context from surrounding text", "Handles pronouns/cross-references"],
        cons: ["Sacrifices some relevance vs contextual", "Requires specific model support"],
        bestFor: "Documents with heavy cross-references and ambiguous pronouns",
      },
      {
        name: "Semantic Chunking",
        pros: ["Groups related content regardless of length"],
        cons: ["Only 54% accuracy in 2026 benchmark", "Expensive (embedding per sentence)", "Fragments avg 43 tokens"],
        bestFor: "Experimental — underperforms benchmarks despite sounding intuitive",
      },
    ],
    architectureNotes: [
      "Start with recursive 512-token splitting as your BASELINE — measure everything against it",
      "Add contextual enrichment (prepend section headers/summaries) for high-value documents",
      "Use hierarchical indexing for long-form documents — store page, section, and chunk levels",
      "NEVER lose metadata: every chunk must know its source doc, section, page, and version",
      "Tables should be chunked differently from text — consider storing table rows with column headers prepended",
      "Semantic chunking sounds smart but benchmarks show it underperforms — test before committing",
    ],
    diagramAscii: `Parsed Document                   Hierarchical Index
┌───────────────┐                ┌─────────────────────┐
│ Document      │                │ Level 0: Document   │
│ ├── Section 1 │    Chunking   │ ├─ Level 1: Section  │
│ │   ├── Para  │───Strategy───▶│ │  ├─ Level 2: Chunk │
│ │   ├── Table │               │ │  ├─ Level 2: Chunk │
│ │   └── Para  │               │ │  └─ Level 2: Table │
│ ├── Section 2 │               │ ├─ Level 1: Section  │
│ │   └── ...   │               │ │  └─ ...            │
│ └── Footnotes │               │ └─ Level 1: Footnotes│
└───────────────┘               └─────────────────────┘
                                 Each chunk carries:
                                 → source_doc, section_id
                                 → page_number, version
                                 → parent_chunk_id
                                 → chunk_type (text/table)`,
  },
  {
    id: "embeddings",
    number: 3,
    title: "Embedding & Vector Storage",
    subtitle: "Chunks → Vector representations → Searchable index",
    description:
      "Convert text chunks into dense vector representations and store them in a vector database with metadata filtering. Your embedding model choice determines the semantic understanding ceiling of your entire system.",
    icon: "brain",
    color: "#3b82f6",
    deliverables: [
      "Embedding pipeline with batch processing for large document collections",
      "Vector database configured with appropriate index type and distance metric",
      "Metadata filtering setup (filter by source, date, version, section, document type)",
      "Hybrid search implementation (dense + sparse for keyword + semantic)",
      "Embedding versioning strategy (re-embed when model changes)",
    ],
    options: [
      {
        name: "Cohere Embed v4",
        badge: "recommended",
        pros: ["Top MTEB score (65.2)", "Native text + image in same space", "Best multilingual", "Production API"],
        cons: ["$0.12/M tokens", "Vendor dependency"],
        bestFor: "Production systems needing multimodal + multilingual",
      },
      {
        name: "OpenAI text-embedding-3-large",
        pros: ["Strong accuracy (MTEB 64.6)", "Easy API", "Mature ecosystem", "Dimension reduction support"],
        cons: ["$0.13/M tokens", "No multimodal"],
        bestFor: "Teams in OpenAI ecosystem, high-accuracy text-only needs",
      },
      {
        name: "Voyage AI 3.5",
        badge: "budget",
        pros: ["Best price/performance", "200M free tokens", "Strong benchmarks (~64 MTEB)"],
        cons: ["Smaller ecosystem"],
        bestFor: "Budget-conscious production deployments",
      },
      {
        name: "BGE-M3",
        badge: "open-source",
        pros: ["Dense + sparse + multi-vector in ONE model", "100+ languages", "Free/self-hosted"],
        cons: ["Slightly lower MTEB (63.0)", "Self-hosting complexity"],
        bestFor: "Self-hosted, hybrid retrieval without separate BM25 pipeline",
      },
      {
        name: "Nomic Embed v2",
        badge: "open-source",
        pros: ["Apache 2.0", "8K context", "Matryoshka dimensions (768→256)", "MoE architecture"],
        cons: ["~62 MTEB", "Smaller community"],
        bestFor: "Open-source, long-context, flexible dimension needs",
      },
    ],
    architectureNotes: [
      "Choose embedding model BEFORE chunking — your chunk size should align with model's optimal input length",
      "Always implement hybrid search: dense vectors catch semantic similarity, sparse (BM25) catches exact terms",
      "Domain-specific terminology (drug names, legal terms, financial jargon) often needs sparse search to work",
      "BGE-M3 is unique: it gives you dense + sparse + multi-vector from ONE model — simplifies hybrid",
      "For multimodal: ColPali/ColQwen process page screenshots directly — no OCR needed, but larger index",
      "Re-embedding is expensive — version your embeddings and only re-embed when the model changes",
    ],
    diagramAscii: `Chunks + Tables + Images           Vector Database
┌──────────┐                      ┌────────────────────┐
│ Text     │──▶ Embed ──▶ Dense ─▶│                    │
│ Chunks   │          Model       │  Vector Index      │
├──────────┤                      │  (HNSW/IVF)        │
│ Table    │──▶ Structured ──────▶│                    │
│ Chunks   │    Representation    │  Metadata Store    │
├──────────┤                      │  (filter by:       │
│ Images / │──▶ Multimodal ──────▶│   source, date,    │
│ Charts   │    Embed (ColPali)   │   version, type)   │
└──────────┘                      │                    │
      +                           │  Sparse Index      │
┌──────────┐                      │  (BM25 / SPLADE)   │
│ BM25/    │──▶ Sparse Vectors ─▶│                    │
│ SPLADE   │                      └────────────────────┘
└──────────┘`,
  },
  {
    id: "knowledge-graph",
    number: 4,
    title: "Knowledge Graph Construction",
    subtitle: "Entities & relationships → Graph database",
    description:
      "Extract entities and relationships from your documents and build a knowledge graph that enables multi-hop reasoning impossible with vector search alone. The graph captures WHO, WHAT, WHERE, WHEN relationships that embeddings flatten.",
    icon: "git-branch",
    color: "#10b981",
    deliverables: [
      "Entity extraction pipeline (LLM-based NER + relation extraction)",
      "Graph schema design specific to your domain",
      "Graph database populated with entities and relationships",
      "Graph-enhanced retrieval: use graph traversal to find relevant documents",
      "Graph visualization accessible from the UI",
    ],
    options: [
      {
        name: "Neo4j",
        badge: "recommended",
        pros: ["Broadest ecosystem", "Native vector indexes", "Cypher query language", "RBAC + clustering", "Largest community"],
        cons: ["Higher latency than FalkorDB", "More expensive", "Heavier"],
        bestFor: "General-purpose graph + RAG; enterprise with existing Neo4j",
      },
      {
        name: "FalkorDB",
        badge: "recommended",
        pros: ["6.7x faster QPS than Neo4j", "500x faster p99 latency", "GraphRAG-SDK", "Built for AI"],
        cons: ["Smaller ecosystem", "Fewer enterprise features"],
        bestFor: "Performance-critical GraphRAG; real-time AI applications",
      },
      {
        name: "Memgraph",
        pros: ["Most memory-efficient (415MB vs 2.7GB)", "C++ implementation", "Real-time streaming"],
        cons: ["Smaller community", "Fewer integrations"],
        bestFor: "Memory-constrained environments",
      },
      {
        name: "Amazon Neptune",
        badge: "enterprise",
        pros: ["Fully managed AWS", "AWS ecosystem", "Serverless option"],
        cons: ["Vendor lock-in", "Less flexible query language"],
        bestFor: "AWS-native architectures",
      },
    ],
    architectureNotes: [
      "Graph schema should mirror your domain: Drug→Pathway→Interaction, Company→Subsidiary→Filing, Supplier→Component→Country",
      "Use LLM-based entity extraction (GPT-4o / Claude) with structured output (JSON mode) for reliability",
      "Standard pipeline: chunk → LLM NER + relation extraction → canonicalize entities → upsert to graph",
      "GraphRAG achieves 85%+ accuracy vs 70% for vector-only on complex multi-hop queries",
      "Consider LightRAG or nano-graphrag for simpler graph construction — Microsoft GraphRAG is expensive to index",
      "Your graph should ENHANCE retrieval, not replace it: vector search finds documents, graph finds connections",
    ],
    diagramAscii: `Documents               Entity Extraction              Graph DB
┌──────────┐           ┌──────────────┐           ┌──────────────┐
│ Parsed   │──▶ LLM ──▶│ Entities:    │──▶ Upsert │  (Drug)      │
│ Chunks   │   (NER +  │  Drug A      │           │   │          │
│          │  Relations)│  Drug B      │           │   ├──(CYP2C9)│
│          │           │  CYP2C9      │           │   │          │
│          │           │              │           │  (Drug B)    │
│          │           │ Relations:   │           │              │
│          │           │  A─inhibits─▶│           │  Traversal:  │
│          │           │    CYP2C9    │           │  A ──▶ CYP ──│
│          │           │  B─substrate─│           │    ──▶ B     │
│          │           │    CYP2C9    │           │  = Interaction│
└──────────┘           └──────────────┘           └──────────────┘`,
  },
  {
    id: "rag-router",
    number: 5,
    title: "RAG Router & Query Classification",
    subtitle: "User query → Optimal retrieval strategy",
    description:
      "Classify incoming queries and route them to the optimal retrieval pipeline. Different query types need fundamentally different retrieval strategies — a numerical query needs SQL, a conceptual query needs vector search, a relationship query needs graph traversal.",
    icon: "route",
    color: "#f59e0b",
    deliverables: [
      "Query classifier with 3-4+ distinct route categories",
      "Route-specific retrieval pipelines (vector, structured/SQL, graph, hybrid)",
      "Confidence scoring for route selection",
      "Fallback strategy when classifier confidence is low",
      "Routing metrics: accuracy, latency, per-route precision",
    ],
    options: [
      {
        name: "Semantic Router (Aurelio)",
        badge: "recommended",
        pros: ["50x faster than LLM classification (100ms vs 5000ms)", "Deterministic", "Embedding-based nearest-neighbor"],
        cons: ["Requires pre-defined route utterances", "Less flexible for novel intents"],
        bestFor: "High-throughput routing; latency-sensitive; deterministic behavior",
      },
      {
        name: "LLM-based Classification",
        pros: ["Most flexible", "Handles novel intents", "Can reason about complex queries"],
        cons: ["5000ms+ latency", "Expensive", "Non-deterministic"],
        bestFor: "Complex routing decisions; first-time setup",
      },
      {
        name: "Hybrid (Semantic Router + LLM fallback)",
        badge: "recommended",
        pros: ["Fast for known routes", "LLM handles edge cases", "Best of both worlds"],
        cons: ["More complex implementation", "Two systems to maintain"],
        bestFor: "Production systems needing both speed and flexibility",
      },
      {
        name: "Fine-tuned Intent Classifier",
        pros: ["Fast inference", "High accuracy on known intents", "Cheap at scale"],
        cons: ["Requires training data", "Can't handle unknown intents"],
        bestFor: "High-volume production with well-defined intent taxonomy",
      },
    ],
    architectureNotes: [
      "Pre-encode 10-20 example utterances per route for Semantic Router",
      "Routes should map to fundamentally different retrieval strategies, not just different prompts",
      "Example routes: factual_lookup → vector search, numerical_query → SQL/structured, relationship → graph, multi_hop → agentic",
      "Always have a fallback: if classifier confidence < threshold, use the most general retrieval pipeline",
      "Log every routing decision with confidence scores — this data trains your next iteration",
      "Measure per-route precision separately: your graph route may be excellent while your SQL route struggles",
    ],
    diagramAscii: `                    ┌─────────────────────────┐
                    │     RAG Router          │
 User Query ──────▶│                         │
                    │  Semantic Router (fast) │
                    │  + LLM fallback (edge)  │
                    └────────┬────────────────┘
                             │
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │ Vector       │ │ Structured   │ │ Graph        │
    │ Search       │ │ Query (SQL)  │ │ Traversal    │
    │              │ │              │ │              │
    │ Semantic     │ │ Financial    │ │ Multi-hop    │
    │ similarity   │ │ tables,      │ │ entity       │
    │ + reranking  │ │ XBRL data,   │ │ relationships│
    │              │ │ trade flows  │ │              │
    └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
           │                │                │
           └────────────────┼────────────────┘
                            ▼
                    ┌──────────────┐
                    │   Reranker   │
                    │   + Merger   │
                    └──────────────┘`,
  },
  {
    id: "nl-to-sql",
    number: 6,
    title: "NL-to-SQL & Structured Data Retrieval",
    subtitle: "Natural language → SQL queries → Precise structured answers",
    description:
      "Many enterprise queries require precise numerical answers from structured data — financial tables, adverse event counts, trade flow aggregations, sanctions lists. Vector search CANNOT answer 'What was Apple's revenue growth rate in Q3 2024?' — you need to translate natural language into SQL/structured queries and execute them against your data stores. This is the retrieval strategy that most RAG systems miss.",
    icon: "database",
    color: "#0ea5e9",
    deliverables: [
      "Schema design for structured data (XBRL financials, FAERS events, trade flows, sanctions lists)",
      "NL-to-SQL pipeline: user query → LLM generates SQL → execute → return structured result",
      "SQL validation and sanitization layer (prevent injection, validate schema references)",
      "Hybrid answer synthesis: combine SQL results with text retrieval for contextual answers",
      "Error handling: graceful fallback when SQL generation fails or returns empty",
      "Schema-aware prompting: provide table schemas to LLM for accurate SQL generation",
    ],
    options: [
      {
        name: "LLM Direct SQL Generation (GPT-4o / Claude)",
        badge: "recommended",
        pros: ["Highest accuracy for complex queries", "Handles JOINs, aggregations, subqueries", "No training data needed", "Adapts to any schema"],
        cons: ["Expensive per query", "Latency (1-3s)", "Can hallucinate column names", "Needs schema in prompt"],
        bestFor: "Complex analytical queries; financial data; when accuracy matters most",
      },
      {
        name: "Vanna.ai",
        badge: "recommended",
        pros: ["RAG-based SQL generation", "Learns from past queries", "Supports Postgres, MySQL, BigQuery, Snowflake", "Open-source core"],
        cons: ["Requires training on your schema", "Less flexible for novel query patterns"],
        bestFor: "Repeated query patterns; when you can build a training set of SQL examples",
      },
      {
        name: "SQLCoder / Defog",
        badge: "open-source",
        pros: ["Fine-tuned specifically for SQL generation", "Better than GPT-4 on SQL benchmarks", "Self-hostable", "Lower latency than API LLMs"],
        cons: ["Requires GPU for inference", "Less flexible for non-SQL tasks", "Limited to SQL generation"],
        bestFor: "Self-hosted deployments; high-volume SQL generation; cost-sensitive",
      },
      {
        name: "LangChain SQL Agent / LlamaIndex NLSQLTableQueryEngine",
        pros: ["Pre-built SQL chains/agents", "Schema auto-discovery", "Query validation", "Error recovery built-in"],
        cons: ["Framework dependency", "Less control over SQL generation", "Can be slow for complex schemas"],
        bestFor: "Quick integration; teams already using LangChain/LlamaIndex",
      },
      {
        name: "DuckDB (In-Process Analytics)",
        badge: "budget",
        pros: ["Zero setup", "Blazing fast for CSV/Parquet analytics", "Runs in-process", "SQL compliant", "Free"],
        cons: ["Not a full database", "No multi-user", "Data must fit in memory"],
        bestFor: "Analytical queries over CSV/Parquet files (FAERS, Comtrade, XBRL downloads)",
      },
    ],
    architectureNotes: [
      "ALWAYS include the table schema (CREATE TABLE statements) in your LLM prompt — this is the #1 factor for SQL accuracy",
      "Use few-shot examples: include 3-5 example (question, SQL) pairs for your specific domain",
      "Implement SQL validation: parse the generated SQL, verify table/column names exist, check for dangerous operations",
      "Chain-of-thought prompting improves SQL accuracy: ask the LLM to reason about which tables and JOINs are needed before writing SQL",
      "For XBRL financial data: pre-compute common metrics (revenue growth, margins, ratios) into a clean analytical table",
      "For FAERS adverse events: pre-aggregate into summary tables (drug × event × demographic counts) for faster querying",
      "DuckDB is perfect for capstone projects: load CSV/Parquet files directly, query with standard SQL, zero infrastructure",
      "Hybrid pattern: use SQL for the numerical answer, then use vector search to find narrative context that explains the numbers",
      "NEVER let raw LLM-generated SQL execute without validation — sanitize, whitelist tables, and use read-only connections",
    ],
    diagramAscii: `User Query: "What was Apple's revenue growth rate in Q3 2024?"

    │
    ▼
┌──────────────────────┐
│  NL-to-SQL Pipeline  │
│                      │
│  1. Schema Context   │   Table schemas provided
│     ┌────────────┐   │   to LLM as context:
│     │ Table:     │   │   ┌─────────────────────┐
│     │ financials │   │   │ CREATE TABLE fin (   │
│     │ company    │   │   │   company VARCHAR,   │
│     │ quarter    │   │   │   quarter VARCHAR,   │
│     │ revenue    │   │   │   revenue DECIMAL,   │
│     │ ...        │   │   │   ...                │
│     └────────────┘   │   └─────────────────────┘
│                      │
│  2. LLM Generates    │   "SELECT revenue, LAG(revenue)
│     SQL              │    OVER (ORDER BY quarter)
│                      │    FROM financials
│                      │    WHERE company = 'AAPL'"
│                      │
│  3. Validate SQL     │   ✓ Tables exist
│     (parse, check    │   ✓ Columns valid
│      schema, sanitize│   ✓ No dangerous ops
│                      │
│  4. Execute          │   ┌─────────────────┐
│                      │   │ Q3 2024: $94.9B  │
│                      │   │ Q3 2023: $81.8B  │
│                      │   │ Growth: +16.0%   │
│                      │   └─────────────────┘
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Hybrid Synthesis    │   SQL result (numbers)
│                      │   + Vector search (context)
│  "Apple's Q3 2024    │   = Complete answer
│   revenue was $94.9B,│
│   growing 16.0% YoY, │
│   driven primarily   │   ◄── narrative from 10-K
│   by iPhone and      │       retrieved via vector
│   Services growth"   │       search for context
└──────────────────────┘`,
  },
  {
    id: "advanced-retrieval",
    number: 7,
    title: "Advanced Retrieval & Reranking",
    subtitle: "Raw results → Precision-ranked context",
    description:
      "Upgrade raw retrieval results with reranking, query expansion, and self-correcting retrieval loops. Reranking alone adds 10-25% precision improvement. The 2026 consensus: retrieval quality matters far more than generation quality.",
    icon: "filter",
    color: "#ec4899",
    deliverables: [
      "Reranking pipeline applied to initial retrieval results",
      "At least one query expansion technique (HyDE, multi-query, or RAG-Fusion)",
      "Self-correcting retrieval loop (retrieve → evaluate → retry if insufficient)",
      "Sentence-window or parent-document retrieval for context preservation",
      "Retrieval metrics: precision@k, recall@k, MRR, NDCG",
    ],
    options: [
      {
        name: "Cohere Rerank 3.5",
        badge: "recommended",
        pros: ["Best accuracy", "100+ languages", "Production API", "Nimble variant for speed"],
        cons: ["Paid API", "Adds latency"],
        bestFor: "Production systems; multilingual; when accuracy > cost",
      },
      {
        name: "ColBERT (late interaction)",
        badge: "open-source",
        pros: ["Near cross-encoder accuracy at near bi-encoder speed", "Open-source"],
        cons: ["Complex indexing (per-token)", "Higher storage"],
        bestFor: "Self-hosted; reranking speed + accuracy balance",
      },
      {
        name: "Cross-Encoders (ms-marco)",
        pros: ["Highest relevance accuracy", "Well-understood"],
        cons: ["Slow O(n) per pair", "Not scalable for large sets"],
        bestFor: "Small candidate sets (<100 docs); accuracy-critical",
      },
      {
        name: "RankGPT / LLM Reranking",
        pros: ["Can reason about relevance", "Handles nuanced queries"],
        cons: ["Expensive", "Slow", "Overkill for simple cases"],
        bestFor: "Complex queries requiring reasoning about relevance",
      },
    ],
    architectureNotes: [
      "Reranking adds 10-25% precision and reduces hallucinations — always use it",
      "Pipeline: retrieve top-50 → rerank → take top-5 → feed to LLM",
      "HyDE works best for underspecified queries in niche domains (medical, legal, financial)",
      "Multi-query expansion: generate 3-5 query variants → retrieve for each → merge with Reciprocal Rank Fusion",
      "Self-correcting loop: if retrieval evaluator scores < threshold, reformulate query and retry (CRAG pattern)",
      "The 2026 winning pattern: closed-loop retrieval — retrieve, evaluate, retry until evidence is sufficient",
    ],
    diagramAscii: `User Query                          Final Context
    │                                      ▲
    ▼                                      │
┌──────────┐                        ┌──────────┐
│ Query    │   HyDE / Multi-Query   │ Top-K    │
│ Expansion│──────────────────────▶ │ Reranked │
└────┬─────┘                        └────┬─────┘
     │                                   │
     ▼                              ┌────┴─────┐
┌──────────┐    Top-50 results      │ Reranker │
│ Retrieval│───────────────────────▶│ (Cohere/ │
│ (Vector+ │                        │  ColBERT)│
│  Sparse+ │                        └────┬─────┘
│  Graph)  │                             │
└──────────┘                        ┌────▼─────┐
                                    │ Evaluate │──▶ Confidence
                                    │ Relevance│    < threshold?
                                    └────┬─────┘    → Retry with
                                         │          reformulated
                                    Pass ▼          query (CRAG)
                                    ┌──────────┐
                                    │ Context  │
                                    │ Window   │
                                    └──────────┘`,
  },
  {
    id: "agentic-rag",
    number: 8,
    title: "Agentic RAG Pipeline",
    subtitle: "Complex queries → Multi-step reasoning",
    description:
      "For hard queries (Tier 3-4), single-shot retrieval is fundamentally insufficient. Build an agent that decomposes complex queries into sub-tasks, plans retrieval steps, executes them iteratively, and synthesizes evidence from multiple sources with self-reflection.",
    icon: "bot",
    color: "#ef4444",
    deliverables: [
      "Query decomposition: break complex query into sub-questions",
      "Plan-and-execute: agent plans steps, executes sequentially or in parallel",
      "Tool use: agent selects retrieval strategy per sub-question",
      "Iterative refinement: agent evaluates intermediate results and adjusts",
      "Evidence synthesis: combine findings from multiple retrieval steps into coherent answer",
      "Self-reflection: agent detects when it doesn't have enough evidence",
    ],
    options: [
      {
        name: "LangGraph",
        badge: "recommended",
        pros: ["Best persistence/checkpointing", "Graph visualization", "Time-travel debugging", "LangSmith observability", "Streaming"],
        cons: ["Steep learning curve", "Heavy", "LangChain dependency"],
        bestFor: "Complex workflows with branching logic; enterprise with observability needs",
      },
      {
        name: "CrewAI",
        badge: "recommended",
        pros: ["Largest community", "MCP + A2A support", "Role-based agents", "Fastest multi-agent prototyping"],
        cons: ["Less low-level control", "Opinionated"],
        bestFor: "Multi-agent collaboration; rapid prototyping",
      },
      {
        name: "Pydantic AI",
        pros: ["Full type safety", "Dependency injection", "Auto self-correction on invalid output", "pytest patterns"],
        cons: ["Overhead of strict validation", "Less flexible multi-agent"],
        bestFor: "Enterprise apps where correctness is paramount",
      },
      {
        name: "Agno",
        pros: ["10,000x faster agent instantiation than LangGraph", "3.75KiB memory", "Native multimodal"],
        cons: ["Smaller community", "Fewer integrations"],
        bestFor: "High-scale systems; performance-critical",
      },
      {
        name: "Claude Agent SDK",
        pros: ["In-process MCP server", "Lifecycle hooks", "Best safety guarantees"],
        cons: ["Anthropic-only", "Newer ecosystem"],
        bestFor: "MCP-native development; safety-critical applications",
      },
      {
        name: "Custom (No Framework)",
        badge: "open-source",
        pros: ["Full control", "No dependency overhead", "Exactly what you need"],
        cons: ["More code to write", "No built-in tooling"],
        bestFor: "When you understand exactly what you need and frameworks add overhead",
      },
    ],
    architectureNotes: [
      "Start with Plan-and-Execute pattern: LLM plans all steps, then executes them",
      "For Tier 4 queries, use ReAct pattern: interleave reasoning and action for adaptive retrieval",
      "The agent should have tools: vector_search, graph_query, sql_query, web_search (fallback)",
      "Implement a self-reflection step: after gathering evidence, ask 'Do I have enough to answer confidently?'",
      "Log every agent decision for observability — this is where LangSmith/LangFuse becomes essential",
      "Set a maximum step limit (e.g., 10 steps) to prevent infinite loops on impossible queries",
    ],
    diagramAscii: `Complex Query: "Compare safety profiles of all DOACs for a
                  72-year-old with CKD 3b and GI bleeding history"
    │
    ▼
┌──────────────┐
│   Planner    │  Decomposes into sub-tasks:
│              │  1. Identify all DOACs
│              │  2. For each: get label safety data
│              │  3. For each: get FAERS events for CKD + GI
│              │  4. For each: get clinical trial outcomes
│              │  5. Compare and synthesize
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌──────────┐
│   Executor   │────▶│ Tool 1:  │──▶ Knowledge Graph
│              │     │ Graph    │    (find all DOACs)
│  For each    │     └──────────┘
│  sub-task:   │     ┌──────────┐
│  select tool │────▶│ Tool 2:  │──▶ Vector Search
│  execute     │     │ Search   │    (FDA label sections)
│  evaluate    │     └──────────┘
│              │     ┌──────────┐
│              │────▶│ Tool 3:  │──▶ SQL / Structured
│              │     │ Query    │    (FAERS aggregation)
└──────┬───────┘     └──────────┘
       │
       ▼
┌──────────────┐
│  Reflector   │  "Do I have enough evidence?"
│              │  → If no: identify gaps, re-plan
│              │  → If yes: synthesize final answer
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Synthesizer │  Combine all evidence with citations
│              │  Generate structured answer
│              │  Attach confidence score
└──────────────┘`,
  },
  {
    id: "evaluation",
    number: 9,
    title: "Evaluation Framework",
    subtitle: "System outputs → Quality metrics → Improvement signals",
    description:
      "Build a rigorous evaluation framework that measures retrieval quality, generation quality, and domain-specific correctness. Your ablation study must show the contribution of EACH component. Without evaluation, you're building in the dark.",
    icon: "bar-chart",
    color: "#06b6d4",
    deliverables: [
      "Retrieval metrics: context precision, context recall, MRR, NDCG across all 4 query tiers",
      "Generation metrics: faithfulness, answer relevance, hallucination rate",
      "Domain-specific custom metric (safety recall, numerical accuracy, entity match precision)",
      "Ablation study: minimum 4 configurations showing each component's contribution",
      "Baseline comparison: naive RAG vs your system at each tier",
      "Evaluation dashboard in the UI with charts and per-tier breakdowns",
    ],
    options: [
      {
        name: "DeepEval",
        badge: "recommended",
        pros: ["pytest-compatible TDD for LLMs", "14+ metrics", "CI/CD integration", "Familiar testing patterns"],
        cons: ["Requires coding", "Less visual than platforms"],
        bestFor: "Developer-first teams wanting CI/CD-integrated evaluation",
      },
      {
        name: "RAGAS",
        pros: ["Most popular open-source", "Reference-free LLM-based metrics", "Synthetic test generation", "LangChain integration"],
        cons: ["NaN scores when judge returns invalid JSON", "Can be unreliable"],
        bestFor: "Quick evaluation setup; open-source projects",
      },
      {
        name: "Patronus AI",
        badge: "enterprise",
        pros: ["SOTA hallucination detection", "FinanceBench dataset", "91% human agreement"],
        cons: ["Enterprise pricing"],
        bestFor: "Regulated industries; financial/healthcare RAG",
      },
      {
        name: "TruLens",
        pros: ["RAG Triad framework", "Feedback functions", "LangChain integration"],
        cons: ["Less actively maintained", "Fewer metrics than DeepEval"],
        bestFor: "Structured RAG evaluation with triad framework",
      },
    ],
    architectureNotes: [
      "Run your naive baseline FIRST and measure it — this is your denominator for improvement",
      "Use LLM-as-judge (GPT-4o) for automated evaluation — achieves >80% agreement with humans",
      "Pairwise comparison is more reliable than absolute scoring for LLM judges",
      "Always include human evaluation on a 10-20% sample for calibration",
      "Your ablation study should test: (1) naive RAG, (2) + router, (3) + KG, (4) + agentic, (5) + reranking",
      "Domain-specific metric ideas: Clinical Safety Score (penalize dangerous errors), Due Diligence Confidence, Cascading Risk Accuracy",
      "Integrate evaluation into CI/CD — run eval suite before deploying retrieval changes",
    ],
    diagramAscii: `Eval Queries (30)              Evaluation Pipeline
┌─────────────────┐           ┌──────────────────────┐
│ Tier 1 (7)  ────┤           │                      │
│ Tier 2 (8)  ────┤──────────▶│ Run through system   │
│ Tier 3 (8)  ────┤           │         │             │
│ Tier 4 (7)  ────┤           │         ▼             │
└─────────────────┘           │  ┌─────────────┐     │
                              │  │ Retrieval   │     │
Ground Truth Answers          │  │ Metrics     │     │
┌─────────────────┐           │  │ (precision, │     │
│ Expected answer │           │  │  recall,    │     │
│ Expected sources│──────────▶│  │  MRR, NDCG) │     │
│ Expected entities│          │  └─────────────┘     │
└─────────────────┘           │  ┌─────────────┐     │
                              │  │ Generation  │     │
                              │  │ Metrics     │     │
                              │  │ (faithful,  │     │
                              │  │  relevance, │     │
                              │  │  hallucin.) │     │
                              │  └─────────────┘     │
                              │  ┌─────────────┐     │
                              │  │ Custom      │     │
                              │  │ Domain      │     │
                              │  │ Metric      │     │
                              │  └─────────────┘     │
                              └──────────┬───────────┘
                                         │
                              ┌──────────▼───────────┐
                              │ Ablation Dashboard   │
                              │ Config A vs B vs C   │
                              │ Per-tier breakdown    │
                              └──────────────────────┘`,
  },
  {
    id: "enterprise-platform",
    number: 10,
    title: "Enterprise Platform Features",
    subtitle: "RAG pipeline → Production-grade application",
    description:
      "Wrap your RAG pipeline in enterprise-grade infrastructure: authentication, multi-tenancy, document lifecycle management, observability, notifications, and audit trails. This is what separates a demo from a deployable product.",
    icon: "shield",
    color: "#64748b",
    deliverables: [
      "Authentication with JWT/OAuth and role-based access (admin, user)",
      "Multi-tenant data isolation (separate vector collections, graph partitions, metadata)",
      "Document lifecycle UI: upload → validate → parse → chunk → index → version → archive → delete",
      "LLM observability integration (LangSmith, LangFuse, or Phoenix)",
      "Slack/webhook notifications for pipeline events and alerts",
      "Audit trail: every query logged with full provenance",
      "Structured JSON logging with correlation IDs across the full request lifecycle",
      "Cost tracking per query and per tenant",
    ],
    options: [
      {
        name: "LangSmith",
        pros: ["Native LangGraph integration", "Visual traces", "Continuous evaluation"],
        cons: ["LangChain lock-in", "Paid"],
        bestFor: "LangGraph teams; full lifecycle observability",
      },
      {
        name: "Langfuse",
        badge: "recommended",
        pros: ["Open-source", "Self-hostable", "Session replay", "Prompt management", "Usage billing"],
        cons: ["Less polished UI", "Smaller team"],
        bestFor: "Budget-conscious; self-hosted; framework-agnostic",
      },
      {
        name: "Arize Phoenix",
        badge: "open-source",
        pros: ["OpenTelemetry-native", "Embedding drift detection", "RAG pipeline visualization"],
        cons: ["More complex setup"],
        bestFor: "OTel-standard traces; RAG-specific debugging",
      },
      {
        name: "Helicone",
        pros: ["One-line proxy integration", "Fastest setup", "Auto cost tracking"],
        cons: ["Less deep evaluation", "Proxy architecture"],
        bestFor: "Quick cost monitoring; minimal setup",
      },
    ],
    architectureNotes: [
      "Auth: NextAuth.js or Supabase Auth for quick setup, Clerk for polished UX, or roll your own with JWT",
      "Multi-tenant: scope ALL database queries by tenant_id — vector DB collections, graph partitions, metadata tables",
      "Document lifecycle must be visible in UI with status indicators and retry buttons for failed stages",
      "Notification channels: Slack incoming webhook is the simplest — send JSON to a webhook URL",
      "Audit: log every query with query_id, tenant_id, user_id, timestamp, route, sources, answer, confidence, tokens, latency",
      "Cost tracking: multiply token counts by model pricing — aggregate per tenant per day/month",
    ],
    diagramAscii: `┌─────────────────────────────────────────────────────┐
│                   ENTERPRISE LAYER                   │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐ │
│  │   Auth   │  │  Multi-  │  │    Document       │ │
│  │  (JWT/   │  │  Tenant  │  │    Lifecycle      │ │
│  │  OAuth)  │  │  Isolate │  │    Management     │ │
│  └──────────┘  └──────────┘  └───────────────────┘ │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │              RAG Pipeline                     │   │
│  │  Router → Retrieve → Rerank → Agent → Generate│   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐ │
│  │ Observe  │  │  Notify  │  │    Audit Trail    │ │
│  │ (Lang-   │  │  (Slack/ │  │    (every query   │ │
│  │  Fuse)   │  │  Webhook)│  │     logged)       │ │
│  └──────────┘  └──────────┘  └───────────────────┘ │
└─────────────────────────────────────────────────────┘`,
  },
  {
    id: "frontend",
    number: 11,
    title: "Frontend & User Experience",
    subtitle: "React application → Polished enterprise UI",
    description:
      "Build a React frontend with streaming responses, source citations, knowledge graph visualization, document management, evaluation dashboard, and admin panel. The UI should make the RAG architecture visible and debuggable.",
    icon: "layout",
    color: "#f97316",
    deliverables: [
      "Query interface with streaming responses and source citations",
      "Knowledge graph visualization (interactive, explorable)",
      "Document management panel with lifecycle status indicators",
      "Evaluation dashboard with per-tier metrics and ablation charts",
      "Admin panel: tenant management, usage analytics, alert configuration",
      "Retrieval path visualization: show which route was taken and why",
    ],
    options: [
      {
        name: "React + Tailwind + shadcn/ui",
        badge: "recommended",
        pros: ["20+ production AI components", "TypeScript", "Streaming markdown", "Citation components"],
        cons: ["Opinionated design", "Requires setup"],
        bestFor: "Modern, polished AI interfaces with minimal effort",
      },
      {
        name: "Next.js + Vercel AI SDK 5",
        badge: "recommended",
        pros: ["First fully-typed streaming chat", "SSR", "Edge functions", "useChat hook"],
        cons: ["Vercel ecosystem preference"],
        bestFor: "Full-stack React with built-in streaming",
      },
      {
        name: "React + Material UI",
        pros: ["Large component library", "Well-documented", "Enterprise look"],
        cons: ["Heavy", "Harder to customize"],
        bestFor: "Teams familiar with Material Design",
      },
    ],
    architectureNotes: [
      "Streaming is non-negotiable — use SSE (Server-Sent Events) for token-by-token response display",
      "Citations: inline numbered references [1][2] linked to expandable source cards with document, page, relevance score",
      "Knowledge graph: react-sigma.js for production (WebGL, handles 10K+ nodes), react-force-graph for quick prototyping",
      "Document lifecycle: show pipeline progress bar with stage indicators (parsing, chunking, indexing, ready)",
      "Evaluation dashboard: bar charts comparing baseline vs advanced per tier, ablation study comparison table",
      "Make the architecture visible: show which router path was taken, what the agent's plan was, which sources were retrieved",
    ],
    diagramAscii: `┌─────────────────────────────────────────┐
│              React Frontend              │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │         Query Interface            │ │
│  │  [User types query]                │ │
│  │  [Streaming response with ███░░░]  │ │
│  │  [Source citations: [1] [2] [3]]   │ │
│  │  [Retrieval path visualization]    │ │
│  └────────────────────────────────────┘ │
│                                          │
│  ┌───────────┐ ┌────────┐ ┌──────────┐ │
│  │ Document  │ │ Graph  │ │  Eval    │ │
│  │ Manager   │ │ Viewer │ │Dashboard │ │
│  │           │ │        │ │          │ │
│  │ Upload    │ │ Nodes  │ │ Per-tier │ │
│  │ Status    │ │ Edges  │ │ metrics  │ │
│  │ Version   │ │ Search │ │ Ablation │ │
│  │ Archive   │ │ Filter │ │ Charts   │ │
│  └───────────┘ └────────┘ └──────────┘ │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │         Admin Dashboard            │ │
│  │  Tenants | Usage | Alerts | Costs  │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘`,
  },
  {
    id: "deployment",
    number: 12,
    title: "Deployment & DevOps",
    subtitle: "Local application → Live production URL",
    description:
      "Deploy your complete system to production with a live URL, CI/CD pipeline, Docker support, and documentation. The deployed system must handle real queries end-to-end with acceptable latency.",
    icon: "rocket",
    color: "#8b5cf6",
    deliverables: [
      "Live deployed application accessible via public URL",
      "Docker / Docker Compose for local reproducibility",
      "CI/CD pipeline (GitHub Actions) with lint, test, eval gate, deploy",
      "Environment configuration (.env.example with all required variables)",
      "README with setup instructions, architecture diagram, API documentation",
      "Demo: 15-minute structured walkthrough of the complete system",
    ],
    options: [
      {
        name: "Vercel (frontend) + Railway (backend)",
        badge: "recommended",
        pros: ["Standard 2026 pattern", "Easy setup", "Free tiers available", "Good DX"],
        cons: ["Two platforms to manage", "Railway costs at scale"],
        bestFor: "Most capstone projects — good balance of ease and capability",
      },
      {
        name: "Docker + Fly.io",
        pros: ["Global edge deployment", "GPU support", "Postgres built-in", "Single platform"],
        cons: ["More DevOps knowledge needed"],
        bestFor: "Teams wanting single platform with global distribution",
      },
      {
        name: "AWS (ECS + RDS + S3)",
        badge: "enterprise",
        pros: ["Full control", "Enterprise compliance", "Infinite scale"],
        cons: ["Complex", "Expensive ops overhead", "Steep learning curve"],
        bestFor: "Students targeting enterprise cloud roles",
      },
      {
        name: "Docker Compose (self-hosted / VPS)",
        badge: "budget",
        pros: ["Full control", "Cheapest option", "Single docker-compose.yml"],
        cons: ["No auto-scaling", "Must manage infra", "No CI/CD built-in"],
        bestFor: "Budget-constrained; learning infrastructure",
      },
    ],
    architectureNotes: [
      "CI/CD should include an eval gate: run a quick eval suite before deploying retrieval changes",
      "Docker Compose for local dev: app + vector DB + graph DB + cache all in one docker-compose.yml",
      "Use .env files for all configuration — never hardcode API keys, DB URLs, or model names",
      "Embedding versioning: track which embedding model was used — re-embed on model change",
      "Include a health check endpoint that verifies all services are reachable (LLM, vector DB, graph DB)",
      "Demo structure: architecture overview (2min) → easy query (2min) → hard query showing naive fails → your system succeeds (5min) → eval results (3min) → enterprise features (3min)",
    ],
    diagramAscii: `┌──────────────────────────────────────────────────┐
│                  DEPLOYMENT                       │
│                                                   │
│   GitHub ──▶ CI/CD ──▶ Deploy                    │
│              │                                    │
│              ├── Lint + Type Check                │
│              ├── Unit Tests                       │
│              ├── Eval Gate (quick eval suite)     │
│              └── Deploy to Production             │
│                                                   │
│   ┌───────────┐    ┌──────────────────────────┐  │
│   │  Vercel   │    │      Railway / Fly.io    │  │
│   │ (Frontend)│◀──▶│      (Backend API)       │  │
│   │  React    │    │                          │  │
│   │  SSR/SSG  │    │  ┌────────┐ ┌────────┐  │  │
│   └───────────┘    │  │VectorDB│ │GraphDB │  │  │
│                    │  │(Qdrant │ │(Neo4j  │  │  │
│                    │  │ Cloud) │ │ Aura)  │  │  │
│                    │  └────────┘ └────────┘  │  │
│                    │                          │  │
│                    │  ┌────────┐ ┌────────┐  │  │
│                    │  │LLM API │ │Observe │  │  │
│                    │  │(OpenAI/│ │(Lang-  │  │  │
│                    │  │Claude) │ │ Fuse)  │  │  │
│                    │  └────────┘ └────────┘  │  │
│                    └──────────────────────────┘  │
└──────────────────────────────────────────────────┘`,
  },
];
