import {
  Code2,
  Globe,
  Layout,
  Palette,
  Rocket,
  Server,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import type { Lang, ServiceItem } from "@/data/siteConfig";
import {
  MinimalSurfaceCard,
  Reveal,
  SectionHeader,
} from "@/components/MotionPrimitives";

const SERVICE_ICONS: Record<string, typeof Layout> = {
  landing: Layout,
  store: ShoppingBag,
  platform: Server,
  redesign: Rocket,
};

export function ServicesAndBenefitsSection({
  services,
  lang,
}: {
  services: ServiceItem[];
  lang: Lang;
}) {
  const copy =
    lang === "id"
      ? {
          step: "LANGKAH 01",
          eyebrow: "Layanan",
          title: "Website & Aplikasi yang Bisa Dibuat",
          subtitle:
            "Semua dikerjakan langsung sesuai alur bisnis Anda — bukan sekadar pasang template jadi.",
          whyEyebrow: "Keunggulan Pengerjaan",
          whyItems: [
            {
              icon: Palette,
              title: "Desain Bersih & Custom",
              desc: "Tampilan disesuaikan karakter brand, nyaman dibaca, dan dilengkapi animasi modern.",
            },
            {
              icon: Smartphone,
              title: "Ringan & Rapi di HP",
              desc: "Dioptimalkan untuk layar smartphone karena mayoritas pelanggan mengakses dari HP.",
            },
            {
              icon: Globe,
              title: "Siap Domain & Hosting",
              desc: "Dibantu deploy ke Cloudflare Pages / VPS beserta domain custom dan sertifikat SSL.",
            },
            {
              icon: Code2,
              title: "Kode Modern & Terstruktur",
              desc: "Dibangun dengan TypeScript, React, Tailwind CSS, serta Node.js atau PHP bila perlu.",
            },
          ],
        }
      : {
          step: "STEP 01",
          eyebrow: "Services",
          title: "What I Can Build for You",
          subtitle:
            "Every website and app is tailored to your workflow — built from scratch with clean code.",
          whyEyebrow: "Why Work With Me",
          whyItems: [
            {
              icon: Palette,
              title: "Clean Custom Design",
              desc: "Tailored to your brand identity with legible typography and smooth motion.",
            },
            {
              icon: Smartphone,
              title: "Mobile-First & Fast",
              desc: "Engineered to load quickly and look sharp on any smartphone screen.",
            },
            {
              icon: Globe,
              title: "Domain & Hosting Ready",
              desc: "Includes deployment assistance on Cloudflare Pages or VPS with SSL setup.",
            },
            {
              icon: Code2,
              title: "Modern Full-Stack Code",
              desc: "Built with TypeScript, React, Tailwind CSS, plus Node.js or PHP backends.",
            },
          ],
        };

  return (
    <section id="layanan" className="scroll-mt-24 space-y-8">
      <SectionHeader
        step={copy.step}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((svc, idx) => {
          const Icon = SERVICE_ICONS[svc.id] ?? Code2;
          return (
            <Reveal key={svc.id} delay={idx * 0.05}>
              <MinimalSurfaceCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-eyebrow text-xs font-semibold text-[var(--text-muted)]">
                      {svc.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
                    {lang === "id" ? svc.titleId : svc.titleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {lang === "id" ? svc.descId : svc.descEn}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </MinimalSurfaceCard>
            </Reveal>
          );
        })}
      </div>

      {/* Keunggulan singkat */}
      <Reveal delay={0.1}>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/55 p-5 sm:p-6">
          <p className="font-mono-eyebrow text-[11px] uppercase tracking-widest text-[var(--accent)]">
            {copy.whyEyebrow}
          </p>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whyItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <Icon className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="mt-2.5 text-sm font-semibold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
