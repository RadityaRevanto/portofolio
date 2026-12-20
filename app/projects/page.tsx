import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Navbar";
import ProjectCatalog from "@/features/projects/ProjectCatalog";

export const metadata = {
  title: "All Projects — Raditya Revanto",
  description:
    "Explore Raditya Revanto’s projects by category, read case studies and visit the live applications.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="wrap catalog" id="projects">
        <Link className="back-home" href="/#projects">
          <ArrowLeft size={17} /> Back to Home
        </Link>
        <ProjectCatalog />
      </main>
    </>
  );
}
