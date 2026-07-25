import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button.jsx";
import { primaryNav, secondaryNav } from "../../data/nav.js";

export default function MobileMenu({ open, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 top-0 z-90 bg-bg lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
        >
          <nav
            aria-label="Mobile"
            className="flex h-full flex-col justify-center gap-2 px-8 pt-20 pb-16"
          >
            {[...primaryNav, ...secondaryNav].map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block py-2.5 font-display text-2xl font-medium ${isActive ? "text-accent" : "text-text"}`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.05 * (primaryNav.length + secondaryNav.length), duration: 0.4 }}
              className="mt-6"
            >
              <Button to="/apply" variant="accent" size="lg" onClick={onClose} className="w-full">
                Apply to VANTA
              </Button>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
