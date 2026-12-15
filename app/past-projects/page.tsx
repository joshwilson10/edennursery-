import { WireframePage } from "@/components/wireframe/WireframePage";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { projects } from "@/lib/content/projects";

export const metadata = { title: "Past Projects" };

// Category 1 = scrollable photo gallery. Add photos in lib/content/projects.ts
export default function PastProjectsPage() {
  return (
    <WireframePage title="Past Projects" count={3} boxes={{ 3: 1 }}
      content={{ 1: <ProjectGallery projects={projects} /> }} />
  );
}
