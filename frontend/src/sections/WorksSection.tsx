import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Lang, ProjectCategory, ProjectItem } from "@/data/siteConfig";
import { SPRING_LAYOUT } from "@/lib/ease";
import { SectionHeader } from "@/components/MotionPrimitives";

interface WorksSectionProps {
  projects: ProjectItem[];
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_OPTIONS: ProjectCategory[] = [
  "all",
  "platform",
  "web",
  "landing",
];

export function WorksSection({
  projects,
  lang,
  onSelectProject,
}: WorksSectionProps) {
  const prefersReduced = useReducedMotion();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [showAll, setShowAll] = useState(false);

  const labels =
    lang === "id"
      ? {
          step: "LANGKAH 02",
          eyebrow: "Bukti Karya",
          title: "Contoh Website & Aplikasi yang Sudah Jadi",
          subtitle:
            "Semua proyek di bawah benar-benar aktif online sebagai bukti hasil pengerjaan — mulai dari landing page, toko digital, hingga platform transaksi. Klik kartu untuk melihat detail atau memesan yang serupa.",
          searchPlaceholder: "Cari contoh proyek atau stack...",
          empty: "Tidak ada proyek yang cocok dengan pencarian.",
          showAllBtn: `Lihat semua ${projects.length} proyek`,
          showFeaturedBtn: "Tampilkan proyek unggulan saja",
          categories: {
            all: "Semua",
            platform: "Platform",
            web: "Aplikasi Web",
            landing: "Landing",
          },
        }
      : {
          step: "STEP 02",
          eyebrow: "Live Proof",
          title: "Real Websites & Apps Built",
          subtitle:
            "Every project below is live online as proof of work — from landing pages and digital storefronts to full platforms. Click any card for details.",
          searchPlaceholder: "Search project or stack...",
          empty: "No projects match your search.",
          showAllBtn: `Show all ${projects.length} projects`,
          showFeaturedBtn: "Show featured projects only",
          categories: {
            all: "All",
            platform: "Platform",
            web: "Web App",
            landing: "Landing",
          },
        };

  const isFiltering = search.trim().length > 0 || category !== "all";

  const visibleProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = projects.filter((p) => {
      const catOk = category === "all" || p.category === category;
      const textOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.summaryId.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return catOk && textOk;
    });

    if (showAll || isFiltering) return matched;
    return matched.filter((p) => p.featured).slice(0, 6);
  }, [projects, search, category, showAll, isFiltering]);

  return (
    <section id="proyek" className="scroll-mt-24">
      <SectionHeader
        step={labels.step}
        eyebrow={labels.eyebrow}
        title={labels.title}
        subtitle={labels.subtitle}
      />

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={SPRING_LAYOUT}
                    className="absolute inset-0 rounded-md bg-[var(--accent-soft)]"
                  />
                )}
                <span className="relative z-10">{labels.categories[cat]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-xs text-[var(--text-muted)]">
          {labels.empty}
        </div>
      ) : (
        <motion.div
          layout
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.button
                key={project.id}
                layout
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
                }
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={SPRING_LAYOUT}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 text-left backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 hover:border-[var(--text-muted)] hover:bg-[var(--surface-hover)]/85 hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.28)] cursor-pointer"
              >
                <div>
                  {project.image && (
                    <div className="mb-4 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-video w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-eyebrow text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {labels.categories[project.category]}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-[var(--text)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono-eyebrow text-[11px] text-[var(--text-muted)]">
                    {project.domain}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {lang === "id" ? project.summaryId : project.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {!isFiltering && projects.length > 6 && (
        <div className="mt-6 flex justify-start">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <span>{showAll ? labels.showFeaturedBtn : labels.showAllBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
