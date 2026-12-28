import { motion } from "framer-motion";
import { sectionStagger, viewport as motionViewport } from "@/lib/animations";
import TypedSectionLabel from "../TypedSectionLabel.jsx";

/** One section of a case. `id` is the target of the section bar. */
export default function CaseSection({ id, label, children }) {
  return (
    <motion.section
      id={id}
      className="case-section"
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={motionViewport}
    >
      <TypedSectionLabel>{label}</TypedSectionLabel>
      {children}
    </motion.section>
  );
}
