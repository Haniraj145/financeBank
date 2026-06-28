import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Floating({
  children,
  delay = 0,
  duration = 6,
  y = 16,
  x = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -y, 0], x: [0, x, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}