import Reveal from "./Reveal.jsx";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  titleClassName = "",
}) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          className={`font-display font-semibold leading-[1.08] tracking-tight text-text text-[clamp(1.9rem,4.2vw,3.1rem)] ${titleClassName}`}
        >
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-5 text-[clamp(1rem,1.4vw,1.15rem)] text-text-secondary">{description}</p>
      )}
    </Reveal>
  );
}
