import { sectionReveal } from "@/components/sectionReveal";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { EMAIL, links } from "../contact/data";
import PhotoCard from "./PhotoCard";
import * as motion from "framer-motion/client";

export default function Intro() {
  return (
    <section className="hero wrap" id="home">
      <div>
        <div className="status">Available for work</div>
        <motion.h1 {...sectionReveal}>
          Raditya
          <br />
          Revanto<span>.</span>
        </motion.h1>
        <p>
          <strong>Software Engineer</strong> building web and mobile apps that
          make everyday tasks easier.
        </p>
        <div className="actions">
          <a className="primary" href="#projects">
            View projects <ArrowDown size={18} />
          </a>
          <a href={links[1].href} aria-label="GitHub">
            <Github />
          </a>
          <a href={links[0].href} aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href={"mailto:" + EMAIL} aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>
      <PhotoCard />
    </section>
  );
}
