import { ArrowRight, BookOpenCheck, ChartNoAxesCombined, ClipboardCheck, Compass, MessageSquareText, UserRound, type LucideIcon } from "lucide-react";
import { careerRoles } from "../data/roles";
import { navigationItems } from "../utils/navigation";

const iconMap: Record<string, LucideIcon> = {
  pathways: Compass,
  assessment: ClipboardCheck,
  roadmap: BookOpenCheck,
  interviews: MessageSquareText,
  progress: ChartNoAxesCombined,
  profile: UserRound,
};

interface ModulePageProps {
  route: string;
}

export function ModulePage({ route }: ModulePageProps) {
  const item = navigationItems.find((navigationItem) => navigationItem.id === route);
  const title = route === "profile" ? "My profile" : item?.label ?? "Workspace";
  const Icon = iconMap[route as keyof typeof iconMap] ?? Compass;
  const isPathways = route === "pathways";
  const isAvailable = route === "progress";

  return (
    <div className="module-page">
      <div className="module-heading">
        <div className="module-icon"><Icon size={21} /></div>
        <div><p className="panel-kicker">PLACEMENTPILOT WORKSPACE</p><h1>{title}</h1><p>{item?.description ?? "Manage your student profile and career interests."}</p></div>
      </div>
      {isPathways ? (
        <section className="module-role-grid" aria-label="Career pathway options">
          {careerRoles.map((role) => (
            <article className="module-role-card" key={role.id}>
              <span className="role-category">{role.category}</span><h2>{role.title}</h2><p>{role.description}</p>
              <div className="module-skill-preview"><span>SKILLS IN THIS PATHWAY</span><div>{role.skills.slice(0, 3).map((skill) => <i key={skill.name}>{skill.name}</i>)}</div></div>
              <a href="#/assessment" className="panel-link">Explore skill profile <ArrowRight size={14} /></a>
            </article>
          ))}
        </section>
      ) : (
        <section className="module-placeholder panel">
          <div className="placeholder-orb"><Icon size={26} /></div>
          <span className={`module-status ${isAvailable ? "module-status-demo" : ""}`}>{isAvailable ? "SAMPLE VIEW" : "PLANNED MODULE"}</span>
          <h2>{isAvailable ? "Progress overview" : `Your ${title.toLowerCase()} starts here.`}</h2>
          <p>{isAvailable
            ? "The dashboard includes illustrative progress indicators and weekly activity. Connect a student account to make progress tracking personal."
            : "This part of PlacementPilot is planned but not connected yet. No assessments, recommendations, or AI interview practice are running in this demo."}</p>
          <div className="placeholder-actions">
            <a className="button button-primary" href="#/dashboard">Back to overview <ArrowRight size={15} /></a>
            {route !== "pathways" && <a className="button button-quiet" href="#/pathways">Explore pathways <Compass size={15} /></a>}
          </div>
        </section>
      )}
      <p className="module-demo-note">Foundation build · Illustrative interface only · No student information is saved</p>
    </div>
  );
}
