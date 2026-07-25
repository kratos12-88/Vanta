import { motion, useReducedMotion } from "framer-motion";

const linePath =
  "M0,120 L30,110 L60,118 L95,90 L130,100 L165,70 L200,80 L235,55 L270,64 L305,40 L340,50 L400,28";
const areaPath = `${linePath} L400,160 L0,160 Z`;

export default function HeroChart() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 pb-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="mb-4 flex items-center justify-between font-display text-xs tracking-[0.1em] text-text-secondary">
        <span>EUR/USD · ILLUSTRATIVE</span>
        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_4px_var(--color-accent-dim)]" aria-hidden="true" />
      </div>
      <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="h-[180px] w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C7F36B" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C7F36B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="rgba(244,243,239,0.06)" strokeWidth="1">
          <line x1="0" y1="30" x2="400" y2="30" />
          <line x1="0" y1="70" x2="400" y2="70" />
          <line x1="0" y1="110" x2="400" y2="110" />
          <line x1="0" y1="150" x2="400" y2="150" />
        </g>
        <motion.path
          d={areaPath}
          fill="url(#heroChartFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: shouldReduceMotion ? 0 : 0.5 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#C7F36B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        />
        <motion.circle
          cx="400"
          cy="28"
          r="3.5"
          fill="#C7F36B"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: shouldReduceMotion ? 0 : 1.6, duration: 0.4 }}
        />
      </svg>
    </div>
  );
}
