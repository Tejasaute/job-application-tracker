import { MotionConfig as FramerMotionConfig, motion } from "framer-motion";

export function MotionConfig({ children }) {
  return <FramerMotionConfig reducedMotion="user">{children}</FramerMotionConfig>;
}

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({ className = "" }) {
  return <div className={`h-px w-full bg-border ${className}`} />;
}
