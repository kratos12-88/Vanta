import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { stories } from "../../data/results.js";

const AUTOPLAY_MS = 7000;

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef(null);

  const go = useCallback((next) => {
    setDirection(next > index || (index === stories.length - 1 && next === 0) ? 1 : -1);
    setIndex(next);
  }, [index]);

  const scrollNext = useCallback(() => go((index + 1) % stories.length), [go, index]);
  const scrollPrev = useCallback(() => go((index - 1 + stories.length) % stories.length), [go, index]);

  useEffect(() => {
    if (paused || shouldReduceMotion) return undefined;
    timerRef.current = window.setInterval(scrollNext, AUTOPLAY_MS);
    return () => window.clearInterval(timerRef.current);
  }, [paused, shouldReduceMotion, scrollNext]);

  const story = stories[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Member testimonials"
        className="relative overflow-hidden rounded-2xl border border-border bg-surface"
      >
        <Quote
          className="pointer-events-none absolute -top-4 right-8 h-20 w-20 text-accent/[0.07]"
          strokeWidth={1}
          aria-hidden="true"
        />

        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.figure
            key={story.name}
            custom={direction}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            drag={shouldReduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) scrollNext();
              else if (info.offset.x > 60) scrollPrev();
            }}
            className="relative flex min-h-[280px] cursor-grab flex-col justify-center px-8 py-10 active:cursor-grabbing sm:px-12 sm:py-14"
          >
            <blockquote className="font-display text-xl font-medium leading-snug text-text sm:text-2xl">
              “{story.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-dim font-display text-sm font-semibold text-accent">
                {story.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <span>
                <span className="block text-sm font-semibold text-text">{story.name}</span>
                <span className="block text-xs text-text-secondary">
                  {story.focus} · {story.tag}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Testimonial slides">
          {stories.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Show testimonial from ${s.name}`}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === i ? "w-6 bg-accent" : "w-1.5 bg-border-strong hover:bg-text-secondary"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
