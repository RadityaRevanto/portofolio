import { itemReveal } from "@/components/sectionReveal";
import Image from "next/image";
import * as motion from "framer-motion/client";
import { ArrowUpRight } from "lucide-react";
import ProjectDetails from "./ProjectDetails";
import type { Project } from "./data";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="gallery">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          className="reveal"
          {...itemReveal(index % 3)}
        >
          <a
            className="preview"
            data-type={project.type}
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={project.image}
              alt={project.title + " demo"}
              width={900}
              height={510}
              sizes="(max-width: 760px) 95vw, (max-width: 1023px) 46vw, 32vw"
            />
          </a>
          <h3>{project.title}</h3>
          <small className="category">{project.category}</small>
          <p>{project.description}</p>
          <small>{project.tags.join(" / ")}</small>
          <div className="actions">
            <ProjectDetails project={project} />
            <motion.a
              className="visit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              aria-label={`Visit ${project.title}`}
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit <ArrowUpRight size={17} />
            </motion.a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
