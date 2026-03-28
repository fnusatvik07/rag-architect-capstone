import { Link } from "react-router-dom";
import { Award, ArrowLeft } from "lucide-react";
import { rubric } from "../data/projects";

const CATEGORY_COLORS = ["#6366f1", "#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

const GRADE_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  Outstanding: { bg: "#ecfdf5", border: "#a7f3d0", text: "#059669" },
  Excellent: { bg: "#eff6ff", border: "#bfdbfe", text: "#2563eb" },
  Good: { bg: "#fffbeb", border: "#fde68a", text: "#d97706" },
  Satisfactory: { bg: "#fff7ed", border: "#fed7aa", text: "#ea580c" },
  "Needs Improvement": { bg: "#fef2f2", border: "#fecaca", text: "#dc2626" },
};

export default function Rubric() {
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
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-primary">Scoring Rubric</h1>
              <p className="text-muted">500 marks across 5 categories</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Summary bar */}
        <div>
          <div className="flex gap-0.5 h-10 rounded-lg overflow-hidden">
            {rubric.categories.map((cat, i) => (
              <div
                key={cat.name}
                className="flex items-center justify-center text-white text-xs font-bold"
                style={{
                  backgroundColor: CATEGORY_COLORS[i],
                  width: `${(cat.marks / 500) * 100}%`,
                }}
                title={`${cat.name}: ${cat.marks} marks`}
              >
                {cat.marks}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
            {rubric.categories.map((cat, i) => (
              <div key={cat.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: CATEGORY_COLORS[i] }} />
                <span className="text-muted">{cat.name} ({cat.weight})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        {rubric.categories.map((cat, catIdx) => (
          <section key={cat.name}>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[catIdx] }}
              />
              <div>
                <h2 className="text-xl font-bold text-primary">{cat.name}</h2>
                <p className="text-sm text-muted">{cat.marks} marks ({cat.weight})</p>
              </div>
            </div>
            <div className="space-y-2">
              {cat.components.map((comp) => (
                <div
                  key={comp.name}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border bg-white"
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-sm"
                    style={{ backgroundColor: CATEGORY_COLORS[catIdx] }}
                  >
                    {comp.marks}
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm">{comp.name}</h4>
                    <p className="text-sm text-muted mt-0.5">{comp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Grade boundaries */}
        <section>
          <h2 className="text-xl font-bold text-primary mb-4">Grade Boundaries</h2>
          <div className="space-y-2">
            {rubric.grades.map((g) => {
              const s = GRADE_STYLES[g.grade] || GRADE_STYLES.Good;
              return (
                <div
                  key={g.grade}
                  className="flex items-center gap-4 p-4 rounded-xl border-2"
                  style={{ borderColor: s.border, backgroundColor: s.bg }}
                >
                  <div
                    className="font-bold text-sm px-3 py-1 rounded-lg min-w-[60px] text-center"
                    style={{ backgroundColor: s.text, color: "white" }}
                  >
                    {g.range}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: s.text }}>{g.grade}</div>
                    <div className="text-sm text-muted">{g.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Grading principles */}
        <section className="p-6 rounded-xl bg-surface border border-border">
          <h3 className="font-bold text-primary mb-4">Grading Principles</h3>
          <ol className="space-y-3 text-sm text-primary list-none">
            {[
              ["Same rubric, same weights", "identical grading regardless of project choice"],
              ["Relative improvement", "scored on % improvement over naive baseline for YOUR project"],
              ["Architecture over domain", "we evaluate HOW you built the RAG system, not domain expertise"],
              ["Ambition without execution does not score", "a solid Tier 2 system beats a broken Tier 4 attempt"],
              ["Depth is decided by candidate", "the rubric rewards execution at every level"],
            ].map(([title, desc], i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span><strong>{title}</strong> — {desc}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
