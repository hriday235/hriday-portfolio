import Hero from "@/components/Hero";
import SkillsMatrix from "@/components/SkillsMatrix";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Certifications from "@/components/Certifications";
import GithubShowcase from "@/components/GithubShowcase";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center sm:items-start bg-background overflow-x-hidden">
      <Hero />
      <SkillsMatrix />
      <ProjectsShowcase />
      <ExperienceTimeline />
      <Certifications />
      <GithubShowcase />
    </main>
  );
}
