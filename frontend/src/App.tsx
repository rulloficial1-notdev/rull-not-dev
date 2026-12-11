import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  defaultSiteConfig,
  type Lang,
  type ProjectItem,
} from "@/data/siteConfig";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { WorkDetailModal } from "@/components/WorkDetailModal";
import { HeroSection } from "@/sections/HeroSection";
import { ServicesAndBenefitsSection } from "@/sections/ServicesAndBenefitsSection";
import { WorksSection } from "@/sections/WorksSection";
import { ProcessAndPricingSection } from "@/sections/ProcessAndPricingSection";
import { AboutAndFaqSection } from "@/sections/AboutAndFaqSection";
import { ContactAndFooterSection } from "@/sections/ContactAndFooterSection";

const OBSERVED_SECTIONS = [
  "home",
  "layanan",
  "proyek",
  "alur",
  "harga",
  "tentang",
  "faq",
  "order",
];

const NAV_SECTION_SET = new Set([
  "home",
  "layanan",
  "proyek",
  "alur",
  "harga",
  "order",
]);

export interface OrderPreset {
  plan: string;
  budgetRange?: string;
  notes?: string;
  nonce: number;
}

export function App() {
  const site = defaultSiteConfig;
  const [splashVisible, setSplashVisible] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
    return true;
  });
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("lang");
      if (saved === "en" || saved === "id") return saved;
    }
    return "id";
  });
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "dark";
  });
  const [activeNav, setActiveNav] = useState("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [orderPreset, setOrderPreset] = useState<OrderPreset | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    setActiveNav("home");

    if (!splashVisible) return;
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      setSplashVisible(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.classList.add("light");
    else root.classList.remove("light");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean) as HTMLElement[];
    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(
              NAV_SECTION_SET.has(entry.target.id) ? entry.target.id : ""
            );
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToOrder = () => {
    document.body.style.overflow = "";
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById("order");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    });
  };

  const handleSelectPreset = (
    preset: Omit<OrderPreset, "nonce">,
    shouldScroll = true
  ) => {
    setOrderPreset({
      ...preset,
      nonce: Date.now(),
    });
    if (shouldScroll) {
      scrollToOrder();
    }
  };

  const handleOrderSimilar = (project: ProjectItem) => {
    setSelectedProject(null);
    const matched =
      project.category === "platform"
        ? "Panel & Web App Custom"
        : project.category === "web"
        ? "Website Usaha & Katalog"
        : "Landing Page";
    handleSelectPreset({
      plan: matched,
      notes:
        lang === "id"
          ? `Referensi mirip proyek ${project.title} (${project.domain}).`
          : `Similar to ${project.title} (${project.domain}).`,
    });
  };

  const categoryLabels =
    lang === "id"
      ? { platform: "Platform", web: "Aplikasi Web", landing: "Landing" }
      : { platform: "Platform", web: "Web App", landing: "Landing" };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <ScrollProgressBar />

        <AnimatePresence>
          {splashVisible && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)]"
            >
              <img
                src="/logo.jpg"
                alt={site.brand.name}
                className="h-12 w-12 animate-pulse motion-reduce:animate-none rounded-xl border border-[var(--accent)] object-cover"
              />
              <p className="mt-3 font-mono-eyebrow text-xs tracking-widest text-[var(--text-muted)]">
                jasa website &amp; app · {site.brand.name}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar
          brand={site.brand}
          lang={lang}
          onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          activeNav={activeNav}
          onNavClick={setActiveNav}
        />

        <main className="mx-auto max-w-7xl space-y-14 px-4 py-6 sm:space-y-20 sm:px-6 sm:py-12 md:py-16">
          <HeroSection
            brand={site.brand}
            lang={lang}
            technologies={site.technologies}
            projectCount={site.projects.length}
          />
          <ServicesAndBenefitsSection services={site.services} lang={lang} />
          <WorksSection
            projects={site.projects}
            lang={lang}
            onSelectProject={setSelectedProject}
          />
          <ProcessAndPricingSection
            plans={site.plans}
            lang={lang}
            onSelectPreset={(preset) => handleSelectPreset(preset, true)}
            mode="workflow"
          />
          <ProcessAndPricingSection
            plans={site.plans}
            lang={lang}
            onSelectPreset={(preset) => handleSelectPreset(preset, true)}
            mode="pricing"
          />
          <AboutAndFaqSection
            brand={site.brand}
            faqs={site.faqs}
            lang={lang}
          />
          <ContactAndFooterSection
            brand={site.brand}
            lang={lang}
            projectCount={site.projects.length}
            orderPreset={orderPreset}
          />
        </main>

        <WorkDetailModal
          project={selectedProject}
          lang={lang}
          categoryLabel={
            selectedProject ? categoryLabels[selectedProject.category] : ""
          }
          onClose={() => setSelectedProject(null)}
          onOrderSimilar={handleOrderSimilar}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
