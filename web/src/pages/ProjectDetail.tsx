import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  Database,
  Lightbulb,
  CheckSquare,
  Pill,
  Building2,
  Network,
} from "lucide-react";
import { projects } from "../data/projects";

const icons: Record<string, React.ReactNode> = {
  pill: <Pill className="w-8 h-8" />,
  building: <Building2 className="w-8 h-8" />,
  network: <Network className="w-8 h-8" />,
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link to="/" className="text-accent mt-4 inline-block">Back to Home</Link>
      </div>
    );
  }

  const tierLabels: Record<number, { label: string; color: string; bg: string }> = {
    1: { label: "Tier 1 — Basic", color: "#10b981", bg: "#ecfdf5" },
    2: { label: "Tier 2 — Version/Specificity", color: "#f59e0b", bg: "#fffbeb" },
    3: { label: "Tier 3 — Multi-Source", color: "#f97316", bg: "#fff7ed" },
    4: { label: "Tier 4 — Full Agentic", color: "#ef4444", bg: "#fef2f2" },
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-border" style={{ backgroundColor: project.colorBg }}>
        <div className="max-w-5xl mx-auto px-4 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary no-underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: project.color }}
            >
              {icons[project.icon]}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl sm:text-4xl font-black text-primary">
                  {project.name}
                </h1>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ backgroundColor: `${project.color}20`, color: project.color }}
                >
                  {project.industry}
                </span>
              </div>
              <p className="text-lg font-medium" style={{ color: project.color }}>
                {project.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">
        {/* At a Glance — clear explainer */}
        <section className="space-y-6">
          <SectionTitle>Understand This Project in 60 Seconds</SectionTitle>

          {/* Scenario */}
          <div className="p-5 rounded-xl border-2 border-dashed" style={{ borderColor: project.colorBorder, backgroundColor: project.colorBg }}>
            <h4 className="text-xs uppercase tracking-wider font-bold mb-2" style={{ color: project.color }}>The Real-World Scenario</h4>
            <p className="text-primary leading-relaxed">{project.atAGlance.scenario}</p>
          </div>

          {/* Grid: What you build / Data you have / How it works */}
          <div className="grid sm:grid-cols-3 gap-4">
            <GlanceCard
              label="What You Build"
              text={project.atAGlance.whatYouBuild}
              color={project.color}
            />
            <GlanceCard
              label="Data You Have"
              text={project.atAGlance.dataYouHave}
              color={project.color}
            />
            <GlanceCard
              label="How It Works"
              text={project.atAGlance.howItWorks}
              color={project.color}
            />
          </div>

          {/* Example interaction */}
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="p-4 bg-surface border-b border-border">
              <h4 className="text-xs uppercase tracking-wider font-bold text-muted mb-2">Example: What a Query Looks Like</h4>
              <p className="text-sm text-primary font-medium">{project.atAGlance.exampleQuery}</p>
            </div>
            <div className="p-4 bg-white">
              <h4 className="text-xs uppercase tracking-wider font-bold mb-2" style={{ color: project.color }}>How Your System Answers</h4>
              <p className="text-sm text-primary leading-relaxed">{project.atAGlance.exampleAnswer}</p>
            </div>
          </div>

          {/* Why it matters */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: project.color }} />
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-muted mb-1">Why This Matters</h4>
              <p className="text-sm text-primary">{project.atAGlance.whyItMatters}</p>
            </div>
          </div>

          {/* Edge cases */}
          <div>
            <h4 className="font-bold text-heading text-sm mb-3">Edge Cases Your System Must Handle</h4>
            <div className="space-y-2">
              {project.atAGlance.edgeCases.map((ec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-danger/20 bg-danger/5">
                  <span className="text-danger text-xs font-black mt-0.5">{i + 1}</span>
                  <p className="text-sm text-primary leading-relaxed">{ec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Complexity — what to build */}
          <div>
            <h4 className="font-bold text-heading text-sm mb-3">What You Actually Need to Build</h4>
            <div className="space-y-2">
              {project.atAGlance.complexity.map((c, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-white">
                  <span className="w-6 h-6 rounded-md text-white text-xs font-bold flex items-center justify-center shrink-0" style={{ backgroundColor: project.color }}>
                    {i + 1}
                  </span>
                  <p className="text-sm text-primary leading-relaxed">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Problem Statement (collapsed) */}
        <section>
          <SectionTitle>Full Problem Statement</SectionTitle>
          <div className="p-6 rounded-xl bg-surface border border-border">
            <p className="text-primary leading-relaxed">{project.problemStatement}</p>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-primary mb-3">Why This Problem Exists</h3>
            <ul className="space-y-2">
              {project.whyItExists.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-sm text-primary">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: project.color }} />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Semantic Search Fails */}
        <section>
          <SectionTitle>Why Semantic Search Alone Will Fail</SectionTitle>
          <div className="space-y-3">
            {project.semanticSearchFailures.map((f) => (
              <div key={f.mode} className="p-4 rounded-xl border border-border bg-white">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4 text-danger" />
                  </div>
                  <div>
                    <div className="font-semibold text-primary text-sm">{f.mode}</div>
                    <div className="text-xs text-muted mt-0.5 italic">{f.example}</div>
                    <div className="text-sm text-primary mt-1">{f.reason}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Data Sources */}
        <section>
          <SectionTitle icon={<Database className="w-5 h-5" />}>
            Data Sources — Provided (5)
          </SectionTitle>
          <div className="space-y-4">
            {project.dataSources.map((ds, i) => (
              <div key={ds.name} className="p-5 rounded-xl border border-border bg-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white px-2 py-0.5 rounded" style={{ backgroundColor: project.color }}>
                        {i + 1}
                      </span>
                      <h4 className="font-semibold text-primary text-sm">{ds.name}</h4>
                    </div>
                    <p className="text-sm text-muted mt-1">{ds.description}</p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-muted">
                        Format: <span className="font-medium text-primary">{ds.format}</span>
                      </span>
                      <span className="text-xs text-muted">
                        Size: <span className="font-medium text-primary">{ds.size}</span>
                      </span>
                    </div>
                  </div>
                  <a
                    href={ds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-5 rounded-xl border-2 border-dashed border-border bg-surface">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-supply shrink-0" />
              <div>
                <h4 className="font-semibold text-primary text-sm mb-2">
                  Find Yourself (2+ Additional Sources)
                </h4>
                <p className="text-sm text-muted mb-3">
                  You must identify, justify, and integrate at least 2 additional data
                  sources. Consider:
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.findYourselfHints.map((hint) => (
                    <span
                      key={hint}
                      className="text-xs px-2 py-1 rounded-md bg-white border border-border text-muted"
                    >
                      {hint}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Multimodal */}
        <section>
          <SectionTitle>Multimodal Requirements</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.multimodal.map((m) => (
              <div key={m.modality} className="p-4 rounded-xl border border-border bg-white">
                <div className="font-semibold text-primary text-sm mb-1">{m.modality}</div>
                <div className="text-xs text-muted mb-1">Source: {m.source}</div>
                <div className="text-sm text-primary">{m.challenge}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Required Concepts */}
        <section>
          <SectionTitle>Required Advanced Concepts</SectionTitle>
          <div className="space-y-4">
            {project.concepts.map((c) => (
              <div key={c.name} className="p-5 rounded-xl border border-border bg-white">
                <h4 className="font-bold text-primary mb-1">{c.name}</h4>
                <p className="text-sm text-muted leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Queries */}
        <section>
          <SectionTitle>Evaluation Queries (Sample)</SectionTitle>
          <p className="text-sm text-muted mb-6">
            30 queries across 4 tiers of increasing difficulty. Naive semantic
            search performance degrades dramatically from Tier 1 to Tier 4.
          </p>
          <div className="space-y-3">
            {project.evalQueries.map((q, i) => {
              const tier = tierLabels[q.tier];
              return (
                <div key={i} className="p-4 rounded-xl border border-border bg-white">
                  <div className="flex items-start gap-3">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded shrink-0 mt-0.5"
                      style={{ backgroundColor: tier.bg, color: tier.color }}
                    >
                      {tier.label}
                    </span>
                    <p className="text-sm text-primary">{q.query}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Deliverables */}
        <section>
          <SectionTitle icon={<CheckSquare className="w-5 h-5" />}>
            Deliverables Checklist
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-2">
            {project.deliverables.map((d) => (
              <div
                key={d}
                className="flex items-center gap-2 p-3 rounded-lg border border-border bg-white"
              >
                <div className="w-4 h-4 rounded border-2 border-border shrink-0" />
                <span className="text-sm text-primary">{d}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Notes */}
        <section>
          <div className="p-6 rounded-xl border-2" style={{ borderColor: project.colorBorder, backgroundColor: project.colorBg }}>
            <h3 className="font-bold text-primary mb-2">Enterprise Context</h3>
            <p className="text-sm text-primary">{project.enterpriseNotes}</p>
          </div>
        </section>

        {/* Bottom navigation */}
        <nav className="flex items-center justify-between pt-8 border-t border-border">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-muted hover:text-primary no-underline hover:bg-surface transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Projects
          </Link>
          <div className="flex gap-2">
            {projects
              .filter((p) => p.id !== project.id)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/project/${p.id}`}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white no-underline hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: p.color }}
                >
                  {p.name}
                </Link>
              ))}
          </div>
        </nav>
      </div>
    </div>
  );
}

function SectionTitle({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
      {icon}
      {children}
    </h2>
  );
}

function GlanceCard({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div className="p-4 rounded-xl border border-border bg-white">
      <h4 className="text-xs uppercase tracking-wider font-bold mb-2" style={{ color }}>{label}</h4>
      <p className="text-sm text-primary leading-relaxed">{text}</p>
    </div>
  );
}
