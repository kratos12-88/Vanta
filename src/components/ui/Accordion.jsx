import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

export function AccordionItem({ title, subtitle, badge, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`panel-${id}`}
          id={`header-${id}`}
          className="flex w-full items-center justify-between gap-4 py-6 text-left"
        >
          <span className="flex items-start gap-4">
            {badge && (
              <span className="mt-0.5 shrink-0 font-display text-xs tracking-[0.08em] text-accent">{badge}</span>
            )}
            <span>
              <span className="block font-display text-base font-medium text-text sm:text-lg">{title}</span>
              {subtitle && <span className="mt-1 block text-sm text-text-secondary">{subtitle}</span>}
            </span>
          </span>
          <Plus
            size={18}
            className={`shrink-0 text-text-secondary transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <motion.div
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`header-${id}`}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="pb-6 pl-0 pr-8 text-sm leading-relaxed text-text-secondary sm:text-base">{children}</div>
      </motion.div>
    </div>
  );
}

export default function Accordion({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
