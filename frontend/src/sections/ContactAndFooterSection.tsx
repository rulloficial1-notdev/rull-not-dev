import { type FormEvent, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Video,
} from "lucide-react";
import {
  type BrandInfo,
  createOrderRedirect,
  type Lang,
} from "@/data/siteConfig";
import type { OrderPreset } from "@/App";
import { MagneticButton, SectionHeader } from "@/components/MotionPrimitives";

interface ContactAndFooterSectionProps {
  brand: BrandInfo;
  lang: Lang;
  projectCount: number;
  orderPreset: OrderPreset | null;
}

type ErrorCode = "required_name" | "required_type" | "required_message";

export function ContactAndFooterSection({
  brand,
  lang,
  projectCount,
  orderPreset,
}: ContactAndFooterSectionProps) {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [contactChannel, setContactChannel] = useState<
    "whatsapp" | "telegram" | "email"
  >("whatsapp");
  const [message, setMessage] = useState("");
  const lastAutoNotesRef = useRef<string>("");

  const [errorCodes, setErrorCodes] = useState<Partial<Record<
    "name" | "projectType" | "message",
    ErrorCode
  >>>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [flashForm, setFlashForm] = useState(false);

  useEffect(() => {
    if (!orderPreset) return;
    setProjectType(orderPreset.plan);
    if (orderPreset.budgetRange) {
      setBudgetRange(orderPreset.budgetRange);
    }
    if (orderPreset.notes) {
      setMessage((prev) => {
        const trimmed = prev.trim();
        if (!trimmed || trimmed === lastAutoNotesRef.current) {
          lastAutoNotesRef.current = orderPreset.notes ?? "";
          return orderPreset.notes ?? "";
        }
        return prev;
      });
    }
    setErrorCodes((prev) => ({ ...prev, projectType: undefined }));
    setFlashForm(true);
    const t = window.setTimeout(() => setFlashForm(false), 1100);
    return () => window.clearTimeout(t);
  }, [orderPreset]);

  const errorText = (code?: ErrorCode) => {
    if (!code) return "";
    if (lang === "id") {
      switch (code) {
        case "required_name":
          return "Mohon isi nama minimal 2 karakter.";
        case "required_type":
          return "Pilih paket atau jenis website.";
        case "required_message":
          return "Ceritakan singkat kebutuhan website Anda.";
      }
    }
    switch (code) {
      case "required_name":
        return "Please enter at least 2 characters.";
      case "required_type":
        return "Please select a package or type.";
      case "required_message":
        return "Please describe your website needs briefly.";
    }
  };

  const copy =
    lang === "id"
      ? {
          step: "LANGKAH 05",
          eyebrow: "Form Pemesanan",
          title: "Mulai Pesan Website atau Aplikasi Anda",
          subtitle:
            "Isi detail singkat di kanan — pesan otomatis tersusun rapi dan langsung mengarah ke WhatsApp, Telegram, atau Email saya.",
          nextTitle: "Setelah Anda kirim pesan:",
          nextSteps: [
            {
              no: "01",
              title: "Pesan terformat otomatis",
              desc: "Data paket, budget, dan kebutuhan Anda langsung terkirim ke WhatsApp / Telegram / Email tanpa perlu mengetik ulang.",
            },
            {
              no: "02",
              title: "Konsultasi & kesepakatan (Gratis)",
              desc: "Kita bahas fitur, estimasi waktu pengerjaan, dan rincian biaya sebelum pengerjaan dimulai.",
            },
            {
              no: "03",
              title: "Pantau link preview live",
              desc: "Selama proses coding, Anda dapat mengecek pratinjau langsung di HP dan meminta revisi hingga pas.",
            },
          ],
          nameLabel: "Nama",
          businessLabel: "Nama usaha / proyek",
          planLabel: "Paket / jenis website",
          budgetLabel: "Kisaran budget",
          refLabel: "Link referensi (opsional)",
          channelLabel: "Kirim pesan via",
          msgLabel: "Cerita singkat kebutuhan",
          submit: "Kirim Pesan Order",
          sending: "Memproses...",
          readyNote: "Pesan siap dikirim — membuka WhatsApp / Telegram / Email...",
          blockedNote:
            "Browser memblokir tab otomatis. Klik tautan di samping untuk lanjut kirim:",
          manualLink: "Buka secara manual",
          footerDesc:
            "Jasa Pembuatan Website & Web App Custom oleh rull.not.dev.",
          navTitle: "Navigasi",
          connectTitle: "Kontak",
          builtWith: "Built with React, Tailwind CSS & Motion",
        }
      : {
          step: "STEP 05",
          eyebrow: "Order Form",
          title: "Start Ordering Your Website or App",
          subtitle:
            "Fill out the quick brief on the right — your message is formatted cleanly and directed straight to my WhatsApp, Telegram, or Email.",
          nextTitle: "What happens after you submit:",
          nextSteps: [
            {
              no: "01",
              title: "Auto-formatted project brief",
              desc: "Your package, budget, and brief open cleanly in WhatsApp, Telegram, or Email with zero re-typing.",
            },
            {
              no: "02",
              title: "Free consultation & scope lock",
              desc: "We align on features, timeline, and final price before any development begins.",
            },
            {
              no: "03",
              title: "Live preview link & revisions",
              desc: "Review progress anytime on a live URL and request revisions before launch.",
            },
          ],
          nameLabel: "Your Name",
          businessLabel: "Business / project name",
          planLabel: "Package / website type",
          budgetLabel: "Budget range",
          refLabel: "Reference URL (optional)",
          channelLabel: "Send via",
          msgLabel: "Project brief",
          submit: "Send Order Brief",
          sending: "Sending...",
          readyNote: "Brief ready — opening WhatsApp / Telegram / Email...",
          blockedNote:
            "Popup blocked by browser. Click the link to continue sending:",
          manualLink: "Open manually",
          footerDesc:
            "Custom Website & Web App Services by rull.not.dev.",
          navTitle: "Navigation",
          connectTitle: "Connect",
          builtWith: "Built with React, Tailwind CSS & Motion",
        };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<"name" | "projectType" | "message", ErrorCode>> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "required_name";
    }
    if (!projectType) {
      nextErrors.projectType = "required_type";
    }
    if (message.trim().length < 5) {
      nextErrors.message = "required_message";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrorCodes(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrorCodes({});
    setSubmitting(true);
    setSubmittedUrl(null);
    setPopupBlocked(false);

    const res = createOrderRedirect(brand, {
      name,
      businessName,
      projectType,
      budgetRange,
      referenceUrl,
      contactChannel,
      message,
    });

    setSubmittedUrl(res.redirectUrl);

    if (contactChannel === "email") {
      window.location.href = res.redirectUrl;
    } else {
      const win = window.open(res.redirectUrl, "_blank", "noopener,noreferrer");
      if (!win) {
        setPopupBlocked(true);
      }
    }

    setSubmitting(false);
  };

  return (
    <>
      <section id="order" className="scroll-mt-24 space-y-8">
        <SectionHeader
          step={copy.step}
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          {/* Left column: What happens next */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-5 sm:p-6">
            <div>
              <p className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--accent)]">
                {copy.nextTitle}
              </p>

              <ol className="mt-4 space-y-4">
                {copy.nextSteps.map((s) => (
                  <li key={s.no} className="flex items-start gap-3">
                    <span className="mt-0.5 rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-eyebrow text-[11px] font-semibold text-[var(--accent)]">
                      {s.no}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">
                        {s.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {s.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 space-y-2 border-t border-[var(--border)] pt-4 text-xs">
              {brand.whatsappNumber && (
                <a
                  href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
                    `Halo ${brand.name}, saya ingin konsultasi jasa pembuatan website.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
                    WhatsApp
                  </span>
                  <span className="font-mono-eyebrow text-[11px] text-[var(--text-muted)]">
                    +62 838 7560 4508
                  </span>
                </a>
              )}

              <a
                href={brand.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Telegram
                </span>
                <span className="font-mono-eyebrow text-[11px] text-[var(--text-muted)]">
                  {brand.telegramHandle}
                </span>
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Email
                </span>
                <span className="font-mono-eyebrow text-[11px] text-[var(--text-muted)]">
                  {brand.email}
                </span>
              </a>
            </div>
          </div>

          {/* Right column: Order form */}
          <motion.form
            key={shakeKey}
            animate={
              shakeKey > 0 && !prefersReduced
                ? { x: [0, -6, 6, -4, 4, 0] }
                : undefined
            }
            transition={{ duration: 0.35 }}
            onSubmit={handleSubmit}
            noValidate
            className={`space-y-4 rounded-xl border bg-[var(--surface)]/85 p-5 backdrop-blur-md transition-colors sm:p-6 ${
              flashForm ? "border-[var(--accent)]" : "border-[var(--border)]"
            }`}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.nameLabel}{" "}
                  <span className="text-[var(--accent)]">*</span>
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrorCodes((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder={lang === "id" ? "Nama Anda" : "Your name"}
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                />
                {errorCodes.name && (
                  <p className="mt-1 text-[11px] text-rose-400">
                    {errorText(errorCodes.name)}
                  </p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.businessLabel}
                </span>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={lang === "id" ? "Opsional" : "Optional"}
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.planLabel}{" "}
                  <span className="text-[var(--accent)]">*</span>
                </span>
                <select
                  value={projectType}
                  onChange={(e) => {
                    setProjectType(e.target.value);
                    setErrorCodes((p) => ({ ...p, projectType: undefined }));
                  }}
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                >
                  <option value="">
                    {lang === "id" ? "Pilih paket" : "Select package"}
                  </option>
                  <option value="Paket Pelajar / Starter">
                    {lang === "id"
                      ? "Paket Pelajar / Starter"
                      : "Student / Starter Pack"}
                  </option>
                  <option value="Landing Page">Landing Page</option>
                  <option value="Website Usaha & Katalog">
                    {lang === "id"
                      ? "Website Usaha & Katalog"
                      : "Business & Catalog Site"}
                  </option>
                  <option value="Panel & Web App Custom">
                    {lang === "id"
                      ? "Panel & Web App Custom"
                      : "Panel & Custom Web App"}
                  </option>
                  <option value="Konsultasi dulu">
                    {lang === "id" ? "Konsultasi dulu" : "Discuss first"}
                  </option>
                </select>
                {errorCodes.projectType && (
                  <p className="mt-1 text-[11px] text-rose-400">
                    {errorText(errorCodes.projectType)}
                  </p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.budgetLabel}
                </span>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                >
                  <option value="">
                    {lang === "id" ? "Pilih kisaran" : "Select range"}
                  </option>
                  <option value="Rp250rb - Rp500rb">Rp250rb – Rp500rb</option>
                  <option value="Rp500rb - Rp1jt">Rp500rb – Rp1jt</option>
                  <option value="Rp1jt - Rp2,5jt">Rp1jt – Rp2,5jt</option>
                  <option value="Di atas Rp2,5jt">&gt; Rp2,5jt</option>
                  <option value="Belum tahu">
                    {lang === "id" ? "Belum tahu" : "Not sure yet"}
                  </option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.refLabel}
                </span>
                <input
                  type="text"
                  value={referenceUrl}
                  onChange={(e) => setReferenceUrl(e.target.value)}
                  placeholder="https://contoh-referensi.com"
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--text)]">
                  {copy.channelLabel}
                </span>
                <select
                  value={contactChannel}
                  onChange={(e) =>
                    setContactChannel(
                      e.target.value as "whatsapp" | "telegram" | "email"
                    )
                  }
                  className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
                >
                  {brand.whatsappNumber && (
                    <option value="whatsapp">
                      WhatsApp (+62 838 7560 4508)
                    </option>
                  )}
                  <option value="telegram">
                    Telegram ({brand.telegramHandle})
                  </option>
                  <option value="email">Email ({brand.email})</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[var(--text)]">
                {copy.msgLabel} <span className="text-[var(--accent)]">*</span>
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setErrorCodes((p) => ({ ...p, message: undefined }));
                }}
                placeholder={
                  lang === "id"
                    ? "Contoh: Saya mau buat website toko digital / landing page usaha seperti portofolio rull.not.dev."
                    : "Example: I need a minimalist online store or landing page."
                }
                className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:py-2 sm:text-xs"
              />
              {errorCodes.message && (
                <p className="mt-1 text-[11px] text-rose-400">
                  {errorText(errorCodes.message)}
                </p>
              )}
            </label>

            {submittedUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{popupBlocked ? copy.blockedNote : copy.readyNote}</span>
                </span>
                <a
                  href={submittedUrl}
                  target={contactChannel === "email" ? undefined : "_blank"}
                  rel={contactChannel === "email" ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
                >
                  <span>{copy.manualLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <div className="pt-1">
              <MagneticButton
                type="submit"
                variant="accent"
                wrapperClassName="w-full"
                className="w-full"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitting ? copy.sending : copy.submit}</span>
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface)]/50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1.2fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.jpg"
                  alt={brand.name}
                  className="h-7 w-7 rounded-md border border-[var(--border)] object-cover"
                />
                <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
                  {brand.name}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                {copy.footerDesc}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{brand.location}</span>
              </div>
            </div>

            <div>
              <p className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                {copy.navTitle}
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a
                    href="#home"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id" ? "Beranda" : "Home"}
                  </a>
                </li>
                <li>
                  <a
                    href="#layanan"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id" ? "Layanan" : "Services"}
                  </a>
                </li>
                <li>
                  <a
                    href="#proyek"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id" ? "Portofolio" : "Portfolio"} ({projectCount})
                  </a>
                </li>
                <li>
                  <a
                    href="#harga"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id" ? "Harga" : "Pricing"}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                {copy.connectTitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {brand.whatsappNumber && (
                  <a
                    href={`https://wa.me/${brand.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
                <a
                  href={brand.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href={brand.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>TikTok</span>
                </a>
                <a
                  href={brand.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Telegram</span>
                </a>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)]">
            <span>
              © {new Date().getFullYear()} {brand.name}
            </span>
            <span className="font-mono-eyebrow text-[11px]">
              {copy.builtWith}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
