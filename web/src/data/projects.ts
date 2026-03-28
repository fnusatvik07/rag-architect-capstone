export interface DataSource {
  name: string;
  url: string;
  format: string;
  description: string;
  size: string;
}

export interface EvalQuery {
  tier: 1 | 2 | 3 | 4;
  query: string;
}

export interface AtAGlance {
  scenario: string;
  whatYouBuild: string;
  dataYouHave: string;
  howItWorks: string;
  whyItMatters: string;
  exampleQuery: string;
  exampleAnswer: string;
  edgeCases: string[];
  complexity: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  industry: string;
  color: string;
  colorBg: string;
  colorBorder: string;
  icon: string;
  atAGlance: AtAGlance;
  problemStatement: string;
  whyItExists: string[];
  semanticSearchFailures: { mode: string; example: string; reason: string }[];
  dataSources: DataSource[];
  findYourselfHints: string[];
  multimodal: { modality: string; source: string; challenge: string }[];
  concepts: { name: string; description: string }[];
  evalQueries: EvalQuery[];
  enterpriseNotes: string;
  deliverables: string[];
}

export const projects: Project[] = [
  {
    id: "pharmasynth",
    name: "PharmaSynth",
    tagline: "Drug Interaction & Safety Intelligence Engine",
    industry: "Healthcare / Pharmaceutical",
    color: "var(--color-pharma)",
    colorBg: "var(--color-pharma-bg)",
    colorBorder: "var(--color-pharma-border)",
    icon: "pill",
    atAGlance: {
      scenario: "A doctor is prescribing medication to a 72-year-old patient already on 5 drugs. They need to know: 'Is this new drug safe with the existing medications for this specific patient?'",
      whatYouBuild: "An intelligent system that can answer complex drug safety questions by searching across FDA drug labels, adverse event reports, clinical trials, and pharmacology databases — then reasoning across all of them to give a cited, accurate answer.",
      dataYouHave: "150K+ FDA drug labels, 20M+ adverse event reports (FAERS), 480K+ clinical trials, 15K+ drug interaction records from DrugBank, plus sources you find yourself.",
      howItWorks: "User asks a question → your system classifies it (dosing? interaction? side effect?) → routes to the right retrieval strategy (vector search for concepts, graph traversal for drug-pathway-interaction chains, SQL for adverse event counts) → an agent combines evidence from multiple sources → generates an answer with exact citations.",
      whyItMatters: "Wrong drug interaction answers kill patients. Pharmacovigilance is a $50B+ industry. Every hospital and pharma company needs this.",
      exampleQuery: "A patient on warfarin is starting amiodarone. What dose adjustment is needed, and what does real-world adverse event data show for patients over 70?",
      exampleAnswer: "The system would: (1) find the warfarin-amiodarone interaction via the knowledge graph (shared CYP2C9 pathway), (2) retrieve the FDA label's dose adjustment recommendation, (3) query FAERS for bleeding events in this combination for age >70, (4) synthesize with citations to all three sources.",
      edgeCases: [
        "Same drug sold under 12 different brand names — your system must resolve all aliases to one entity",
        "FDA label updated in 2024 reverses the 2019 guidance — your system must return ONLY the current version, not the old one",
        "User asks about a 3-drug interaction (A+B+C) — no single document covers this; requires pairwise graph traversal + reasoning",
        "FAERS has duplicate adverse event reports and inconsistent drug name coding — your pipeline must deduplicate and normalize",
        "Dosage-dependent interaction: 5mg is safe, 10mg is dangerous — embeddings treat both as 'warfarin dose', your system must distinguish",
        "A query about a drug that was withdrawn from the market — your system must detect this and warn, not just answer normally",
      ],
      complexity: [
        "Build a drug entity resolution pipeline that maps brand names, generics, chemical names, and NDC codes to a canonical drug ID",
        "Design a knowledge graph schema: Drug → ActiveIngredient → CYP450Enzyme → MetabolicPathway → Interaction → AdverseEvent → Population",
        "Implement temporal filtering: always prefer the most recent FDA label version; flag if guidance changed recently",
        "Build a structured query pipeline for FAERS: translate 'bleeding events in patients over 70' into SQL aggregation, not vector search",
        "Handle multi-hop reasoning: Drug A inhibits CYP2C9 → Drug B is a CYP2C9 substrate → therefore A increases B's blood levels → risk of toxicity",
        "Your evaluation must include a 'safety recall' metric: missing a real interaction is far worse than a false positive",
      ],
    },
    problemStatement:
      "A major hospital network processes 50,000+ medication orders daily. Clinicians need real-time answers to complex drug interaction questions that span multiple FDA-approved labels, adverse event databases, and clinical literature. Current systems rely on pre-computed interaction tables that miss novel combinations, dosage-dependent effects, and population-specific risks. Build an Agentic RAG system that can answer multi-hop drug safety questions by reasoning across heterogeneous pharmaceutical data sources. A wrong answer can kill a patient.",
    whyItExists: [
      "150,000+ FDA drug labels exist, each updated independently",
      "Drug names are ambiguous: brand vs generic vs chemical name",
      "Interactions are dosage-dependent — not capturable by embeddings",
      "Labels get revised: 2024 may reverse 2019 guidance",
      "Wrong answers kill patients — precision is life-or-death",
    ],
    semanticSearchFailures: [
      {
        mode: "Drug name ambiguity",
        example: '"Glucophage XR" vs "metformin extended-release"',
        reason: "Different surface forms, identical drug — cosine similarity unreliable",
      },
      {
        mode: "Dosage-dependent interactions",
        example: '"Is 10mg warfarin + 200mg fluconazole dangerous?"',
        reason: "Requires numerical reasoning, not text similarity",
      },
      {
        mode: "Section hierarchy",
        example: "Boxed Warning vs Warnings vs Precautions",
        reason: "Different legal weight — naive chunking loses distinction",
      },
      {
        mode: "Temporal versioning",
        example: "2019 label says X, 2024 label says NOT X",
        reason: "Both embed similarly, but only the latest is correct",
      },
      {
        mode: "Cross-source reasoning",
        example: 'Label says "rare", but FAERS shows 5,000 reports',
        reason: "Contradiction detection requires multi-source aggregation",
      },
    ],
    dataSources: [
      {
        name: "FDALabel — Full-Text Drug Product Labeling",
        url: "https://fda.gov/science-research/bioinformatics-tools/fdalabel-full-text-search-drug-product-labeling",
        format: "Text + Tables + Structured sections",
        description: "150K+ labeling documents with hierarchical sections: Boxed Warning, Contraindications, Warnings, Dosing",
        size: "150,000+ labels",
      },
      {
        name: "FAERS — FDA Adverse Event Reporting System",
        url: "https://fis.fda.gov/extensions/FPD-QDE-FAERS/FPD-QDE-FAERS.html",
        format: "Structured tabular (CSV/XML)",
        description: "Quarterly data with drug names, adverse events (MedDRA coded), patient demographics, outcomes",
        size: "20M+ adverse event reports",
      },
      {
        name: "DailyMed — NIH Structured Product Labels",
        url: "https://dailymed.nlm.nih.gov/dailymed/",
        format: "SPL XML with text + tables + images",
        description: "Structured SPL format with chemical structure images, dosing tables, pharmacokinetic charts",
        size: "140,000+ labels",
      },
      {
        name: "ClinicalTrials.gov",
        url: "https://clinicaltrials.gov/data-api/guide",
        format: "Semi-structured (JSON API + narrative)",
        description: "Trial design, endpoints, criteria, results, and narrative descriptions",
        size: "480,000+ registered trials",
      },
      {
        name: "DrugBank Open Data",
        url: "https://go.drugbank.com/releases/latest#open-data",
        format: "Structured (CSV/XML)",
        description: "Drug-drug interactions with mechanisms, CYP450 metabolic pathways, target proteins",
        size: "15,000+ drug entries",
      },
    ],
    findYourselfHints: [
      "PubMed Open Access Subset",
      "RxNorm (NLM) — normalized drug naming",
      "MedDRA — adverse event terminology",
      "PharmGKB — pharmacogenomics",
      "WHO ATC Classification",
      "Orange Book — therapeutic equivalence",
      "PubChem — chemical structure data",
    ],
    multimodal: [
      { modality: "Tables", source: "FDA label dosing tables, FAERS frequency tables", challenge: "Table extraction, numerical reasoning" },
      { modality: "Chemical Structures", source: "DailyMed SPL labels", challenge: "Understanding molecular structure images" },
      { modality: "Charts/Graphs", source: "Pharmacokinetic curves, adverse event plots", challenge: "Extracting data from visual charts" },
      { modality: "Structured Data", source: "FAERS CSV, DrugBank XML, ClinicalTrials.gov", challenge: "SQL/structured query alongside vector search" },
    ],
    concepts: [
      { name: "Knowledge Graph", description: "Drug → Active Ingredient → CYP450 Enzyme → Metabolic Pathway → Interaction → Adverse Event → Patient Population" },
      { name: "RAG Router", description: "Adverse events → FAERS | Mechanisms → DrugBank + PubMed | Dosing → FDALabel + DailyMed | Clinical evidence → ClinicalTrials.gov" },
      { name: "Book RAG", description: "FDA labels are hierarchically structured. Index at section level, preserve hierarchy, cite exact section in answers" },
      { name: "Agentic RAG", description: "Multi-step: identify drugs → lookup pathways → find shared pathways → check FAERS → retrieve label guidance → synthesize" },
      { name: "Evaluation", description: "Safety recall (false negatives are catastrophic), faithfulness, numerical accuracy, version accuracy, custom Clinical Safety Score" },
    ],
    evalQueries: [
      { tier: 1, query: "What are the contraindications for metformin?" },
      { tier: 1, query: "List the common side effects of lisinopril." },
      { tier: 1, query: "What is the recommended starting dose of atorvastatin?" },
      { tier: 2, query: "Has the FDA updated the boxed warning for fluoroquinolones since 2020? What changed?" },
      { tier: 2, query: "What is the recommended dose adjustment for rivaroxaban in patients with CrCl 15-30 mL/min?" },
      { tier: 2, query: "Which CYP enzymes are involved in the metabolism of clopidogrel, and what inhibitors affect its activation?" },
      { tier: 3, query: "Which SSRIs have the fewest reported QT-prolongation events in patients concurrently taking methadone, based on FAERS data AND current labeling?" },
      { tier: 3, query: "For a patient on warfarin + amiodarone, what INR monitoring does the label recommend, and what does FAERS show about bleeding events for patients over 70?" },
      { tier: 3, query: "Cross-reference FAERS reports of rhabdomyolysis with statin + fibrate combinations against the specific warnings in each statin's label." },
      { tier: 4, query: "Compare the black box warning evolution for ALL SGLT2 inhibitors from initial approval to current labels. Which risks were added post-market, and do FAERS frequencies correlate with label change timing?" },
      { tier: 4, query: "A 72-year-old with AFib, CKD 3b, and GI bleeding history needs anticoagulation. Compare ALL DOACs using label data, FAERS evidence, and trial outcomes for this population." },
      { tier: 4, query: "Build a complete interaction risk profile for a patient on: metformin, lisinopril, atorvastatin, aspirin, and newly prescribed amiodarone. For each pairwise interaction, cite mechanism, label warning, and FAERS frequency." },
    ],
    enterpriseNotes: "Healthcare domain — demonstrate awareness of data handling best practices. Safety-critical: false negatives on drug interactions are catastrophic.",
    deliverables: [
      "Deployed web application (live URL)",
      "Authentication with role-based access",
      "Multi-tenant architecture with data isolation",
      "Document lifecycle management",
      "React frontend with query interface + admin dashboard",
      "Knowledge graph with visualization",
      "RAG router with minimum 3 retrieval strategies",
      "Agentic pipeline for multi-hop queries",
      "Multimodal handling (tables + at least 1 other modality)",
      "Evaluation framework with RAGAS + custom safety metric",
      "Ablation study",
      "LLM observability (LangSmith/LangFuse)",
      "Slack/webhook notifications",
      "Structured logging with correlation IDs",
      "GitHub repository with documentation",
    ],
  },
  {
    id: "ma-oracle",
    name: "M&A Oracle",
    tagline: "Corporate Due Diligence Intelligence",
    industry: "Finance / Investment Banking",
    color: "var(--color-finance)",
    colorBg: "var(--color-finance-bg)",
    colorBorder: "var(--color-finance-border)",
    icon: "building",
    atAGlance: {
      scenario: "A private equity firm is considering acquiring a tech company for $2B. Analysts need to check: Is the CEO's public optimism consistent with what the financial filings actually say? Are there hidden liabilities in the footnotes?",
      whatYouBuild: "An intelligent system that performs automated due diligence by reasoning across SEC filings (10-K, 10-Q, 8-K), earnings call transcripts, patent portfolios, and financial data — specifically detecting contradictions between what management says publicly and what the filings reveal.",
      dataYouHave: "Millions of SEC filings with financial tables, structured XBRL financial data, earnings call transcripts (Q&A format), 13M+ patents from USPTO, plus sources you find yourself (court records, proxy statements, etc.).",
      howItWorks: "User asks a due diligence question → system classifies it (financial metric? risk analysis? IP assessment? management credibility?) → routes to right strategy (SQL for financial computations, vector search for risk factor text, graph for corporate entity relationships) → agent cross-references multiple filing types → detects contradictions and flags risks with citations.",
      whyItMatters: "Due diligence failures cost acquirers billions. M&A advisory fees run $2-50M per deal. AlphaSense and Kensho sell this intelligence for $50K-500K per seat.",
      exampleQuery: "Identify all instances where Meta's CEO's earnings call statements about metaverse investment contradicted the CapEx guidance in their 10-K filings from 2022-2024.",
      exampleAnswer: "The system would: (1) retrieve all Meta earnings transcripts mentioning 'metaverse' or 'Reality Labs', (2) extract CEO statements about investment plans, (3) retrieve CapEx figures from 10-K Item 7 (XBRL data), (4) compare the narrative claims against the actual numbers, (5) flag specific instances where call language said 'increasing investment' but filings showed CapEx declining.",
      edgeCases: [
        "Company has 47 subsidiaries under different names — your knowledge graph must connect them all to the parent entity",
        "10-K filing is 280 pages of HTML with tables embedded inline — naive chunking destroys table structure completely",
        "CEO says 'strong customer pipeline' on earnings call, but Item 1A adds 'significant customer concentration risk' — your system must detect this contradiction",
        "XBRL tags vary between filers: same metric tagged differently by different companies — must normalize before comparison",
        "Revenue recognition policy changes are buried in footnotes in 8pt font — your hierarchical indexing must find them",
        "User asks 'Did revenue grow?' but doesn't specify: GAAP vs non-GAAP, constant currency vs reported, YoY vs QoQ — your system must clarify or handle all variants",
      ],
      complexity: [
        "Build an HTML parser for SEC filings that preserves table structure, footnote references, and section hierarchy (Item 1, 1A, 7, 8)",
        "Design a contradiction detection pipeline: extract claims from transcripts, extract facts from filings, compare with an LLM judge",
        "Implement NL-to-SQL for XBRL data: 'What was the gross margin trend?' must translate to SELECT revenue, cost_of_goods, compute margin, across quarters",
        "Build a corporate entity knowledge graph: Company → Subsidiary → Board Member → Patent → Filing → Risk Factor → Litigation",
        "Track risk factor evolution: diff the language of Item 1A across quarterly filings and flag additions, removals, and material changes",
        "Your evaluation must include 'numerical accuracy': if the 10-K says $94.9B revenue, your system must say $94.9B, not $95B or 'approximately $95 billion'",
      ],
    },
    problemStatement:
      "A private equity firm evaluates 200+ acquisition targets per year. Analysts must synthesize SEC filings, earnings call transcripts, patent portfolios, and litigation records — looking for hidden risks, overstated assets, and strategic misalignments. The most valuable insights live in the contradictions: what management says on calls vs. what footnotes reveal, how risk factor language shifts quarter-over-quarter. Build an Agentic RAG system for automated due diligence analysis. A missed liability can cost the acquirer billions.",
    whyItExists: [
      "A single 10-K filing is 100-300 pages with legally mandated sections",
      "Management incentives cause deliberate obfuscation",
      "Real risks hide in footnotes, not headlines",
      "Contradictions between sources are the actual signal",
      "A missed liability during due diligence costs billions",
    ],
    semanticSearchFailures: [
      {
        mode: "Deliberate vagueness",
        example: '"Goodwill impairment", "material weakness in internal controls"',
        reason: "Precise legal meanings that generic embeddings blur",
      },
      {
        mode: "Numerical reasoning",
        example: '"Did revenue growth decelerate Q3 2024 vs Q3 2023?"',
        reason: "Requires extracting numbers from tables and computing ratios",
      },
      {
        mode: "Cross-document contradictions",
        example: 'CEO says "strong pipeline", 10-K says "significant concentration risk"',
        reason: "Contradiction detection needs structured comparison, not similarity",
      },
      {
        mode: "Version sensitivity",
        example: "Same risk described differently across 10 filings",
        reason: "Naive retrieval returns wrong version of the same disclosure",
      },
      {
        mode: "Entity disambiguation",
        example: "Company X has 47 subsidiaries and 200+ patents under different names",
        reason: "Graph relationships needed to connect entities",
      },
    ],
    dataSources: [
      {
        name: "SEC EDGAR — 10-K and 10-Q Filings",
        url: "https://efts.sec.gov/LATEST/search-index?q=%2210-K%22&forms=10-K",
        format: "HTML + Tables + XBRL inline",
        description: "Complete annual/quarterly reports: Risk Factors (1A), MD&A (7), Financial Statements (8) with footnotes",
        size: "Millions of filings",
      },
      {
        name: "SEC EDGAR — 8-K Material Events",
        url: "https://efts.sec.gov/LATEST/search-index?q=%228-K%22&forms=8-K",
        format: "HTML + attachments",
        description: "Material event disclosures: earnings releases, executive changes, acquisitions, guidance updates",
        size: "100,000+ per year",
      },
      {
        name: "SEC Financial Statement Data Sets (XBRL)",
        url: "https://www.sec.gov/data-research/sec-markets-data/financial-statement-data-sets",
        format: "Structured TSV (XBRL tagged)",
        description: "Standardized financial metrics: revenue, income, assets, debt, cash flow with XBRL taxonomy",
        size: "All XBRL-tagged financial data",
      },
      {
        name: "Earnings Call Transcripts",
        url: "https://seekingalpha.com/earnings/earnings-call-transcripts",
        format: "Text (conversational Q&A)",
        description: "Management prepared remarks + analyst Q&A. Free transcripts available on Seeking Alpha and Motley Fool. SEC 8-K filings contain earnings press releases (not full transcripts)",
        size: "4 quarters x 5+ years x companies",
      },
      {
        name: "USPTO PatentsView",
        url: "https://patentsview.org/download/data-download-tables",
        format: "Structured TSV + claim text",
        description: "Patent claims, assignees, citation networks, CPC classification codes, filing/grant dates",
        size: "13M+ patents",
      },
    ],
    findYourselfHints: [
      "CourtListener / RECAP — federal court opinions",
      "SEC DEF 14A Proxy Statements — board, compensation",
      "SEC S-1/F-1 — IPO prospectuses",
      "EDGAR Company Facts API",
      "News APIs — sentiment correlation",
      "Industry benchmarks — comparative analysis",
      "ESG ratings/reports",
    ],
    multimodal: [
      { modality: "Financial Tables", source: "10-K balance sheets, income statements", challenge: "Table extraction + numerical computation" },
      { modality: "XBRL Structured Data", source: "SEC Financial Statement Data Sets", challenge: "Structured query for exact financial metrics" },
      { modality: "Charts/Presentations", source: "Earnings presentation slides (8-K attachments)", challenge: "Extracting data from management charts" },
      { modality: "Patent Diagrams", source: "USPTO patent images", challenge: "Understanding technical scope of IP portfolio" },
    ],
    concepts: [
      { name: "Knowledge Graph", description: "Company → Subsidiary → Board Member → Filing → Risk Factor → Patent → Litigation → Competitor" },
      { name: "RAG Router", description: "Financial metrics → XBRL | Risk analysis → 10-K text | Sentiment → Earnings calls | IP → PatentsView | Events → 8-K filings" },
      { name: "Book RAG", description: "10-K filings indexed by Item number (1, 1A, 7, 7A, 8). Preserve footnote relationships. Cite exact section and filing date" },
      { name: "Agentic RAG", description: "Multi-step: identify entities → retrieve financials → analyze risk evolution → cross-reference statements → flag contradictions → synthesize" },
      { name: "Evaluation", description: "Zero-tolerance numerical accuracy, contradiction detection rate, citation accuracy, completeness, custom Due Diligence Confidence Score" },
    ],
    evalQueries: [
      { tier: 1, query: "What was Apple's total revenue in fiscal year 2024?" },
      { tier: 1, query: "List the risk factors disclosed in Tesla's most recent 10-K Item 1A." },
      { tier: 1, query: "Who are the current board members of Microsoft?" },
      { tier: 2, query: "Compare Amazon's revenue recognition policy language across the last 4 annual filings. Has anything material changed?" },
      { tier: 2, query: "What percentage of Nvidia's patents filed in the last 3 years relate to inference optimization vs training?" },
      { tier: 2, query: "How has Tesla's risk factor language about 'production capacity' evolved from 2021 to 2024?" },
      { tier: 3, query: "Identify where Meta's CEO's earnings call statements about metaverse investment contradicted CapEx guidance in 10-K filings (2022-2024)." },
      { tier: 3, query: "Cross-reference Nvidia's patent filing activity in autonomous driving with automotive segment revenue disclosures." },
      { tier: 3, query: "Analyze AI-related risk disclosure language across 10-Ks of Apple, Google, Microsoft, Amazon, Meta. Which is most specific vs boilerplate?" },
      { tier: 4, query: "Build a complete due diligence risk profile for Snowflake: financial trajectory (XBRL), IP strength (patents), management credibility (call vs filing consistency), competitive positioning vs Databricks." },
      { tier: 4, query: "Extract ALL related-party transactions from Company X's 10-K footnotes (3 years), cross-reference with board affiliations in proxy statements, compute as % of revenue, flag anomalies." },
      { tier: 4, query: "Identify ALL S&P 500 companies with 'material weakness in internal controls' (last 3 years). Did preceding earnings calls show hedging language? Was it remediated?" },
    ],
    enterpriseNotes: "Financial domain — demonstrate data integrity practices. Version-locked references, no stale data in answers. Zero tolerance for hallucinated numbers.",
    deliverables: [
      "Deployed web application (live URL)",
      "Authentication with role-based access",
      "Multi-tenant architecture with data isolation",
      "Document lifecycle management",
      "React frontend with query interface + admin dashboard",
      "Knowledge graph with visualization",
      "RAG router with minimum 4 retrieval strategies",
      "Agentic pipeline for multi-hop queries",
      "Multimodal handling (financial tables + XBRL + at least 1 other)",
      "Evaluation framework with RAGAS + custom due diligence metric",
      "Ablation study",
      "LLM observability (LangSmith/LangFuse)",
      "Slack/webhook notifications",
      "Structured logging with correlation IDs",
      "GitHub repository with documentation",
    ],
  },
  {
    id: "supplychainnexus",
    name: "SupplyChainNexus",
    tagline: "Multi-Tier Supplier Risk Intelligence",
    industry: "Manufacturing / Procurement",
    color: "var(--color-supply)",
    colorBg: "var(--color-supply-bg)",
    colorBorder: "var(--color-supply-border)",
    icon: "network",
    atAGlance: {
      scenario: "China just restricted exports of gallium and germanium. Your CEO asks: 'Which of our products are affected, how quickly will we feel the impact, and are any alternative suppliers under US sanctions?' Nobody in the company can answer this in less than 2 weeks.",
      whatYouBuild: "An intelligent system that maps multi-tier supply chains and assesses cascading risk by reasoning across supplier financial filings, sanctions lists, international trade data, weather hazard databases, and regulatory quality signals.",
      dataYouHave: "SEC filings with supply chain disclosures, 15K+ sanctioned entities (OFAC SDN list), billions of international trade records (UN Comtrade), 1.5M+ severe weather events (NOAA), FDA warning letters, plus sources you find yourself.",
      howItWorks: "User asks a supply chain risk question → system classifies it (sanctions check? geographic risk? financial health? cascading impact?) → routes to right strategy (exact entity matching for sanctions, graph traversal for supply chain tiers, SQL for trade flow aggregation, vector search for risk disclosures) → agent traces the full supply chain graph and scores risk at each node.",
      whyItMatters: "Supply chain disruptions cost companies 45% of annual profits over a decade. This is a $3B+ software market growing 15% yearly. Every Fortune 500 CPO needs multi-tier visibility.",
      exampleQuery: "If TSMC production drops 50%, which of our Tier 1 suppliers are affected, and do any alternative suppliers have sanctions complications?",
      exampleAnswer: "The system would: (1) traverse the knowledge graph to find all companies disclosing TSMC dependence in SEC filings, (2) identify downstream product lines affected, (3) check alternative suppliers (Samsung, GlobalFoundries) against OFAC/Entity List, (4) estimate time-to-impact from inventory levels in 10-Q filings, (5) rank affected product lines by revenue exposure.",
      edgeCases: [
        "'Huawei Technologies Co. Ltd.' vs 'Hua-Wei Tech' vs 'Huawei Device Co.' — your entity matcher must catch all variants; a miss is a federal sanctions violation",
        "Company's 10-K says 'a key supplier in Southeast Asia' without naming the supplier — your system must flag this as incomplete intelligence, not silently ignore it",
        "A supplier was financially stable last year but filed a going-concern warning THIS quarter — your system must weight recency, not just relevance",
        "Trade flow data from UN Comtrade has a 1-2 year lag — your system must disclose data freshness, not present stale data as current",
        "A Tier 3 supplier failure cascades to 200+ products — your graph traversal must handle deep multi-hop propagation efficiently",
        "Hurricane hits a region with 15 chemical plants — your system must compute geographic proximity, not just keyword match 'hurricane' and 'chemical'",
      ],
      complexity: [
        "Build a fuzzy entity matching pipeline for sanctions screening: handle transliterations, abbreviations, subsidiary names, with zero false negatives",
        "Design a multi-tier supply chain graph: Company → Tier1 → Tier2 → Component → RawMaterial → SourceCountry → HazardZone → SanctionsStatus",
        "Implement geospatial risk scoring: correlate supplier lat/lng with NOAA historical hazard data within configurable radius",
        "Build NL-to-SQL for trade flow analysis: 'What % of lithium supply passes through China?' must query Comtrade and aggregate by country and HS code",
        "Implement cascading risk propagation: when a node in the graph fails, compute the downstream impact score through all connected paths",
        "Your evaluation must include 'entity match precision/recall': test against a set of known entity aliases to measure sanctions screening accuracy",
      ],
    },
    problemStatement:
      "A global automotive manufacturer depends on 3,000+ suppliers across 40+ countries. The 2020-2025 era of supply chain disruptions proved that companies with only Tier 1 visibility were blindsided when deeper disruptions cascaded. When China restricted gallium/germanium exports, most companies couldn't answer 'Which products are affected?' for weeks. Build an Agentic RAG system that assesses multi-tier supply chain risk across financial health, sanctions, natural hazards, and trade flow data. Supply chain risk is fundamentally a graph problem.",
    whyItExists: [
      "A single product may depend on 1,000+ suppliers across 4-5 tiers",
      "Tier 2/3 visibility is near-zero for most companies",
      "Cascading failures propagate unpredictably through the supply graph",
      "Sanctions compliance requires exact entity matching — a miss is a federal violation",
      "Disruptions cost companies 45% of one year's profits over a decade",
    ],
    semanticSearchFailures: [
      {
        mode: "Entity alias matching",
        example: '"Huawei Technologies Co. Ltd." vs "Hua-Wei Tech" vs subsidiaries',
        reason: "Zero tolerance for sanctions false negatives — cosine similarity misses variants",
      },
      {
        mode: "Graph traversal",
        example: '"Is our supply chain exposed to Taiwan Strait disruption?"',
        reason: "Requires traversing supplier → sub-supplier → location graph",
      },
      {
        mode: "Numerical aggregation",
        example: '"What % of our rare earth supply flows through China?"',
        reason: "Requires summing structured trade data across countries",
      },
      {
        mode: "Temporal reasoning",
        example: "Supplier stable in 10-K but going-concern in 10-Q",
        reason: "Embeddings don't prioritize recency by default",
      },
      {
        mode: "Cross-domain correlation",
        example: "Weather event + supplier location + financial weakness = cascading risk",
        reason: "Three data types must be joined, not similarity-matched",
      },
    ],
    dataSources: [
      {
        name: "SEC EDGAR 10-K Filings (Supply Chain Disclosures)",
        url: "https://efts.sec.gov/LATEST/search-index?q=%2210-K%22&forms=10-K",
        format: "HTML text + embedded tables",
        description: "Item 1A Risk Factors and Item 7 MD&A contain supply chain risk disclosures and supplier relationships",
        size: "Fortune 500 manufacturers + disclosed suppliers",
      },
      {
        name: "OFAC SDN List + BIS Entity List",
        url: "https://ofac.treasury.gov/specially-designated-nationals-and-blocked-persons-list-sdn-human-readable-lists",
        format: "Structured CSV/XML",
        description: "Sanctioned entities with aliases, addresses, associated entities. Zero tolerance for false negatives",
        size: "15,000+ entries with aliases",
      },
      {
        name: "UN Comtrade — International Trade Flows",
        url: "https://comtradeplus.un.org/",
        format: "Structured JSON API / CSV",
        description: "Import/export values by country, commodity (HS code), and year for concentration analysis",
        size: "Billions of trade records",
      },
      {
        name: "NOAA Storm Events Database",
        url: "https://www.ncei.noaa.gov/pub/data/swdi/stormevents/csvfiles/",
        format: "Structured CSV",
        description: "Historical severe weather events with location, damage estimates, and temporal patterns",
        size: "1.5M+ events (1950-present)",
      },
      {
        name: "FDA Warning Letters + Import Alerts",
        url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters",
        format: "Semi-structured HTML",
        description: "Quality/regulatory signals: company name, violation type, location, corrective actions required",
        size: "5,000+ warning letters, 500+ import alerts",
      },
    ],
    findYourselfHints: [
      "USGS Mineral Commodity Summaries",
      "World Bank Logistics Performance Index",
      "OSHA Inspection Data",
      "EPA Toxics Release Inventory (TRI)",
      "Census Bureau County Business Patterns",
      "Global Trade Alert database",
      "Company sustainability/ESG reports",
    ],
    multimodal: [
      { modality: "Geographic/Spatial Data", source: "NOAA events, supplier locations", challenge: "Geospatial risk scoring, proximity analysis" },
      { modality: "Trade Flow Tables", source: "UN Comtrade, USGS mineral data", challenge: "Numerical aggregation, concentration metrics" },
      { modality: "Financial Tables", source: "SEC 10-K financial statements", challenge: "Supplier financial health extraction" },
      { modality: "Structured Entity Lists", source: "OFAC SDN, BIS Entity List", challenge: "Exact entity matching with fuzzy variant handling" },
    ],
    concepts: [
      { name: "Knowledge Graph", description: "Company → Tier 1 Supplier → Tier 2 Supplier → Component → Raw Material → Source Country → Hazard Zone → Sanctions Status" },
      { name: "RAG Router", description: "Financial health → SEC filings | Sanctions → OFAC/Entity List | Trade flows → Comtrade | Hazards → NOAA | Quality → FDA data" },
      { name: "Book RAG", description: "SEC 10-K supply chain sections (Item 1A, 7, footnotes). Extract supplier entities from narrative text. Preserve temporal context" },
      { name: "Agentic RAG", description: "Multi-step: identify suppliers → check financials → screen sanctions → assess hazards → compute concentration → identify single points of failure → score risks" },
      { name: "Evaluation", description: "Entity match precision/recall, risk prediction recall, geographic accuracy, graph traversal completeness, custom Cascading Risk Score" },
    ],
    evalQueries: [
      { tier: 1, query: "Is Huawei Technologies on the OFAC SDN list or BIS Entity List?" },
      { tier: 1, query: "What were the top 5 countries exporting rare earth elements in 2024?" },
      { tier: 1, query: "What supply chain risk factors does Apple disclose in their most recent 10-K?" },
      { tier: 2, query: "How has TSMC's customer concentration risk disclosure changed across their last 3 annual filings?" },
      { tier: 2, query: "What is the geographic concentration of global semiconductor fabrication capacity by country?" },
      { tier: 2, query: "Which entities were added to the BIS Entity List in 2024, and which countries are most represented?" },
      { tier: 3, query: "Extract supplier risk disclosures from Company X's last 3 10-Ks, then cross-reference named suppliers against OFAC SDN/Entity List including subsidiary matching." },
      { tier: 3, query: "If a Category 4 hurricane hits the Texas Gulf Coast, which chemical facilities are in the impact zone and which downstream pharma products face disruption?" },
      { tier: 3, query: "Which countries are both top API exporters (Comtrade) AND have the most FDA Warning Letters to manufacturers?" },
      { tier: 4, query: "Trace automotive LiDAR supply chain to raw materials. What % passes through trade-restricted jurisdictions AND natural hazard zones?" },
      { tier: 4, query: "If TSMC production drops 50%, identify affected Tier 1 companies, estimate downstream impact, check sanctions on alternatives, rank by revenue exposure." },
      { tier: 4, query: "Build cascading risk model: China restricts gallium/germanium — which S&P 500 product lines are affected, time-to-impact from inventory levels, alternative sourcing from Comtrade?" },
    ],
    enterpriseNotes: "Sanctions compliance domain — every screening must be logged with entities checked, results, timestamp. Legally required audit trail for compliance programs.",
    deliverables: [
      "Deployed web application (live URL)",
      "Authentication with role-based access",
      "Multi-tenant architecture with data isolation",
      "Document lifecycle management",
      "React frontend with query interface + admin dashboard",
      "Knowledge graph with supply chain visualization",
      "RAG router with minimum 4 retrieval strategies",
      "Agentic pipeline for multi-hop queries",
      "Entity resolution pipeline for sanctions matching",
      "Multimodal handling (geographic + tables + entity lists)",
      "Evaluation framework with RAGAS + custom cascading risk metric",
      "Ablation study",
      "LLM observability (LangSmith/LangFuse)",
      "Slack/webhook notifications + real-time risk alerts",
      "Structured logging with correlation IDs",
      "GitHub repository with documentation",
    ],
  },
];

export const rubric = {
  categories: [
    {
      name: "RAG Architecture & Retrieval Quality",
      marks: 150,
      weight: "30%",
      components: [
        { name: "Chunking & Indexing Strategy", marks: 25, description: "Hierarchical chunking, page-level indexing, section-aware splitting. Evidence of Book RAG / structure preservation" },
        { name: "RAG Router Implementation", marks: 25, description: "Query classification and routing to correct pipeline. Minimum 3-4 distinct strategies with measurable improvement" },
        { name: "Knowledge Graph Design & Integration", marks: 30, description: "Entity extraction, relationship modeling, graph-enhanced retrieval. Must answer queries vector search cannot" },
        { name: "Multimodal RAG", marks: 25, description: "Table extraction, image/chart understanding, structured data. At least 2 modalities beyond plain text" },
        { name: "Agentic RAG Pipeline", marks: 25, description: "Query decomposition, plan-and-execute, iterative retrieval, self-correction for multi-step queries" },
        { name: "Hybrid/Advanced Retrieval", marks: 20, description: "Reranking, query expansion, HyDE, sentence-window, parent-child, or other justified advanced techniques" },
      ],
    },
    {
      name: "Evaluation Framework",
      marks: 100,
      weight: "20%",
      components: [
        { name: "Retrieval Metrics", marks: 25, description: "Context precision, recall, MRR, NDCG measured across all query tiers vs naive baseline" },
        { name: "Generation Metrics", marks: 25, description: "Faithfulness, answer relevance, hallucination rate via RAGAS or equivalent" },
        { name: "Domain-Specific Custom Metric", marks: 25, description: "At least 1 custom metric unique to chosen domain (safety recall, numerical accuracy, entity match precision)" },
        { name: "Ablation Study", marks: 25, description: "Systematic evaluation showing each component's contribution. Minimum 4 configurations compared" },
      ],
    },
    {
      name: "System Architecture & Engineering",
      marks: 100,
      weight: "20%",
      components: [
        { name: "Authentication & Authorization", marks: 15, description: "Secure login, RBAC (admin/user), JWT/OAuth, session management" },
        { name: "Multi-Tenant Architecture", marks: 20, description: "Tenant isolation, tenant-specific collections, tenant-level analytics" },
        { name: "Document Lifecycle Management", marks: 20, description: "Upload → Parse → Chunk → Index → Version → Archive → Delete with status tracking" },
        { name: "API Design", marks: 15, description: "RESTful/GraphQL, error handling, rate limiting, documentation" },
        { name: "Scalability & Performance", marks: 15, description: "Async processing, caching, vector DB optimization, response time" },
        { name: "Code Quality", marks: 15, description: "Clean architecture, separation of concerns, env config, logging, type safety" },
      ],
    },
    {
      name: "Frontend & User Experience",
      marks: 75,
      weight: "15%",
      components: [
        { name: "React UI — Core Interface", marks: 20, description: "Chat/query interface, document management, KG visualization, responsive design" },
        { name: "Query Experience", marks: 15, description: "Source citations with highlights, confidence scores, retrieval path visualization, follow-up support" },
        { name: "Admin Dashboard", marks: 15, description: "Tenant management, pipeline status, usage analytics, eval metrics" },
        { name: "Evaluation Dashboard", marks: 15, description: "Visual metrics per tier, baseline vs advanced charts, ablation results" },
        { name: "UX Polish", marks: 10, description: "Loading states, error handling, accessibility, mobile responsiveness" },
      ],
    },
    {
      name: "Deployment & Demo",
      marks: 75,
      weight: "15%",
      components: [
        { name: "Working Deployed Application", marks: 25, description: "Live URL, functional end-to-end, no critical bugs" },
        { name: "Demo Quality", marks: 20, description: "Structured walkthrough: easy → hard → naive fails → advanced succeeds" },
        { name: "Documentation", marks: 15, description: "README, architecture diagram, data pipeline docs, API docs" },
        { name: "GitHub Repository", marks: 15, description: "Clean commits, branching, CI/CD, Docker, .env.example" },
      ],
    },
  ],
  total: 500,
  grades: [
    { grade: "Outstanding", range: "450-500", description: "Production-quality. Could demo to enterprise clients" },
    { grade: "Excellent", range: "400-449", description: "Strong across all categories. Minor gaps in 1-2 areas" },
    { grade: "Good", range: "325-399", description: "Solid implementation with some basic but functional components" },
    { grade: "Satisfactory", range: "250-324", description: "Core RAG works but missing advanced components or weak evals" },
    { grade: "Needs Improvement", range: "< 250", description: "Significant gaps in architecture, evaluation, or deployment" },
  ],
};

export const timeline = [
  { week: "Week 1", milestone: "Project selection, data ingestion, chunking, embedding, initial RAG pipeline working end-to-end" },
  { week: "Week 2", milestone: "Knowledge graph, RAG router, agentic pipeline, multimodal, NL-to-SQL, enterprise features (auth, multi-tenant, observability)" },
  { week: "Week 3", milestone: "Evaluation framework, ablation study, frontend polish, deployment, documentation, demo prep" },
];
