import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_BRAND, type LegalSection } from "@/data/landingData";

interface LegalPageShellProps {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function LegalSectionsList({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <article
          key={section.id}
          id={section.id}
          className="rounded-[20px] border border-[#e4e4e7] bg-white p-6 shadow-[0_6px_20px_rgba(24,24,27,0.03)] sm:p-7"
        >
          <h2 className="text-[19px] font-bold tracking-[-0.2px] text-[#18181b]">
            {section.title}
          </h2>
          <div className="mt-3 flex flex-col gap-3 text-[14px] leading-[1.65] text-[#52525b]">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="ml-5 list-disc space-y-1.5 text-[#3f3f46]">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </>
  );
}

export function LegalPageShell({
  badge,
  title,
  subtitle,
  children,
}: LegalPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#18181b]">
      <Navbar />

      <main className="flex-1 bg-[#f8f9fc]/60 py-14 sm:py-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6851f7] hover:underline"
            >
              <span>←</span>
              <span>Back to {SITE_BRAND.name}</span>
            </Link>
            <span className="text-[12px] font-medium text-[#71717a]">
              Last updated: {SITE_BRAND.lastUpdated}
            </span>
          </div>

          <section className="reference-card mb-8 rounded-[24px] p-6 sm:p-9">
            <span className="pill-accent inline-block rounded-full px-3.5 py-1 text-[11.5px] font-semibold">
              {badge}
            </span>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-0.6px] text-[#18181b] sm:text-[36px]">
              {title}
            </h1>
            <p className="mt-2.5 max-w-[680px] text-[15px] leading-relaxed text-[#52525b]">
              {subtitle}
            </p>
          </section>

          <div className="flex flex-col gap-5">{children}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
