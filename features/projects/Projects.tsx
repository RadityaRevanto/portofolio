import { sectionReveal } from "@/components/sectionReveal";
import * as motion from "framer-motion/client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectGrid from "./ProjectGrid";
import { projects } from "./data";

const featured = projects.filter((project) => project.featured).slice(0, 3);

export default function Projects() {
  return (
    <section className="wrap block" id="projects">
      <div className="project-heading">
        <motion.h2 {...sectionReveal} className="reveal">
          Selected projects
          <sup>({String(featured.length).padStart(2, "0")})</sup>
        </motion.h2>
        <Link href="/projects">
          View All Projects <ArrowUpRight size={18} />
        </Link>
      </div>
      <ProjectGrid projects={featured} />
    </section>
  );
}
