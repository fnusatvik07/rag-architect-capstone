import {
  FileText,
  Layers,
  Brain,
  GitBranch,
  Route,
  Bot,
  MessageSquare,
  Database,
  ChevronRight,
} from "lucide-react";

/**
 * Shows the real RAG pipeline students will build:
 * Ingest → Chunk → Embed → Route → [Vector | Graph | SQL] → Agent → Answer
 */
export default function HeroPipeline() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Desktop: horizontal flow */}
      <div className="hidden sm:flex items-center justify-center gap-1.5">
        <Node icon={<FileText className="w-4 h-4" />} label="Ingest" color="#6366f1" delay={0} />
        <Arrow />
        <Node icon={<Layers className="w-4 h-4" />} label="Chunk" color="#8b5cf6" delay={1} />
        <Arrow />
        <Node icon={<Brain className="w-4 h-4" />} label="Embed" color="#3b82f6" delay={2} />
        <Arrow />
        <Node icon={<Route className="w-4 h-4" />} label="Route" color="#f59e0b" delay={3} />
        <Arrow />

        {/* Retrieval fan-out */}
        <div className="flex flex-col gap-1 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <RetrievalPill icon={<Brain className="w-3 h-3" />} label="Vector" color="#3b82f6" />
          <RetrievalPill icon={<GitBranch className="w-3 h-3" />} label="Graph" color="#10b981" />
          <RetrievalPill icon={<Database className="w-3 h-3" />} label="SQL" color="#0ea5e9" />
        </div>

        <Arrow />
        <Node icon={<Bot className="w-4 h-4" />} label="Agent" color="#ef4444" delay={5} />
        <Arrow />
        <Node icon={<MessageSquare className="w-4 h-4" />} label="Answer" color="#10b981" delay={6} />
      </div>

      {/* Mobile: vertical flow */}
      <div className="sm:hidden grid grid-cols-4 gap-2">
        <Node icon={<FileText className="w-4 h-4" />} label="Ingest" color="#6366f1" delay={0} />
        <Node icon={<Layers className="w-4 h-4" />} label="Chunk" color="#8b5cf6" delay={1} />
        <Node icon={<Brain className="w-4 h-4" />} label="Embed" color="#3b82f6" delay={2} />
        <Node icon={<Route className="w-4 h-4" />} label="Route" color="#f59e0b" delay={3} />
        <RetrievalPill icon={<Brain className="w-3 h-3" />} label="Vector" color="#3b82f6" />
        <RetrievalPill icon={<GitBranch className="w-3 h-3" />} label="Graph" color="#10b981" />
        <RetrievalPill icon={<Database className="w-3 h-3" />} label="SQL" color="#0ea5e9" />
        <Node icon={<Bot className="w-4 h-4" />} label="Agent" color="#ef4444" delay={5} />
      </div>

      {/* Phase labels */}
      <div className="hidden sm:flex items-center justify-between text-xs text-muted mt-4 px-6">
        <span>Ingestion Pipeline</span>
        <span>Multi-Strategy Retrieval</span>
        <span>Agentic Synthesis</span>
      </div>
    </div>
  );
}

function Node({
  icon,
  label,
  color,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="flex flex-col items-center gap-1.5 animate-fade-up"
      style={{ animationDelay: `${delay * 0.12}s` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
        style={{ backgroundColor: color, boxShadow: `0 2px 10px ${color}25` }}
      >
        {icon}
      </div>
      <span className="text-xs font-semibold text-primary">{label}</span>
    </div>
  );
}

function RetrievalPill({
  icon,
  label,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold"
      style={{
        borderColor: `${color}30`,
        backgroundColor: `${color}08`,
        color,
      }}
    >
      {icon}
      {label}
    </div>
  );
}

function Arrow() {
  return <ChevronRight className="w-3.5 h-3.5 text-border shrink-0" />;
}
