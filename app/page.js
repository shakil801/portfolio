import HeroSection from "../components/HeroSection";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../lib/projects";
import ClientReviews from "../components/ClientReviews";

export default function Home() {
  return (
    <div>
      <HeroSection />

      <h2 className="text-3xl font-bold my-6">Featured Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

       <ClientReviews />
    </div>
  );
}