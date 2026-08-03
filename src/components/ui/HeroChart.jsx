import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// Illustrative EUR/USD structure — points define both the rendered path and
// the values used for the cursor-reactive readout below.
const points = [
  { x: 0, y: 120 },
  { x: 30, y: 110 },
  { x: 60, y: 118 },
  { x: 95, y: 90 },
  { x: 130, y: 100 },
  { x: 165, y: 70 },
  { x: 200, y: 80 },
  { x: 235, y: 55 },
  { x: 270, y: 64 },
  { x: 305, y: 40 },
  { x: 340, y: 50 },
  { x: 400, y: 28 },
];

const VIEW_W = 400;
const VIEW_H = 160;
const PRICE_HIGH = 1.0938; // y = 0
const PRICE_LOW = 1.0812; // y = VIEW_H
const TIME_LABELS = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"];

const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
const areaPath = `${linePath} L${VIEW_W},${VIEW_H} L0,${VIEW_H} Z`;

function priceAt(y) {
  const t = Math.min(1, Math.max(0, y / VIEW_H));
  return (PRICE_HIGH - t * (PRICE_HIGH - PRICE_LOW)).toFixed(4);
}

function yAtX(x) {
  const clamped = Math.min(VIEW_W, Math.max(0, x));
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    if (clamped >= a.x && clamped <= b.x) {
      const t = (clamped - a.x) / (b.x - a.x || 1);
      return a.y + t * (b.y - a.y);
    }
  }
  return points[points.length - 1].y;
}

function timeAt(x) {
  const t = Math.min(1, Math.max(0, x / VIEW_W));
  const idx = Math.min(TIME_LABELS.length - 1, Math.floor(t * TIME_LABELS.length));
  return TIME_LABELS[idx];
}

export default function HeroChart() {
  const shouldReduceMotion = useReducedMotion();
  const svgRef = useRef(null);
  const cardRef = useRef(null);
  const [cursor, setCursor] = useState(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  function handleCardMove(e) {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(py * -6);
  }

  function handleCardLeave() {
    rotateX.set(0);
    rotateY.set(0);
    setCursor(null);
  }

  function handleChartMove(e) {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const ratioX = (e.clientX - rect.left) / rect.width;
    const x = Math.min(VIEW_W, Math.max(0, ratioX * VIEW_W));
    const y = yAtX(x);
    setCursor({ x, y });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleCardMove}
      onMouseLeave={handleCardLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="rounded-2xl border border-border bg-surface p-6 pb-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
    >
      <div className="mb-4 flex items-center justify-between font-display text-xs tracking-[0.1em] text-text-secondary">
        <span>EUR/USD · ILLUSTRATIVE</span>
        <span className="flex items-center gap-2 tabular-nums">
          {cursor ? (
            <>
              <span className="text-text">{priceAt(cursor.y)}</span>
              <span className="text-text-secondary/70">{timeAt(cursor.x)}</span>
            </>
          ) : (
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_4px_var(--color-accent-dim)]"
              aria-hidden="true"
            />
          )}
        </span>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        className="h-[180px] w-full cursor-crosshair overflow-visible"
        role="img"
        aria-label="Illustrative EUR/USD price structure chart. Move your cursor over the chart to read approximate price levels at each point in time."
        onMouseMove={handleChartMove}
        onMouseLeave={() => setCursor(null)}
      >
        <defs>
          <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C7F36B" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C7F36B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="rgba(244,243,239,0.06)" strokeWidth="1">
          <line x1="0" y1="30" x2={VIEW_W} y2="30" />
          <line x1="0" y1="70" x2={VIEW_W} y2="70" />
          <line x1="0" y1="110" x2={VIEW_W} y2="110" />
          <line x1="0" y1="150" x2={VIEW_W} y2="150" />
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
          cx={VIEW_W}
          cy={points[points.length - 1].y}
          r="3.5"
          fill="#C7F36B"
          initial={{ opacity: 0 }}
          animate={{ opacity: cursor ? 0 : 1 }}
          transition={{ delay: shouldReduceMotion ? 0 : 1.6, duration: 0.4 }}
        />

        {cursor && (
          <g pointerEvents="none">
            <line
              x1={cursor.x}
              y1="0"
              x2={cursor.x}
              y2={VIEW_H}
              stroke="rgba(244,243,239,0.14)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle cx={cursor.x} cy={cursor.y} r="4" fill="#080A0D" stroke="#C7F36B" strokeWidth="2" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
