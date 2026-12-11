import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Plus,
  Send,
  Video,
} from "lucide-react";
import type { BrandInfo, FaqItem, Lang } from "@/data/siteConfig";
import { EASE_OUT, SPRING_GENTLE, SPRING_SNAPPY } from "@/lib/ease";
import {
  MagneticButton,
  MinimalSurfaceCard,
  Reveal,
  SectionHeader,
} from "@/components/MotionPrimitives";

export function AboutAndFaqSection({
  brand,
  faqs,
  lang,
}: {
  brand: BrandInfo;
  faqs: FaqItem[];
  lang: Lang;
}) {
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const copy =
    lang === "id"
      ? {
          aboutEyebrow: "Tentang Developer",
          aboutTitle: `Di Balik Layanan ${brand.name}`,
          p1: "Saya pelajar berusia 17 tahun jurusan Teknik Komputer dan Jaringan (TKJ) asal Indonesia. Di luar belajar soal jaringan dan infrastruktur di sekolah, saya banyak menghabiskan waktu untuk membuat aplikasi web, panel pembayaran, dan bot otomasi.",
          p2: "Awalnya dari rasa penasaran tentang cara kerja website dan sistem transaksi digital, sampai akhirnya saya membangun VexronPay, portal perpustakaan digital sekolah, dan beberapa website untuk komunitas maupun klien. Sekarang saya membuka jasa pembuatan website untuk membantu usaha dan proyek Anda tampil rapi secara online.",
          highlights: [
            { value: "14+", label: "Proyek aktif online" },
            { value: "2–10", label: "Hari estimasi kerja" },
            { value: "100%", label: "Koding dari nol" },
          ],
          connect: "Terhubung Langsung",
          faqEyebrow: "Tanya Jawab",
          faqTitle: "Pertanyaan Umum",
          faqSubtitle:
            "Jawaban cepat seputar proses pembuatan, domain, revisi, hingga sistem pembayaran sebelum Anda memesan.",
          faqBoxTitle: "Masih ada pertanyaan lain?",
          faqBoxDesc:
            "Konsultasi gratis langsung lewat WhatsApp, Telegram, atau Email — tanpa kewajiban order.",
          faqWaCta: "Chat WhatsApp",
          faqTgCta: "Telegram",
          faqMailCta: "Email",
        }
      : {
          aboutEyebrow: "About Developer",
          aboutTitle: `Behind ${brand.name}`,
          p1: "I'm a 17-year-old Computer and Network Engineering (TKJ) student from Indonesia. Alongside studying networking and infrastructure at school, I spend my free time building web apps, payment panels, and automation bots.",
          p2: "It started from curiosity about how websites and payment systems work, which led me to build VexronPay, our school's digital library portal, and several sites for local communities and clients. Now I'm open for website development services to help bring your project online cleanly.",
          highlights: [
            { value: "14+", label: "Live online projects" },
            { value: "2–10", label: "Days typical delivery" },
            { value: "100%", label: "Custom coded" },
          ],
          connect: "Connect Directly",
          faqEyebrow: "FAQ",
          faqTitle: "Common Questions",
          faqSubtitle:
            "Quick answers regarding delivery timeline, domain setup, revisions, and payment flow before ordering.",
          faqBoxTitle: "Have another question?",
          faqBoxDesc:
            "Chat directly via WhatsApp, Telegram, or Email for a free consultation — no commitment required.",
          faqWaCta: "WhatsApp",
          faqTgCta: "Telegram",
          faqMailCta: "Email",
        };

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* TENTANG */}
      <section id="tentang" className="scroll-mt-24">
        <Reveal>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-5 backdrop-blur-md sm:p-8">
            <div className="grid items-stretch gap-8 lg:grid-cols-[280px_1fr]">
              {/* Profile card column */}
              <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <div className="relative flex-1 overflow-hidden">
                  <motion.img
                    src="/profile.jpg"
                    alt={brand.name}
                    initial={prefersReduced ? { opacity: 1 } : { scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.85, ease: EASE_OUT }}
                    className="h-72 w-full object-cover object-[center_65%] lg:h-full"
                  />
                </div>
                <div className="border-t border-[var(--border)] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--text)]">
                      {brand.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-eyebrow text-[10px] text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Open
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{brand.location} · TKJ Student</span>
                  </div>
                </div>
              </div>

              {/* Bio + stats + social column */}
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <p className="font-mono-eyebrow text-xs uppercase tracking-widest text-[var(--accent)]">
                    {copy.aboutEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                    {copy.aboutTitle}
                  </h2>

                  <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    <p>{copy.p1}</p>
                    <p>{copy.p2}</p>
                  </div>
                </div>

                {/* Highlights strip */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {copy.highlights.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.08,
                        ease: EASE_OUT,
                      }}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 p-2.5 sm:p-3.5"
                    >
                      <p className="font-mono-eyebrow text-base font-bold text-[var(--accent)] tabular-nums sm:text-xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-[var(--text-muted)] sm:text-[11px]">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Connect links */}
                <div className="border-t border-[var(--border)] pt-5">
                  <h3 className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                    {copy.connect}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    {brand.whatsappNumber && (
                      <a
                        href={`https://wa.me/${brand.whatsappNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={brand.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={brand.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>Instagram</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={brand.tiktokUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>TikTok</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={brand.telegramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Telegram</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={`mailto:${brand.email}`}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TANYA JAWAB / PERTANYAAN UMUM */}
      <section id="faq" className="scroll-mt-24">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.45fr]">
          {/* Left intro + direct consultation card */}
          <div className="space-y-6">
            <SectionHeader
              eyebrow={copy.faqEyebrow}
              title={copy.faqTitle}
              subtitle={copy.faqSubtitle}
            />

            <Reveal delay={0.08}>
              <MinimalSurfaceCard className="p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {copy.faqBoxTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {copy.faqBoxDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  {brand.whatsappNumber && (
                    <MagneticButton
                      href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
                        `Halo ${brand.name}, saya mau bertanya soal jasa pembuatan website.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      variant="accent"
                      wrapperClassName="w-full sm:w-auto"
                      className="w-full sm:w-auto"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{copy.faqWaCta}</span>
                    </MagneticButton>
                  )}

                  <MagneticButton
                    href={brand.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="ghost"
                    wrapperClassName="w-full sm:w-auto"
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{copy.faqTgCta}</span>
                  </MagneticButton>

                  <MagneticButton
                    href={`mailto:${brand.email}`}
                    variant="ghost"
                    wrapperClassName="w-full sm:w-auto"
                    className="w-full sm:w-auto"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{copy.faqMailCta}</span>
                  </MagneticButton>
                </div>
              </MinimalSurfaceCard>
            </Reveal>
          </div>

          {/* Right FAQ Accordion */}
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const question = lang === "id" ? item.questionId : item.questionEn;
              const answer = lang === "id" ? item.answerId : item.answerEn;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? "border-[var(--accent)] bg-[var(--surface)]"
                        : "border-[var(--border)] bg-[var(--surface)]/70 hover:border-[var(--text-muted)]"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--surface-hover)]/60 sm:gap-4 sm:px-5 sm:py-4 cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-mono-eyebrow text-xs font-semibold tabular-nums ${
                              isOpen
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {num}
                          </span>
                          <span className="text-sm font-semibold text-[var(--text)] sm:text-[15px]">
                            {question}
                          </span>
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={SPRING_SNAPPY}
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isOpen
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[#f4f0e7]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]"
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReduced
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={SPRING_GENTLE}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[var(--border)] bg-[var(--bg)]/50 px-5 pb-4 pt-3.5 sm:pl-12">
                            <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                              {answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
