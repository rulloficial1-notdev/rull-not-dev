import { type MouseEvent, type ReactNode, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { EASE_OUT, SPRING_LAYOUT, SPRING_MOUSE, SPRING_PRESS } from "@/lib/ease";
import { cn } from "@/lib/utils";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      aria-hidden="true"
    />
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  step,
  eyebrow,
  title,
  subtitle,
}: {
  step?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <Reveal>
      <div className="flex flex-wrap items-center gap-2">
        {step && (
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono-eyebrow text-[10px] font-semibold text-[var(--text-muted)]">
            {step}
          </span>
        )}
        <p className="font-mono-eyebrow text-xs uppercase tracking-widest text-[var(--accent)]">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
        className="mt-5 h-px w-full origin-left bg-[var(--border)]"
        aria-hidden="true"
      />
    </Reveal>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  variant?: "accent" | "ink" | "surface" | "ghost";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  wrapperClassName,
  href,
  onClick,
  type = "button",
  target,
  rel,
  variant = "accent",
  ariaLabel,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_MOUSE);
  const springY = useSpring(y, SPRING_MOUSE);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.12);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyle = cn(
    "inline-flex items-center justify-center gap-2 rounded-md text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer select-none",
    variant === "accent" &&
      "bg-[var(--accent)] px-4 py-2.5 text-[#f4f0e7] hover:opacity-90",
    variant === "ink" &&
      "bg-[var(--text)] px-4 py-2.5 text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[#f4f0e7]",
    variant === "surface" &&
      "border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-medium text-[var(--text)] hover:border-[var(--text-muted)]",
    variant === "ghost" &&
      "border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-medium text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text)]",
    className
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={SPRING_PRESS}
      className={cn("inline-block", wrapperClassName)}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseStyle}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseStyle}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

export function MinimalSurfaceCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={SPRING_LAYOUT}
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-[var(--text-muted)] hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.28)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
