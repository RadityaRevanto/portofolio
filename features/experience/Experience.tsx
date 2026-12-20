import { itemReveal, sectionReveal } from "@/components/sectionReveal";
import * as motion from "framer-motion/client";
import { experiences } from "./data";

export default function Experience() {
  return (
    <section className="wrap block" id="experience">
      <motion.h2 {...sectionReveal} className="reveal">
        Experience
      </motion.h2>
      {experiences.map((job, index) => {
        const firstRole = experiences
          .slice(0, index)
          .reduce(
            (count, entry) =>
              count + ("roles" in entry ? entry.roles.length : 1),
            0,
          );
        const grouped = "roles" in job;
        return (
          <motion.article
            key={job.company}
            className="reveal"
            {...itemReveal(firstRole)}
          >
            <div className="job-period">
              {job.period}
              <small className="capitalize">{job.type.toLowerCase()}</small>
            </div>
            <div>
              <h3>{grouped ? job.company : job.role}</h3>
              {!grouped && <strong>{job.company}</strong>}
              {job.location && (
                <p>
                  {[job.location, job.locationType].filter(Boolean).join(" · ")}
                </p>
              )}
              {grouped ? (
                <ul className="role-timeline">
                  {job.roles.map(({ role, tags }, roleIndex) => (
                    <motion.li
                      key={role}
                      className="reveal"
                      {...itemReveal(firstRole + roleIndex)}
                    >
                      <h4>{role}</h4>
                      {tags && <small>{tags.join(" / ")}</small>}
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <>
                  {job.description && <p>{job.description}</p>}
                  {job.tags && <small>{job.tags.join(" / ")}</small>}
                </>
              )}
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
