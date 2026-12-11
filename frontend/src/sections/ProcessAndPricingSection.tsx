import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Eye,
  RefreshCw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Lang, PricingPlan } from "@/data/siteConfig";
import type { OrderPreset } from "@/App";
import { SPRING_PANEL, SPRING_SWAP } from "@/lib/ease";
import {
  MagneticButton,
  MinimalSurfaceCard,
  Reveal,
  SectionHeader,
} from "@/components/MotionPrimitives";

const WORKFLOW_ID = [
  {
    no: "01",
    title: "Diskusi Kebutuhan",
    desc: "Ceritakan jenis usaha, fitur yang diinginkan, dan referensi desain lewat Telegram atau Email.",
    output: "Ringkasan kebutuhan & saran konsep",
  },
  {
    no: "02",
    title: "Rancangan & Estimasi",
    desc: "Saya susun struktur halaman, estimasi waktu pengerjaan, dan rincian biaya yang disepakati di awal.",
    output: "Timeline & harga transparan",
  },
  {
    no: "03",
    title: "Pengerjaan & Preview Live",
    desc: "Progres bisa langsung Anda cek melalui link pratinjau di HP maupun laptop dan ajukan revisi.",
    output: "Link pratinjau Cloudflare Pages",
  },
  {
    no: "04",
    title: "Rilis & Serah Terima",
    desc: "Website dipasang online ke domain & SSL, beserta akses kode atau panduan pengelolaan.",
    output: "Website aktif + panduan edit",
  },
];

const WORKFLOW_EN = [
  {
    no: "01",
    title: "Discuss Requirements",
    desc: "Share your business goals, required features, and design references via Telegram or Email.",
    output: "Scope summary & layout direction",
  },
  {
    no: "02",
    title: "Scope & Proposal",
    desc: "I outline the page structure, delivery timeline, and transparent pricing upfront.",
    output: "Clear timeline & fixed quote",
  },
  {
    no: "03",
    title: "Build & Live Preview",
    desc: "Track real progress on a live preview URL from mobile or desktop and request revisions.",
    output: "Live Cloudflare Pages preview",
  },
  {
    no: "04",
    title: "Launch & Handover",
    desc: "Deployed live with custom domain & SSL, complete with source access and basic guide.",
    output: "Live site + handover guide",
  },
];

const BASE_ESTIMATES = [
  {
    id: "Paket Pelajar / Starter",
    labelId: "Paket Pelajar / Starter",
    labelEn: "Student / Starter Pack",
    base: 250,
  },
  { id: "Landing Page", labelId: "Landing Page", labelEn: "Landing Page", base: 500 },
  {
    id: "Website Usaha & Katalog",
    labelId: "Website Usaha & Katalog",
    labelEn: "Business & Catalog Site",
    base: 1200,
  },
  {
    id: "Panel & Web App Custom",
    labelId: "Panel & Web App Custom",
    labelEn: "Panel & Custom Web App",
    base: 2500,
  },
];

const ADDONS = [
  { id: "domain", labelId: "Setup Domain & DNS", labelEn: "Domain & DNS Setup", add: 150 },
  { id: "bilingual", labelId: "Multi-Bahasa (ID/EN)", labelEn: "Bilingual (ID/EN)", add: 250 },
  { id: "api", labelId: "Backend API / Bot", labelEn: "Backend API / Bot", add: 500 },
];

export function ProcessAndPricingSection({
  plans,
  lang,
  onSelectPreset,
  mode = "pricing",
}: {
  plans: PricingPlan[];
  lang: Lang;
  onSelectPreset: (preset: Omit<OrderPreset, "nonce">) => void;
  mode?: "pricing" | "workflow";
}) {
  const prefersReduced = useReducedMotion();
  const wfRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wfRef,
    offset: ["start 85%", "end 60%"],
  });
  const lineScale = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 180,
    damping: 28,
  });

  const [estBase, setEstBase] = useState(BASE_ESTIMATES[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [previewPlan, setPreviewPlan] = useState<PricingPlan | null>(null);
  const [modalTab, setModalTab] = useState<"detail" | "layout">("detail");

  useEffect(() => {
    if (!previewPlan) return;
    setModalTab("detail");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewPlan(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewPlan]);

  if (mode === "workflow") {
    const steps = lang === "id" ? WORKFLOW_ID : WORKFLOW_EN;
    const wfCopy =
      lang === "id"
        ? {
            step: "LANGKAH 03",
            eyebrow: "Alur Pengerjaan",
            title: "Empat Langkah Sampai Website Online",
            subtitle:
              "Biar Anda tahu persis alurnya dari awal pesan sampai website siap dipakai pelanggan.",
            outputLabel: "Hasil:",
          }
        : {
            step: "STEP 03",
            eyebrow: "Workflow",
            title: "Four Steps From Brief to Launch",
            subtitle:
              "Clear end-to-end flow from initial consultation until your website goes live.",
            outputLabel: "Deliverable:",
          };

    return (
      <section id="alur" ref={wfRef} className="scroll-mt-24">
        <SectionHeader
          step={wfCopy.step}
          eyebrow={wfCopy.eyebrow}
          title={wfCopy.title}
          subtitle={wfCopy.subtitle}
        />

        <div className="mt-7 hidden h-[2px] w-full bg-[var(--border)] lg:block">
          <motion.div
            style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScale }}
            className="h-full origin-left bg-[var(--accent)]"
          />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <Reveal key={step.no} delay={idx * 0.05}>
              <MinimalSurfaceCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-eyebrow text-xs font-semibold text-[var(--accent)]">
                      {step.no}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-[var(--text-muted)] lg:block" />
                    )}
                  </div>
                  <h3 className="mt-3.5 text-sm font-semibold text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3 font-mono-eyebrow text-[10px] text-[var(--text-muted)]">
                  <span className="text-[var(--accent)]">{wfCopy.outputLabel}</span>{" "}
                  {step.output}
                </div>
              </MinimalSurfaceCard>
            </Reveal>
          ))}
        </div>
      </section>
    );
  }

  const copy =
    lang === "id"
      ? {
          step: "LANGKAH 04",
          eyebrow: "Paket & Harga",
          title: "Biaya Pembuatan Website & Aplikasi",
          subtitle:
            "Semua rincian fitur ditulis jelas agar Anda tahu dapat apa saja. Klik \"Preview Deskripsi\" di tiap paket untuk membaca penjelasan lengkapnya.",
          getHeading: "Yang Anda dapatkan:",
          previewBtn: "Preview Deskripsi",
          cta: "Pesan Paket Ini",
          note: "Belum termasuk pembelian domain (.com / .my.id / .store) bila dibutuhkan. Untuk website statis, hosting di Cloudflare Pages gratis.",
          estTitle: "Simulasi Estimasi Cepat",
          estSub: "Pilih jenis paket + fitur tambahan untuk melihat gambaran biaya awal:",
          estTotalLabel: "Perkiraan mulai dari",
          estAction: "Gunakan Estimasi Ini",
          modalIdeal: "Cocok untuk:",
          modalDelivery: "Estimasi pengerjaan",
          modalRevisions: "Revisi",
          modalIncluded: "Penjelasan Detail Yang Anda Dapatkan",
          modalOrderCta: "Pilih & Pesan Paket Ini",
        }
      : {
          step: "STEP 04",
          eyebrow: "Pricing",
          title: "Website & App Packages",
          subtitle:
            "Every deliverable is spelled out clearly so you know exactly what you get. Click \"Preview Details\" on any plan to inspect the full breakdown.",
          getHeading: "What you get:",
          previewBtn: "Preview Details",
          cta: "Order This Package",
          note: "Custom domain registration (.com / .my.id / .store) is optional. Static frontends can be hosted free on Cloudflare Pages.",
          estTitle: "Quick Scope Estimator",
          estSub: "Select a base package and optional add-ons:",
          estTotalLabel: "Estimated starting at",
          estAction: "Apply to Order Form",
          modalIdeal: "Best suited for:",
          modalDelivery: "Estimated delivery",
          modalRevisions: "Revisions",
          modalIncluded: "Detailed Breakdown of Deliverables",
          modalOrderCta: "Select & Order This Package",
        };

  const baseCost = BASE_ESTIMATES.find((b) => b.id === estBase)?.base ?? 1200;
  const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.add,
    0
  );
  const totalK = baseCost + addonsCost;
  const formattedTotal =
    totalK >= 1000
      ? `Rp${(totalK / 1000).toLocaleString("id-ID", {
          maximumFractionDigits: 2,
        })}jt`
      : `Rp${totalK}rb`;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const studentPlan = plans.find((p) => p.id === "paket-pelajar");
  const mainPlans = plans.filter((p) => p.id !== "paket-pelajar");

  return (
    <section id="harga" className="scroll-mt-24 space-y-8">
      <SectionHeader
        step={copy.step}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      {/* Paket Khusus Dana Pelajar di atas ketiga paket utama */}
      {studentPlan && (
        <Reveal>
          <MinimalSurfaceCard className="p-5 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1.25fr_auto] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {lang === "id" ? studentPlan.nameId : studentPlan.nameEn}
                  </h3>
                  {(lang === "id" ? studentPlan.badgeId : studentPlan.badgeEn) && (
                    <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-eyebrow text-[10px] font-semibold uppercase text-[var(--accent)]">
                      {lang === "id" ? studentPlan.badgeId : studentPlan.badgeEn}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {lang === "id" ? studentPlan.descId : studentPlan.descEn}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <div>
                    <span className="font-mono-eyebrow text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {lang === "id" ? studentPlan.unitId : studentPlan.unitEn}
                    </span>
                    <p className="text-2xl font-bold text-[var(--text)] tabular-nums sm:text-3xl">
                      {studentPlan.price}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 font-mono-eyebrow text-[10px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[var(--accent)]" />
                      {lang === "id"
                        ? studentPlan.deliveryId
                        : studentPlan.deliveryEn}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <RefreshCw className="h-3 w-3 text-[var(--accent)]" />
                      {lang === "id"
                        ? studentPlan.revisionsId
                        : studentPlan.revisionsEn}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="font-mono-eyebrow text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  {copy.getHeading}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {(lang === "id"
                    ? studentPlan.featuresId
                    : studentPlan.featuresEn
                  ).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:w-[210px] lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => setPreviewPlan(studentPlan)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                  <span>{copy.previewBtn}</span>
                </button>
                <MagneticButton
                  type="button"
                  onClick={() =>
                    onSelectPreset({
                      plan: studentPlan.nameId,
                      budgetRange: "Rp250rb - Rp500rb",
                    })
                  }
                  variant="accent"
                  wrapperClassName="w-full"
                  className="w-full"
                >
                  <span>{copy.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </MagneticButton>
              </div>
            </div>
          </MinimalSurfaceCard>
        </Reveal>
      )}

      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        {mainPlans.map((plan, idx) => {
          const name = lang === "id" ? plan.nameId : plan.nameEn;
          const desc = lang === "id" ? plan.descId : plan.descEn;
          const unit = lang === "id" ? plan.unitId : plan.unitEn;
          const badge = lang === "id" ? plan.badgeId : plan.badgeEn;
          const delivery = lang === "id" ? plan.deliveryId : plan.deliveryEn;
          const revisions = lang === "id" ? plan.revisionsId : plan.revisionsEn;
          const features = lang === "id" ? plan.featuresId : plan.featuresEn;

          return (
            <Reveal key={plan.id} delay={idx * 0.05} className="h-full">
              <MinimalSurfaceCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {name}
                    </h3>
                    {badge && (
                      <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-eyebrow text-[10px] font-semibold uppercase text-[var(--accent)]">
                        {badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {desc}
                  </p>

                  <div className="mt-5 border-y border-[var(--border)] py-4">
                    <span className="font-mono-eyebrow text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {unit}
                    </span>
                    <p className="mt-0.5 text-2xl font-bold text-[var(--text)] tabular-nums sm:text-3xl">
                      {plan.price}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-3 font-mono-eyebrow text-[10px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[var(--accent)]" />
                        {delivery}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <RefreshCw className="h-3 w-3 text-[var(--accent)]" />
                        {revisions}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 font-mono-eyebrow text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    {copy.getHeading}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPreviewPlan(plan)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="truncate">{copy.previewBtn}</span>
                  </button>

                  <MagneticButton
                    type="button"
                    onClick={() => {
                      const budgetMap: Record<string, string> = {
                        "landing-page": "Rp500rb - Rp1jt",
                        "website-usaha": "Rp1jt - Rp2,5jt",
                        "panel-webapp": "Di atas Rp2,5jt",
                      };
                      onSelectPreset({
                        plan: plan.nameId,
                        budgetRange: budgetMap[plan.id],
                      });
                    }}
                    variant="accent"
                    wrapperClassName="w-full"
                    className="w-full px-3"
                  >
                    <span className="truncate">{copy.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </MagneticButton>
                </div>
              </MinimalSurfaceCard>
            </Reveal>
          );
        })}
      </div>

      {/* Interactive Scope Estimator */}
      <Reveal delay={0.08}>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[var(--accent)]" />
                <h3 className="text-sm font-semibold text-[var(--text)]">
                  {copy.estTitle}
                </h3>
              </div>
              <p className="text-xs text-[var(--text-muted)]">{copy.estSub}</p>

              <div className="flex flex-wrap gap-2">
                {BASE_ESTIMATES.map((b) => {
                  const active = estBase === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setEstBase(b.id)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      {lang === "id" ? b.labelId : b.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      <Check
                        className={`h-3 w-3 ${
                          active ? "opacity-100" : "opacity-30"
                        }`}
                      />
                      <span>
                        + {lang === "id" ? addon.labelId : addon.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col items-start justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 lg:w-auto lg:min-w-[240px]">
              <div>
                <p className="font-mono-eyebrow text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.estTotalLabel}
                </p>
                <div className="mt-1 h-8 overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={formattedTotal}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: -12 }
                      }
                      transition={SPRING_SWAP}
                      className="text-2xl font-bold text-[var(--accent)] tabular-nums"
                    >
                      {formattedTotal}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <MagneticButton
                type="button"
                variant="accent"
                wrapperClassName="w-full"
                className="w-full"
                onClick={() => {
                  const chosenAddonLabels = ADDONS.filter((a) =>
                    selectedAddons.includes(a.id)
                  ).map((a) => (lang === "id" ? a.labelId : a.labelEn));

                  const mappedBudget =
                    totalK <= 500
                      ? "Rp250rb - Rp500rb"
                      : totalK <= 1000
                      ? "Rp500rb - Rp1jt"
                      : totalK <= 2500
                      ? "Rp1jt - Rp2,5jt"
                      : "Di atas Rp2,5jt";

                  const notes =
                    lang === "id"
                      ? `Estimasi kalkulator: ${estBase}${
                          chosenAddonLabels.length
                            ? ` + ${chosenAddonLabels.join(", ")}`
                            : ""
                        } (mulai ${formattedTotal}).`
                      : `Estimator selection: ${estBase}${
                          chosenAddonLabels.length
                            ? ` + ${chosenAddonLabels.join(", ")}`
                            : ""
                        } (from ${formattedTotal}).`;

                  onSelectPreset({
                    plan: estBase,
                    budgetRange: mappedBudget,
                    notes,
                  });
                }}
              >
                <span>{copy.estAction}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="text-xs text-[var(--text-muted)]">{copy.note}</p>
      </Reveal>

      {/* Plan Description Preview Modal (rendered in body portal for full readability) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {previewPlan && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setPreviewPlan(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-labelledby="plan-preview-title"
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
                  className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] shadow-2xl"
                >
                  {/* Sticky Header */}
                  <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)]/70 px-6 py-4 sm:px-7">
                    <div>
                      <span className="inline-block rounded bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-eyebrow text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {lang === "id" ? previewPlan.unitId : previewPlan.unitEn}{" "}
                        {previewPlan.price}
                      </span>
                      <h3
                        id="plan-preview-title"
                        className="mt-1.5 text-xl font-bold text-[var(--text)]"
                      >
                        {lang === "id" ? previewPlan.nameId : previewPlan.nameEn}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                        {lang === "id" ? previewPlan.descId : previewPlan.descEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewPlan(null)}
                      aria-label="Tutup preview"
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] p-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Mobile Tab Switch (Desktop shows both columns side-by-side) */}
                  <div className="shrink-0 border-b border-[var(--border)] px-6 py-3 md:hidden">
                    <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
                      <button
                        type="button"
                        onClick={() => setModalTab("detail")}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          modalTab === "detail"
                            ? "bg-[var(--accent)] text-[#f4f0e7]"
                            : "text-[var(--text-muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {lang === "id" ? "Detail & Benefit" : "Details & Benefits"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalTab("layout")}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          modalTab === "layout"
                            ? "bg-[var(--accent)] text-[#f4f0e7]"
                            : "text-[var(--text-muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {lang === "id"
                          ? "Struktur Halaman"
                          : "Page Structure"}
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Body — 2 Columns on Desktop */}
                  <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-7">
                    <div className="grid gap-6 md:grid-cols-[0.95fr_1.25fr]">
                      {/* Left Column: Meta + Page Structure */}
                      <div
                        className={`space-y-4 ${
                          modalTab === "layout" ? "block" : "block"
                        }`}
                      >
                        <div
                          className={`grid gap-3 sm:grid-cols-2 md:grid-cols-2 ${
                            modalTab === "layout" ? "hidden md:grid" : "grid"
                          }`}
                        >
                          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                            <p className="font-mono-eyebrow text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                              {copy.modalDelivery}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[var(--text)]">
                              {lang === "id"
                                ? previewPlan.deliveryId
                                : previewPlan.deliveryEn}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                            <p className="font-mono-eyebrow text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                              {copy.modalRevisions}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[var(--text)]">
                              {lang === "id"
                                ? previewPlan.revisionsId
                                : previewPlan.revisionsEn}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 ${
                            modalTab === "layout" ? "hidden md:block" : "block"
                          }`}
                        >
                          <p className="font-mono-eyebrow text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                            {copy.modalIdeal}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">
                            {lang === "id"
                              ? previewPlan.idealForId
                              : previewPlan.idealForEn}
                          </p>
                        </div>

                        {/* Page Structure (always visible on desktop, tab-controlled on mobile) */}
                        <div
                          className={`space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 ${
                            modalTab === "layout" ? "block" : "hidden md:block"
                          }`}
                        >
                          <p className="font-mono-eyebrow text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                            {lang === "id"
                              ? "Contoh Struktur Halaman"
                              : "Page Structure Preview"}
                          </p>
                          <div className="space-y-2">
                            {(lang === "id"
                              ? previewPlan.pageStructureId
                              : previewPlan.pageStructureEn
                            ).map((block) => (
                              <div
                                key={block}
                                className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs font-medium leading-snug text-[var(--text)]"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                                <span>{block}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Detailed Deliverables */}
                      <div
                        className={`space-y-3 ${
                          modalTab === "detail" ? "block" : "hidden md:block"
                        }`}
                      >
                        <p className="font-mono-eyebrow text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          {copy.modalIncluded}
                        </p>
                        {previewPlan.details.map((item, i) => (
                          <div
                            key={item.titleId}
                            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-eyebrow text-[11px] font-semibold text-[var(--accent)]">
                                0{i + 1}
                              </span>
                              <h4 className="text-sm font-semibold text-[var(--text)]">
                                {lang === "id" ? item.titleId : item.titleEn}
                              </h4>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                              {lang === "id" ? item.descId : item.descEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Footer — always visible without scrolling */}
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border)] bg-[var(--surface)]/70 px-6 py-4 sm:px-7">
                    <button
                      type="button"
                      onClick={() => setPreviewPlan(null)}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] cursor-pointer"
                    >
                      {lang === "id" ? "Tutup" : "Close"}
                    </button>
                    <MagneticButton
                      type="button"
                      variant="accent"
                      className="w-full sm:w-auto"
                      onClick={() => {
                        const budgetMap: Record<string, string> = {
                          "paket-pelajar": "Rp250rb - Rp500rb",
                          "landing-page": "Rp500rb - Rp1jt",
                          "website-usaha": "Rp1jt - Rp2,5jt",
                          "panel-webapp": "Di atas Rp2,5jt",
                        };
                        const chosenPlan = previewPlan;
                        document.body.style.overflow = "";
                        setPreviewPlan(null);
                        onSelectPreset({
                          plan: chosenPlan.nameId,
                          budgetRange: budgetMap[chosenPlan.id],
                        });
                      }}
                    >
                      <span>{copy.modalOrderCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
