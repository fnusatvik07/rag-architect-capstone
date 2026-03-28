# SupplyChainNexus: Multi-Tier Supplier Risk Intelligence

**Industry:** Manufacturing / Procurement / Supply Chain
**Difficulty:** Enterprise-Grade
**Estimated Effort:** 4-6 weeks

> **Architecture Guide**: See the [A-to-Z Architecture Guide](../web/src/data/architecture.ts) and [RAG Technology Landscape 2026](../RAG_TECHNOLOGY_LANDSCAPE_2026.md) for detailed tool options at every pipeline step. The strategy (which tools, frameworks, and approaches you use) is YOUR decision.

---

## Problem Statement

A global automotive manufacturer's single finished vehicle depends on 3,000+ suppliers across 40+ countries. The 2020-2025 era of supply chain disruptions — COVID-19, Suez Canal blockage, semiconductor shortages, China's gallium/germanium export restrictions — proved that companies with visibility only into Tier 1 suppliers were blindsided when deeper disruptions cascaded upward. When asked "Which of our products are affected?", most companies couldn't answer for weeks.

Build an **Agentic RAG system** that can assess and monitor multi-tier supply chain risk by reasoning across supplier financial health data, geopolitical sanctions and trade restrictions, natural hazard exposure, quality/regulatory signals, and international trade flow data.

### Why This Problem Exists

- A single product may depend on **1,000+ suppliers** across 4-5 tiers
- **Tier 2/3 visibility** is near-zero for most companies
- **Cascading failures** propagate unpredictably through the supply graph
- **Sanctions compliance** requires exact entity matching — a miss is a federal violation
- Supply chain disruptions cost companies an average of **45% of one year's profits** over a decade

### Why Semantic Search Alone Will Fail

| Failure Mode | Example | Why Embeddings Can't Handle It |
|---|---|---|
| **Entity alias matching** | "Huawei Technologies Co. Ltd." vs "Hua-Wei Tech" vs subsidiary names | Cosine similarity misses critical name variations — zero tolerance for sanctions |
| **Graph traversal** | "Is our supply chain exposed to Taiwan Strait disruption?" | Requires traversing supplier → sub-supplier → location graph. No single document answers this |
| **Numerical aggregation** | "What percentage of our rare earth supply flows through China?" | Requires summing structured trade data across countries and commodities |
| **Temporal reasoning** | Supplier was stable in last year's 10-K but disclosed going-concern this quarter | Embedding-based retrieval doesn't prioritize recency by default |
| **Cross-domain correlation** | Weather event + supplier location + financial weakness = cascading risk | Three different data types that must be joined, not similarity-matched |

---

## Data Sources

### Provided (5 Core Sources)

#### 1. SEC EDGAR 10-K Filings (Supply Chain Disclosures)
- **URL**: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&type=10-K
- **Full-Text Search API**: https://efts.sec.gov/LATEST/search-index
- **Format**: HTML text + embedded tables
- **Size**: Scope to Fortune 500 manufacturers + their disclosed suppliers
- **What's Inside**: Item 1A (Risk Factors) contains supply chain risk disclosures. Item 7 (MD&A) discusses supplier relationships, concentration, and sourcing strategies. Footnotes may disclose specific supplier dependencies.
- **Why It's Hard**: Supplier names are mentioned in narrative text — not structured fields. Companies use vague language ("a key supplier in Southeast Asia") rather than naming names. Must extract supplier entities from unstructured text and resolve them to real companies.

#### 2. OFAC SDN List + BIS Entity List
- **OFAC SDN**: https://sanctionslist.ofac.treas.gov/Home/SdnList
- **BIS Entity List**: https://www.bis.gov/entity-list
- **Consolidated Screening List**: https://sanctionslist.ofac.treas.gov/Home/ConsolidatedList
- **Format**: Structured (CSV/XML with name, aliases, addresses, ID numbers)
- **Size**: 15,000+ entries with aliases and alternate names
- **What's Inside**: Sanctioned entities (individuals and organizations), their aliases, addresses, associated entities, and the specific sanctions programs
- **Why It's Hard**: Name matching is the core challenge. Entities appear under multiple names, abbreviations, transliterations, and subsidiary names. False negatives = federal violation. False positives = unnecessary disruption. This is an entity resolution problem, not a text search problem.

#### 3. UN Comtrade — International Trade Flow Data
- **URL**: https://comtradeplus.un.org/
- **API**: https://comtradeapi.un.org/
- **Format**: Structured (JSON API / CSV download)
- **Size**: Billions of trade records across all countries and commodities (HS codes)
- **What's Inside**: Import/export values and quantities by country pair, commodity (HS code), and year. Enables geographic concentration analysis for any commodity.
- **Why It's Hard**: Commodity codes (HS classification) are deeply hierarchical (6-digit precision). Trade flows must be aggregated across codes to answer questions about material categories. Data has 1-2 year lag. Requires numerical computation, not text retrieval.

#### 4. NOAA Storm Events Database
- **URL**: https://www.ncdc.noaa.gov/stormevents/
- **Download**: https://www1.ncdc.noaa.gov/pub/data/swdi/stormevents/csvfiles/
- **Format**: Structured CSV
- **Size**: 1.5M+ storm events (1950-present) with location, damage estimates, fatalities
- **What's Inside**: Event type (hurricane, tornado, flood, wildfire), location (state, county, coordinates), date range, damage estimates (property, crop), fatalities/injuries
- **Why It's Hard**: Must correlate supplier locations with historical hazard zones. Requires geospatial reasoning — "Is this supplier within 200km of a historically active hurricane zone?" Temporal patterns matter — frequency and severity trends.

#### 5. FDA Warning Letters + Import Alerts
- **Warning Letters**: https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters
- **Import Alerts**: https://www.accessdata.fda.gov/cms_ia/ialist.html
- **Format**: Semi-structured HTML (warning letters are narrative text with company, violation, date)
- **Size**: 5,000+ warning letters, 500+ import alerts (actively maintained)
- **What's Inside**: Company name, location, violation type, date, required corrective actions. Import alerts specify countries, products, and companies subject to import detention.
- **Why It's Hard**: Company names in warning letters don't match EDGAR or OFAC exactly. Violation types are described narratively (not coded). Must classify violation severity and map to supply chain risk categories. Cross-reference with OFAC for dual regulatory + sanctions exposure.

### Find Yourself (2+ Additional Sources)

You must identify, justify, and integrate at least **2 additional data sources**. Consider:

- **USGS Mineral Commodity Summaries** — critical mineral supply concentration data
- **World Bank Logistics Performance Index** — country-level logistics capability
- **OSHA Inspection Data** — workplace safety records by establishment
- **EPA Toxics Release Inventory (TRI)** — chemical release data by facility
- **Census Bureau County Business Patterns** — industry concentration by geography
- **Global Trade Alert** — trade policy interventions database
- **Company sustainability/ESG reports** — supply chain transparency disclosures
- **Port congestion data** — shipping bottleneck indicators

---

## Required Advanced Concepts

### Knowledge Graph
Build a multi-tier graph: **Company** → **Tier 1 Supplier** → **Tier 2 Supplier** → **Component** → **Raw Material** → **Source Country** → **Hazard Zone** → **Sanctions Status**

This is the most graph-native project of the three. Supply chain risk IS graph traversal — "If Node X fails, which downstream nodes are affected?"

### RAG Router
Minimum 4 routes:
- Financial health queries → SEC EDGAR filings (text + table extraction)
- Sanctions/compliance queries → OFAC/Entity List (exact entity matching pipeline)
- Commodity/trade flow queries → UN Comtrade (structured numerical aggregation)
- Natural hazard queries → NOAA (geospatial + temporal analysis)
- Quality/regulatory queries → FDA Warning Letters (text classification + entity matching)

### Book RAG / Page Indexing
SEC 10-K filings are long, structured documents. Your system must:
- Index supply-chain-relevant sections (Item 1A Risk Factors, Item 7 MD&A, Notes to Financial Statements)
- Extract supplier entity mentions from narrative text
- Preserve temporal context (which filing year, which quarter)
- Handle cross-references between risk factors and financial data

### Agentic RAG
Risk assessment requires coordinated multi-step analysis:
1. Identify all suppliers for a given product (graph traversal)
2. For each supplier: check financial health (SEC filings)
3. For each supplier: check sanctions status (OFAC entity matching)
4. For each supplier location: assess natural hazard exposure (NOAA)
5. For each supplier: check quality/regulatory signals (FDA)
6. Compute concentration metrics (Comtrade aggregation)
7. Identify single points of failure in the graph
8. Score and prioritize risks

### Multimodal RAG
- **Geographic/Spatial Data**: Supplier location + hazard zone overlay. Map-based risk visualization
- **Trade Flow Tables**: UN Comtrade data requires structured numerical querying and aggregation
- **Financial Tables**: SEC filing balance sheets, supplier revenue concentration tables
- **Structured Entity Lists**: OFAC SDN — exact matching with fuzzy variant handling

### Evaluation
- **Entity Match Precision/Recall**: Critical for sanctions compliance — measure against known entity-alias pairs
- **Risk Prediction Recall**: "Would the system have flagged this risk before the disruption?"
- **Geographic Accuracy**: Correct location-to-hazard mapping
- **Graph Traversal Completeness**: Does the system find ALL affected downstream nodes?
- **Custom Metric**: Design a "Cascading Risk Score" that measures multi-tier impact propagation accuracy

---

## Evaluation Queries

### Tier 1 — Basic Retrieval (7 queries)
1. "Is Huawei Technologies on the OFAC SDN list or BIS Entity List?"
2. "What were the top 5 countries exporting rare earth elements in 2024?"
3. "List all FDA Warning Letters issued to pharmaceutical manufacturers in India in 2024."
4. "What natural disaster events caused more than $1B in damage in the US Gulf Coast in the last 5 years?"
5. "What supply chain risk factors does Apple disclose in their most recent 10-K?"
6. "What is China's share of global gallium production?"
7. "Show all import alerts currently active for medical devices from China."

### Tier 2 — Version/Specificity (8 queries)
8. "Which FDA Warning Letters were issued to API (Active Pharmaceutical Ingredient) manufacturers in the last 2 years, and what were the common violation categories?"
9. "How has TSMC's customer concentration risk disclosure changed across their last 3 annual filings?"
10. "What is the geographic concentration of global semiconductor fabrication capacity by country, based on trade flow data?"
11. "Compare the frequency and severity of hurricane events in Harris County, TX vs. Hsinchu, Taiwan over the last 20 years."
12. "Which entities were added to the BIS Entity List in 2024, and which countries are most represented?"
13. "What is the year-over-year trend in US imports of lithium-ion batteries by source country?"
14. "Identify all companies that disclosed 'single source supplier' risk in their most recent 10-K among the top 20 US auto manufacturers."
15. "What is the historical frequency of flooding events in the Rhine River corridor (a key European logistics route)?"

### Tier 3 — Multi-Source Cross-Referencing (8 queries)
16. "For Company X (a public semiconductor company), extract all supplier-related risk disclosures from their last 3 10-K filings, then cross-reference any named suppliers against the OFAC SDN and Entity List, including subsidiary name matching."
17. "If a Category 4 hurricane hits the Texas Gulf Coast, which chemical manufacturing facilities (from EPA/FDA data) are in the impact zone, and which downstream pharmaceutical products (from FDA import data) would face supply disruption?"
18. "Identify all Tier 1 automotive suppliers that have both: (a) disclosed customer concentration >30% in SEC filings, AND (b) manufacturing facilities in regions with >3 severe weather events per year."
19. "Cross-reference the OFAC Entity List with SEC filings of S&P 500 companies. Which companies mention business relationships with entities that share names or addresses with sanctioned entities?"
20. "What percentage of global cobalt supply flows through the Democratic Republic of Congo (from Comtrade), which companies disclose cobalt supply chain risks (from 10-K filings), and are any Congo-based cobalt entities on sanctions lists?"
21. "For the pharmaceutical supply chain: which countries are both top API exporters (Comtrade) AND have the most FDA Warning Letters issued to manufacturers in those countries?"
22. "Map the geographic distribution of NOAA-recorded severe weather events against the locations of semiconductor fabrication facilities disclosed in SEC filings. Which facilities have the highest natural hazard exposure?"
23. "Identify companies that received FDA Warning Letters in the last 2 years AND also appear as disclosed suppliers in Fortune 500 10-K filings."

### Tier 4 — Full Agentic Pipeline (7 queries)
24. "Trace the complete supply chain for automotive LiDAR sensors back to raw materials. What percentage of the supply chain by value passes through entities in jurisdictions under US trade restrictions AND located within historically active natural hazard zones?"
25. "Build a cascading risk model: If TSMC production drops 50%, identify all Tier 1 companies that disclose TSMC dependence in SEC filings, estimate downstream impact using trade flow data, check for sanctions complications on alternative suppliers (Samsung, GlobalFoundries), and rank affected product lines by revenue exposure."
26. "If China restricted export of gallium and germanium (as threatened in 2023), which product lines across the S&P 500 would be affected? For each affected company: what is the estimated time-to-impact based on inventory levels disclosed in 10-Q filings, and what alternative sourcing routes exist based on Comtrade flow data?"
27. "Identify all Tier 2+ suppliers in the electronics sector that have disclosed 'going concern' language, material weakness, or significant customer concentration risk in their most recent SEC filings. For each, check: are they in a natural hazard zone, do they have FDA/regulatory issues, and what downstream companies would be affected?"
28. "Conduct a complete supply chain risk assessment for a US medical device manufacturer: map the multi-tier supplier graph from 10-K disclosures, screen all entities against OFAC/Entity List, assess geographic hazard exposure, check for FDA quality signals, compute commodity concentration from Comtrade, and produce a prioritized risk register."
29. "Compare the supply chain resilience of two competing automotive companies by analyzing: supplier diversification (from 10-K disclosures), geographic concentration (from trade data), sanctions exposure (from OFAC matching), natural hazard exposure (from NOAA data), and quality signals (from FDA data). Which company has the more resilient supply chain?"
30. "Design an early warning system: Using historical data, identify patterns where the combination of (a) supplier financial deterioration in SEC filings + (b) increasing natural hazard events in their region + (c) rising trade restrictions preceded an actual supply disruption. Test this pattern against known disruptions (COVID semiconductor shortage, Suez Canal, China rare earth restrictions)."

---

## Enterprise Requirements

### Observability & Logging
- **LLM Observability**: Integrate LangSmith, LangFuse, or equivalent — trace every LLM call, graph traversal, entity matching step, and agent decision
- **Structured Logging**: JSON-structured application logs with correlation IDs. Full request traceability: query → route → graph traversal → entity match → compute → generate → respond
- **Performance Metrics**: Track graph query latency, entity matching precision in real-time, trade data aggregation time

### Notifications
- **Slack/Webhook Integration**: Pipeline events must trigger notifications:
  - New OFAC/Entity List entries detected (compliance alert)
  - Document ingestion complete / error
  - Evaluation runs complete with summary
  - Risk score threshold breaches for monitored suppliers
- **Real-Time Risk Alerts**: When new data (OFAC update, FDA warning letter, NOAA event) matches a monitored entity/location, trigger immediate notification

### Audit Trail
- **Compliance Audit Log**: Every sanctions screening query must be logged with: entities checked, matching results, timestamp, user. This is legally required for sanctions compliance programs
- **Query Provenance**: Full trace of which data sources, graph paths, and computations contributed to each risk assessment
- **Entity Match Decisions**: Log why an entity was matched or not matched (similarity score, alias used, decision threshold)

---

## Deliverables Checklist

- [ ] Deployed web application (live URL)
- [ ] Authentication with role-based access
- [ ] Multi-tenant architecture with data isolation
- [ ] Document lifecycle management (upload through archive)
- [ ] React frontend with query interface + admin dashboard
- [ ] Knowledge graph with visualization (supply chain graph view)
- [ ] RAG router with minimum 4 retrieval strategies
- [ ] Agentic pipeline for multi-hop queries
- [ ] Multimodal handling (geographic data + structured tables + entity lists)
- [ ] Entity resolution pipeline for sanctions matching
- [ ] Evaluation framework with RAGAS + custom cascading risk metric
- [ ] Ablation study (contribution of each component)
- [ ] LLM observability integration (LangSmith/LangFuse)
- [ ] Slack/webhook notifications for pipeline events + risk alerts
- [ ] Structured logging with correlation IDs
- [ ] GitHub repository with documentation
- [ ] Demo video or live walkthrough
