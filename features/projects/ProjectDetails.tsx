"use client";

import Image from "next/image";
import { motion, useAnimate, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { useId, useRef } from "react";
import type { Project } from "./data";
import styles from "./ProjectDetails.module.css";

export default function ProjectDetails({ project }: { project: Project }) {
  const [dialog, animate] = useAnimate<HTMLDialogElement>();
  const reduced = useReducedMotion();
  const titleId = useId();
  const closing = useRef(false);

  function open() {
    dialog.current.showModal();
    dialog.current.scrollTo(0, 0);
    if (!reduced) {
      animate(
        dialog.current,
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      );
    }
  }

  async function close() {
    if (closing.current) return;
    closing.current = true;
    if (!reduced) {
      await animate(dialog.current, { opacity: 0, y: 12 }, { duration: 0.16 });
    }
    dialog.current.close();
    dialog.current.style.removeProperty("opacity");
    dialog.current.style.removeProperty("transform");
    closing.current = false;
  }

  return (
    <>
      <motion.button
        type="button"
        className="primary"
        aria-haspopup="dialog"
        aria-label={`View Details for ${project.title}`}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={open}
      >
        View Details <ArrowRight size={17} />
      </motion.button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          void close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) void close();
        }}
      >
        <div>
          <div className={styles.bar}>
            <h2 id={titleId}>{project.title}</h2>
            <button
              type="button"
              aria-label="Close project details"
              onClick={close}
            >
              <X size={21} />
            </button>
          </div>
          <div className={styles.content}>
            <div className={styles.overview}>
              <div>
                <h3>Overview</h3>
                <p>{project.description}</p>
              </div>
              <div>
                <h3>My role</h3>
                <p>{project.role}</p>
              </div>
            </div>
            <Image
              className={styles.screen}
              src={project.image}
              alt={project.imageAlt}
              width={1440}
              height={810}
              sizes="(max-width: 900px) 94vw, 800px"
            />
            <div className={styles.columns}>
              <div>
                <h3>The problem</h3>
                <p>{project.problem}</p>
              </div>
              <div>
                <h3>The solution</h3>
                <p>{project.solution}</p>
              </div>
              <div>
                <h3>Key features</h3>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Tech stack</h3>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={styles.links}>
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a
              className="primary"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
