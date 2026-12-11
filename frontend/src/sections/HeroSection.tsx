import { type MouseEvent, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Layers } from "lucide-react";
import type { BrandInfo, Lang } from "@/data/siteConfig";
import { EASE_OUT, SPRING_MOUSE, SPRING_SWAP } from "@/lib/ease";
import { MagneticButton } from "@/components/MotionPrimitives";
import { TechIcon } from "@/components/TechIcon";

interface HeroSectionProps {
  brand: BrandInfo;
  lang: Lang;
  technologies: string[];
  projectCount: number;
}

export function HeroSection({
  brand,
  lang,
  technologies,
  projectCount,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [needIdx, setNeedIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, -10]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, SPRING_MOUSE);
  const springTiltY = useSpring(tiltY, SPRING_MOUSE);

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 4);
    tiltX.set(-py * 3.5);
  };

  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const roles = lang === "id" ? brand.rolesId : brand.rolesEn;
  const needs = lang === "id" ? brand.heroNeedsId : brand.heroNeedsEn;

  useEffect(() => {
    if (prefersReduced) return;
    const t1 = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % roles.length);
    }, 2800);
    const t2 = window.setInterval(() => {
      setNeedIdx((i) => (i + 1) % needs.length);
    }, 2400);
    return () => {
      window.clearInterval(t1);
      window.clearInterval(t2);
    };
  }, [prefersReduced, roles.length, needs.length]);

  const activeRole = roles[roleIdx % roles.length];
  const activeNeed = needs[needIdx % needs.length];

  const copy =
    lang === "id"
      ? {
          statusPill: "Open Order · Estimasi 2–10 Hari",
          headingPrefix: "Jasa pembuatan website & aplikasi untuk",
          bio: `Saya ${brand.name}, Full Stack Developer asal Indonesia. Membantu UMKM, brand, toko digital, sekolah, dan bisnis memiliki website maupun web app custom yang cepat dibuka di HP, desainnya bersih, dan siap pakai — tanpa template pasaran.`,
          orderCta: "Mulai Pesan Sekarang",
          pricingCta: "Lihat Paket & Harga",
          portfolioLink: `Lihat ${projectCount} bukti karya`,
          checks: [
            "Desain custom & minimalis",
            "Responsif di semua HP",
            "Preview live sebelum rilis",
            "Terhubung Telegram / WA",
          ],
          cardFile: "service.ts",
          portfolioVal: `${projectCount} proyek online`,
          journeyTitle: "Alur singkat pemesanan",
          journeySteps: [
            { no: "01", text: "Pilih paket atau ceritakan kebutuhan" },
            { no: "02", text: "Diskusi gratis & pantau link preview live" },
            { no: "03", text: "Revisi pas, rilis ke domain & terima beres" },
          ],
          tech: "Stack Pengembangan",
        }
      : {
          statusPill: "Open Order · 2–10 Days Delivery",
          headingPrefix: "Custom websites & web apps built for",
          bio: `I'm ${brand.name}, a Full Stack Developer from Indonesia. I help businesses, local brands, digital stores, and schools launch fast, mobile-ready, clean-looking websites and custom web apps — built from scratch with modern code.`,
          orderCta: "Start Your Order",
          pricingCta: "View Packages",
          portfolioLink: `Browse ${projectCount} live projects`,
          checks: [
            "Custom minimalist design",
            "Mobile-first & fast",
            "Live preview before launch",
            "Telegram / WA integration",
          ],
          cardFile: "service.ts",
          portfolioVal: `${projectCount} live projects`,
          journeyTitle: "How ordering works",
          journeySteps: [
            { no: "01", text: "Pick a package or share your brief" },
            { no: "02", text: "Free consultation & live preview link" },
            { no: "03", text: "Revisions done, domain & SSL launched" },
          ],
          tech: "Development Stack",
        };

  return (
    <section ref={sectionRef} id="home" className="relative space-y-12">
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute -inset-x-4 -top-8 -z-10 h-[440px] opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 75% at 50% 35%, black 20%, transparent 100%)",
        }}
      />

      <div className="relative grid items-center gap-8 md:grid-cols-[1.35fr_1fr] md:gap-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl"
        />

        <motion.div
          style={prefersReduced ? undefined : { y: copyParallaxY }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-eyebrow text-[11px] text-[var(--text)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {copy.statusPill}
            </span>

            <div className="h-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeRole}
                  initial={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }
                  }
                  transition={SPRING_SWAP}
                  className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--accent)]"
                >
                  {activeRole}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
            className="mt-4 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.1]"
          >
            {copy.headingPrefix}{" "}
            <span className="inline-flex min-w-[160px] items-baseline overflow-hidden align-bottom sm:min-w-[200px]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={activeNeed}
                  initial={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: "65%" }
                  }
                  animate={{ opacity: 1, y: "0%" }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: "-65%" }
                  }
                  transition={SPRING_SWAP}
                  className="text-[var(--accent)]"
                >
                  {activeNeed}
                </motion.span>
              </AnimatePresence>
              <span>.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
          >
            {copy.bio}
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <MagneticButton
              href="#order"
              variant="accent"
              wrapperClassName="w-full sm:w-auto"
              className="w-full sm:w-auto"
            >
              <span>{copy.orderCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton
              href="#harga"
              variant="surface"
              wrapperClassName="w-full sm:w-auto"
              className="w-full sm:w-auto"
            >
              <span>{copy.pricingCta}</span>
            </MagneticButton>

            <a
              href="#proyek"
              className="group inline-flex items-center justify-center gap-1 px-2 py-1.5 text-xs font-medium text-[var(--accent)] hover:underline sm:justify-start"
            >
              <span>{copy.portfolioLink}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.ul
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-muted)] sm:flex sm:flex-wrap sm:gap-x-6"
          >
            {copy.checks.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Studio Flow & Profile Card with subtle desktop tilt & scroll parallax */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: cardParallaxY, perspective: 1000 }
          }
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT }}
        >
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={
              prefersReduced
                ? undefined
                : { rotateX: springTiltX, rotateY: springTiltY }
            }
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 p-5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--text-muted)] sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="font-mono-eyebrow text-[11px] text-[var(--text-muted)]">
                {copy.cardFile}
              </span>
              <Layers className="h-4 w-4 text-[var(--accent)]" />
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <img
                src="/profile.jpg"
                alt={brand.name}
                className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border)] object-cover object-[center_65%]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--text)]">
                  {brand.name}
                </p>
                <p className="font-mono-eyebrow text-[11px] text-[var(--accent)]">
                  {copy.portfolioVal}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {brand.location} · Full Stack Developer
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 p-4">
              <p className="font-mono-eyebrow text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                {copy.journeyTitle}
              </p>
              <ol className="mt-3 space-y-2.5">
                {copy.journeySteps.map((step, i) => (
                  <motion.li
                    key={step.no}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.32 + i * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="flex items-start gap-2.5 text-xs"
                  >
                    <span className="mt-0.5 rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-eyebrow text-[10px] font-semibold text-[var(--accent)]">
                      {step.no}
                    </span>
                    <span className="leading-relaxed text-[var(--text)]">
                      {step.text}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs">
              <a
                href="#alur"
                className="font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                {lang === "id" ? "Detail alur kerja →" : "Full workflow →"}
              </a>
              <a
                href="#order"
                className="font-mono-eyebrow text-[11px] font-semibold text-[var(--accent)] hover:underline"
              >
                {lang === "id" ? "Order sekarang" : "Order now"}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech stack with subtle staggered entrance */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="border-y border-[var(--border)] py-5"
      >
        <p className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
          {copy.tech}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <motion.span
              key={tech}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE_OUT }}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
            >
              <TechIcon name={tech} />
              <span>{tech}</span>
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
