import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import type { Lang, ProjectItem } from "@/data/siteConfig";
import { SPRING_PANEL } from "@/lib/ease";

interface WorkDetailModalProps {
  project: ProjectItem | null;
  lang: Lang;
  categoryLabel: string;
  onClose: () => void;
  onOrderSimilar: (project: ProjectItem) => void;
}

export function WorkDetailModal({
  project,
  lang,
  categoryLabel,
  onClose,
  onOrderSimilar,
}: WorkDetailModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={SPRING_PANEL}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-eyebrow text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {categoryLabel}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono-eyebrow text-xs text-[var(--text-muted)]">
                  {project.domain}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-md border border-[var(--border)] p-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.image && (
              <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-auto w-full object-contain"
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {lang === "id" ? project.summaryId : project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => {
                  document.body.style.overflow = "";
                  onOrderSimilar(project);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>
                  {lang === "id"
                    ? "Pesan Website Seperti Ini"
                    : "Order Similar Site"}
                </span>
              </button>

              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#f4f0e7] transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{lang === "id" ? "Kunjungi Situs" : "Visit Live Site"}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
    document.body
  );
}
