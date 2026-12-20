"use client";

import { sectionReveal } from "@/components/sectionReveal";
import * as motion from "framer-motion/client";
import { useState } from "react";
import { ArrowUp, ArrowUpRight, Copy } from "lucide-react";
import { EMAIL, links } from "./data";

export default function Contact() {
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setMessage("Copied!");
    } catch {
      setMessage("Select the email to copy manually.");
    }
    setTimeout(() => setMessage(""), 3000);
  }
  return (
    <footer id="contact">
      <motion.div className="wrap reveal" {...sectionReveal}>
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="email">
          <a href={"mailto:" + EMAIL}>{EMAIL}</a>
          <button onClick={copyEmail} aria-label="Copy email">
            <Copy size={19} />
          </button>
          <small role="status">{message}</small>
        </div>
        <div className="actions">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
