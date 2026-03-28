import { Link, useLocation } from "react-router-dom";
import { BookOpen, Award, Shield, Home, Workflow } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-2.5 no-underline">
              <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-heading text-sm">
                RAG Architect <span className="text-accent">Capstone</span>
              </span>
            </Link>
            <div className="flex items-center gap-0.5">
              <NavLink to="/" active={isActive("/")} icon={<Home className="w-3.5 h-3.5" />} label="Home" />
              <NavLink to="/architecture" active={isActive("/architecture")} icon={<Workflow className="w-3.5 h-3.5" />} label="Architecture" />
              <NavLink to="/rubric" active={isActive("/rubric")} icon={<Award className="w-3.5 h-3.5" />} label="Rubric" />
              <NavLink to="/enterprise" active={isActive("/enterprise")} icon={<Shield className="w-3.5 h-3.5" />} label="Enterprise" />
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
      <footer className="border-t border-border py-10 mt-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-muted text-xs">
            RAG Architect Capstone — DataSense AI
          </p>
          <p className="text-muted/50 text-xs mt-1">
            Deadline: 19 April 2026 | admin@datasenseai.co.in
          </p>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ to, active, icon, label }: { to: string; active: boolean; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium no-underline transition-colors ${
        active
          ? "bg-accent/10 text-accent"
          : "text-muted hover:text-heading hover:bg-surface"
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
