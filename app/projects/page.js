import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../lib/projects";

export default function ProjectsPage() {
  return (
    <div className="pt-20 pb-20">
      <h1 className="text-4xl font-bold text-center">My Projects</h1>
      <p className="text-center text-gray-600 mt-2 mb-6">
        Here are some of my recent works.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
