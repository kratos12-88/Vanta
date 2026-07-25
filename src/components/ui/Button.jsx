import { forwardRef } from "react";
import { Link } from "react-router-dom";

const variants = {
  accent: "bg-accent text-[#0A1006] hover:shadow-[0_12px_30px_-10px_rgba(199,243,107,0.45)]",
  primary: "bg-text text-bg hover:shadow-[0_12px_30px_-10px_rgba(244,243,239,0.25)]",
  ghost: "bg-transparent border border-border-strong text-text hover:border-accent hover:text-accent",
};

const sizes = {
  md: "px-6 py-3.5 text-[0.92rem]",
  lg: "px-8 py-4 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-display font-medium tracking-tight whitespace-nowrap transition-all duration-200 ease-out hover:-translate-y-0.5";

const Button = forwardRef(function Button(
  { as, to, href, variant = "accent", size = "md", className = "", children, ...props },
  ref
) {
  const classes = `${base} ${variants[variant] ?? variants.accent} ${sizes[size] ?? sizes.md} ${className}`;

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  const Comp = as || "button";
  return (
    <Comp ref={ref} className={classes} {...props}>
      {children}
    </Comp>
  );
});

export default Button;
