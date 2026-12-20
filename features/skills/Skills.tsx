import { itemReveal, sectionReveal } from "@/components/sectionReveal";
import * as motion from "framer-motion/client";
import { skillGroups } from "./data";

export default function Skills() {
  return (
    <section className="wrap block" id="skills">
      <motion.h2 {...sectionReveal} className="reveal">
        Skills
      </motion.h2>
      <div>
        {skillGroups.map((group, index) => (
          <motion.details
            key={group.category}
            className="reveal"
            {...itemReveal(index)}
          >
            <summary>{group.category.toLowerCase()}</summary>
            <p>{group.items.join(" · ")}</p>
          </motion.details>
        ))}
      </div>
    </section>
  );
}
