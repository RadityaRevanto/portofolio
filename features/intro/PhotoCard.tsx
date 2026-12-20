import Image from "next/image";
import * as motion from "framer-motion/client";

export default function PhotoCard() {
  return (
    <div className="portrait">
      <motion.figure
        className="photo-card"
        initial={{ rotate: -4, y: 24 }}
        animate={{ rotate: 5, y: 0 }}
        whileHover={{ rotate: 0, y: -6 }}
        transition={{ type: "spring", stiffness: 140, damping: 16 }}
      >
        <div className="photo-frame">
          <Image
            src="/images/raditya.webp"
            alt="Raditya Revanto"
            fill
            sizes="(max-width: 760px) 72vw, (max-width: 1360px) 32vw, 420px"
            preload
          />
        </div>
        <figcaption>
          Raditya Revanto<span aria-hidden="true">✳</span>
        </figcaption>
      </motion.figure>
    </div>
  );
}
