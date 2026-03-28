import { Link } from "react-router-dom";
import { ArrowRight, Pill, Building2, Network } from "lucide-react";
import type { Project } from "../data/projects";

const icons: Record<string, React.ReactNode> = {
  pill: <Pill className="w-6 h-6" />,
  building: <Building2 className="w-6 h-6" />,
  network: <Network className="w-6 h-6" />,
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className="group block no-underline rounded-2xl border-2 p-6 transition-all hover:shadow-xl hover:-translate-y-1"
      style={{
        borderColor: project.colorBorder,
        backgroundColor: project.colorBg,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{ backgroundColor: project.color }}
        >
          {icons[project.icon]}
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80" style={{ color: project.color }}>
          {project.industry}
        </span>
      </div>

      <h3 className="text-xl font-bold text-primary mb-1">{project.name}</h3>
      <p className="text-sm font-medium mb-3" style={{ color: project.color }}>
        {project.tagline}
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-3">
        {project.problemStatement}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.concepts.map((c) => (
          <span key={c.name} className="text-xs px-2 py-1 rounded-md bg-white/60 text-primary font-medium">
            {c.name}
          </span>
        ))}
      </div>

      <div
        className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg bg-white/70 w-fit transition-colors group-hover:bg-white"
        style={{ color: project.color }}
      >
        View Project Details
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
