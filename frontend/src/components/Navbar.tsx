import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import type { BrandInfo, Lang } from "@/data/siteConfig";
import { EASE_OUT, SPRING_LAYOUT, SPRING_PANEL, SPRING_PRESS } from "@/lib/ease";

interface NavbarProps {
  brand: BrandInfo;
  lang: Lang;
  onToggleLang: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  activeNav: string;
  onNavClick: (id: string) => void;
}

export function Navbar({
  brand,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeNav,
  onNavClick,
}: NavbarProps) {
  const prefersReduced = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setElevated(latest > 20);
    if (mobileMenuOpen) {
      setHidden(false);
      return;
    }
    if (latest > 220 && latest > prev + 8) {
      setHidden(true);
    } else if (latest < prev - 6 || latest < 140) {
      setHidden(false);
    }
  });

  const navItems =
    lang === "id"
      ? [
          { id: "home", label: "Beranda" },
          { id: "layanan", label: "Layanan" },
          { id: "proyek", label: "Portofolio" },
          { id: "alur", label: "Alur" },
          { id: "harga", label: "Harga" },
          { id: "order", label: "Order" },
        ]
      : [
          { id: "home", label: "Home" },
          { id: "layanan", label: "Services" },
          { id: "proyek", label: "Portfolio" },
          { id: "alur", label: "Process" },
          { id: "harga", label: "Pricing" },
          { id: "order", label: "Order" },
        ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    if (mq.matches) setMobileMenuOpen(false);
    mq.addEventListener("change", onChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSelectNav = (id: string) => {
    onNavClick(id);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      animate={prefersReduced ? undefined : { y: hidden ? "-115%" : "0%" }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      onFocus={() => setHidden(false)}
      className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div className="mx-auto max-w-5xl">
        {/* iPhone / iOS-style floating rounded-full pill navbar */}
        <div
          className={`flex items-center justify-between gap-2 rounded-full border border-[var(--border)] px-2.5 py-2 backdrop-blur-xl transition-all duration-300 sm:px-3.5 ${
            elevated
              ? "bg-[var(--surface)]/90 shadow-[0_14px_34px_rgba(0,0,0,0.2)]"
              : "bg-[var(--surface)]/75 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
          }`}
        >
          {/* Left: Brand Pill */}
          <a
            href="#home"
            onClick={() => handleSelectNav("home")}
            className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-full pr-2 text-left"
          >
            <img
              src="/logo.jpg"
              alt={brand.name}
              className="h-8 w-8 shrink-0 rounded-full border border-[var(--border)] object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="text-xs font-semibold tracking-tight text-[var(--text)] sm:text-sm">
                {brand.name}
              </span>
              <span className="mt-0.5 font-mono-eyebrow text-[10px] text-[var(--text-muted)]">
                {lang === "id" ? "Jasa Website & App" : "Web & App Studio"}
              </span>
            </span>
          </a>

          {/* Center: Desktop iOS pill nav */}
          <nav
            className="hidden items-center gap-0.5 rounded-full border border-[var(--border)]/70 bg-[var(--bg)]/60 p-1 text-xs md:flex"
            aria-label="Navigasi"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleSelectNav(item.id)}
                  className={`relative rounded-full px-3 py-1.5 font-medium transition-colors ${
                    active
                      ? "text-[#f4f0e7]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="iphone-nav-pill"
                      transition={SPRING_LAYOUT}
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Circular iOS controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              transition={SPRING_PRESS}
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="flex h-8 min-w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 font-mono-eyebrow text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {lang === "id" ? "ID" : "EN"}
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              transition={SPRING_PRESS}
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/85 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </motion.button>

            {/* Mobile menu trigger pill */}
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              transition={SPRING_PRESS}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[#f4f0e7] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile iOS floating popover sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.96 }
              }
              transition={SPRING_PANEL}
              className="mt-2.5 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl md:hidden"
            >
              <nav
                className="grid grid-cols-2 gap-1.5"
                aria-label="Navigasi seluler"
              >
                {navItems.map((item) => {
                  const active = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleSelectNav(item.id)}
                      className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[var(--accent)] text-[#f4f0e7]"
                          : "bg-[var(--bg)]/70 text-[var(--text)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
