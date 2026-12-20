"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Header() {
  const onProjects = usePathname() === "/projects";
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX: scrollYProgress }}
      />
      <nav className="wrap">
        <Link href={onProjects ? "/" : "#home"} onClick={() => setOpen(false)}>
          <Image
            src="/rr.svg"
            width={51}
            height={32}
            alt="Raditya Revanto home"
          />
        </Link>
        <div id="links" className={open ? "open" : ""}>
          {["Projects", "Experience", "Skills", "Contact"].map((label) => (
            <Link
              key={label}
              href={
                (onProjects && label !== "Projects" ? "/" : "") +
                "#" +
                label.toLowerCase()
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
        <a
          className="resume"
          href="/documents/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume <ArrowUpRight size={17} />
        </a>
        <button
          aria-expanded={open}
          aria-controls="links"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
