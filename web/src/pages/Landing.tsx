import { Link } from "react-router-dom";
import {
  Brain,
  GitBranch,
  Route,
  BookOpen,
  Bot,
  BarChart3,
  Shield,
  Bell,
  FileSearch,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Database,
  Calendar,
  Mail,
  AlertCircle,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import HeroPipeline from "../components/HeroPipeline";
import { projects, timeline } from "../data/projects";

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-heading text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-accent-light text-sm font-semibold tracking-wide uppercase mb-4">
              RAG Architect Certification — Capstone Project
            </p>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-5">
              Build an Enterprise-Grade
              <br />
              <span className="text-accent-light">Agentic RAG System</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-2xl">
              Choose one of three real enterprise problems. Design the architecture.
              Pick your tools. Build it end-to-end. Deploy it. Evaluate it. Ship a
              working product — not a prototype.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-accent-light transition-colors no-underline"
              >
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/architecture"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors no-underline"
              >
                Architecture Guide
              </Link>
              <Link
                to="/rubric"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors no-underline"
              >
                Rubric (500 marks)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Deadline banner */}
      <section className="bg-danger text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 shrink-0" />
            <span className="text-sm font-semibold">
              Deadline: Sunday, 19 April 2026 — End of Day (11:59 PM IST)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 shrink-0" />
            <span className="text-sm">
              Submit to: <strong>admin@datasenseai.co.in</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Pipeline — what you build */}
      <section className="border-b border-border py-12">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-xs uppercase tracking-widest text-muted font-bold mb-6">
            The end-to-end pipeline you will build
          </p>
          <HeroPipeline />
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <Stat value="3" label="Project Options" sub="Pick one" />
            <Stat value="12" label="Pipeline Steps" sub="A-to-Z guide" />
            <Stat value="500" label="Total Marks" sub="5 categories" />
            <Stat value="30" label="Eval Queries" sub="4 difficulty tiers" />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-heading mb-2">Choose Your Project</h2>
          <p className="text-muted mb-8 max-w-xl">
            Three projects, equal difficulty, same rubric. Pick the industry
            that interests you — the RAG architecture challenge is the same.
          </p>
          <div className="grid lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* What you must build */}
      <section className="bg-surface border-y border-border py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-heading mb-2">What Every Submission Must Include</h2>
          <p className="text-muted mb-8 max-w-xl">
            Regardless of which project you choose, these are the architectural
            components and enterprise features we expect.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {components.map((c) => (
              <div key={c.name} className="flex items-start gap-3 p-4 rounded-lg bg-white border border-border">
                <div className="w-9 h-9 rounded-lg bg-accent-bg flex items-center justify-center text-accent shrink-0">
                  {c.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-heading text-sm">{c.name}</h3>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we give vs what you decide */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-heading mb-8">
            What We Give You vs. What You Decide
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            <div className="p-5 rounded-xl bg-pharma-bg border border-pharma-border">
              <h3 className="font-bold text-heading mb-3 flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-pharma" /> We Provide
              </h3>
              <ul className="space-y-2">
                {provided.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-pharma shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-finance-bg border border-finance-border">
              <h3 className="font-bold text-heading mb-3 flex items-center gap-2 text-sm">
                <XCircle className="w-4 h-4 text-finance" /> You Decide
              </h3>
              <ul className="space-y-2">
                {decide.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-primary">
                    <XCircle className="w-3.5 h-3.5 text-finance shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface border-y border-border py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-heading mb-2">Suggested Timeline — 3 Weeks</h2>
          <p className="text-muted mb-8">You have 3 weeks. Start immediately. Every day counts.</p>
          <div className="space-y-3">
            {timeline.map((t, i) => (
              <div
                key={t.week}
                className="flex items-center gap-4 p-4 rounded-lg bg-white border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-bg flex items-center justify-center shrink-0">
                  <span className="text-accent font-bold text-sm">{i + 1}</span>
                </div>
                <div>
                  <div className="font-semibold text-heading text-sm">{t.week}</div>
                  <div className="text-sm text-muted">{t.milestone}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission instructions */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-heading mb-8">Submission Instructions</h2>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border-2 border-danger/30 bg-danger/5">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-heading text-sm mb-1">Deadline</h3>
                  <p className="text-sm text-primary">
                    <strong>Sunday, 19 April 2026 — 11:59 PM IST</strong>. No extensions. Late submissions will not be evaluated.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-white">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-heading text-sm mb-1">How to Submit</h3>
                  <p className="text-sm text-primary mb-2">
                    Email to <strong>admin@datasenseai.co.in</strong> with:
                  </p>
                  <ol className="text-sm text-primary space-y-1 list-decimal list-inside">
                    <li>Subject line: <code className="bg-surface px-1.5 py-0.5 rounded text-xs">Capstone — [Your Name] — [Project Name]</code></li>
                    <li>GitHub repository link (public)</li>
                    <li>Deployed application URL (must be live at time of evaluation)</li>
                    <li>A 2-minute video walkthrough OR scheduled demo slot</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-white">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-pharma shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-heading text-sm mb-1">What Gets Evaluated</h3>
                  <ol className="text-sm text-primary space-y-1 list-decimal list-inside">
                    <li>Working deployed application (live URL, no bugs in demo)</li>
                    <li>RAG architecture (router, KG, agentic, multimodal)</li>
                    <li>Evaluation report (metrics, ablation, per-tier breakdown)</li>
                    <li>Enterprise features (auth, multi-tenant, observability, notifications)</li>
                    <li>Code quality and documentation (GitHub repo)</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-heading text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Read all three project briefs. Pick the one that excites you.
            Then build something that would impress an enterprise engineering team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {projects.map((p) => (
              <Link
                key={p.id}
                to={`/project/${p.id}`}
                className="px-5 py-3 rounded-lg font-semibold text-sm text-white no-underline hover:opacity-90 transition-opacity"
                style={{ backgroundColor: p.color }}
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* --- Data --- */

function Stat({ value, label, sub }: { value: string; label: string; sub: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-black text-heading">{value}</div>
      <div className="text-sm font-semibold text-primary mt-1">{label}</div>
      <div className="text-xs text-muted">{sub}</div>
    </div>
  );
}

const components = [
  { name: "RAG Router", desc: "Classify queries and route to the right retrieval strategy", icon: <Route className="w-4 h-4" /> },
  { name: "Knowledge Graph", desc: "Entity-relationship graph integrated into retrieval", icon: <GitBranch className="w-4 h-4" /> },
  { name: "Book RAG / Hierarchical Index", desc: "Section-aware indexing for 100+ page documents", icon: <BookOpen className="w-4 h-4" /> },
  { name: "Agentic RAG", desc: "Multi-step reasoning with plan, execute, reflect loop", icon: <Bot className="w-4 h-4" /> },
  { name: "Multimodal RAG", desc: "Tables, structured data, and at least one non-text modality", icon: <FileSearch className="w-4 h-4" /> },
  { name: "NL-to-SQL", desc: "Translate natural language to SQL for structured data queries", icon: <Database className="w-4 h-4" /> },
  { name: "Evaluation Framework", desc: "RAGAS metrics + custom domain metric + ablation study", icon: <BarChart3 className="w-4 h-4" /> },
  { name: "Auth + Multi-Tenant", desc: "Login, RBAC, tenant data isolation, usage tracking", icon: <Shield className="w-4 h-4" /> },
  { name: "Observability", desc: "LangSmith/LangFuse tracing, structured logs, cost tracking", icon: <Brain className="w-4 h-4" /> },
  { name: "Notifications", desc: "Slack/webhook alerts for pipeline events and errors", icon: <Bell className="w-4 h-4" /> },
];

const provided = [
  "Problem statement for each project",
  "5 core data sources with working links",
  "30 evaluation queries across 4 difficulty tiers",
  "500-mark scoring rubric with detailed breakdown",
  "12-step architecture guide with tool options",
  "Enterprise feature requirements",
];

const decide = [
  "Which embedding model to use",
  "Which LLM to use",
  "Which vector database to use",
  "Which agent framework (LangGraph, CrewAI, custom)",
  "Your chunking strategy",
  "Your knowledge graph schema",
  "Your RAG router logic",
  "How to handle multimodal data",
];
