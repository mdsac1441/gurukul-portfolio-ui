import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  BookOpenIcon,
  ClipboardCheckIcon,
  GlobeIcon,
  PlayIcon,
  VideoIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { ReferenceCard } from "@/components/ReferenceCard";
import {
  APP_PREVIEW_DATA,
  APP_PROMO_DATA,
  BATCHES_AND_TOPPERS,
  EDUCATORS_SECTION,
  HERO_DATA,
  SITE_BRAND,
  type FeatureIconKey,
} from "@/data/landingData";

function renderFeatureIcon(icon: FeatureIconKey) {
  switch (icon) {
    case "video":
      return <VideoIcon className="h-4 w-4 shrink-0 text-[#6851f7]" />;
    case "book":
      return <BookOpenIcon className="h-4 w-4 shrink-0 text-[#6851f7]" />;
    case "test":
      return <ClipboardCheckIcon className="h-4 w-4 shrink-0 text-[#6851f7]" />;
  }
}

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white text-[#18181b]">
      <Navbar />

      <main className="flex-1">
        {/* HERO + APP PREVIEW */}
        <section className="border-b border-[#e4e4e7] bg-white">
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 py-11 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-11 lg:px-12 lg:py-14">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ddd6fe] bg-[#ece8ff] px-3.5 py-1.5 text-[12px] font-semibold text-[#5038e0]">
                <span aria-hidden="true">✦</span>
                <span>{HERO_DATA.eyebrow}</span>
              </div>

              <h1 className="mb-4 text-[32px] font-extrabold leading-[1.16] tracking-[-0.9px] text-[#18181b] sm:text-[42px]">
                {HERO_DATA.headingPrefix}{" "}
                <span className="text-[#6851f7]">
                  {HERO_DATA.headingHighlight}
                </span>{" "}
                {HERO_DATA.headingSuffix}
              </h1>

              <p className="mb-6 max-w-[540px] text-[15px] leading-[1.65] text-[#52525b] sm:text-[15.5px]">
                {HERO_DATA.description}
              </p>

              <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={SITE_BRAND.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-gradient inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(104,81,247,0.28)] transition-opacity hover:opacity-95"
                >
                  <PlayIcon className="h-3.5 w-3.5" />
                  <span>{HERO_DATA.primaryCtaLabel}</span>
                </a>

                <Link
                  href="/#educators"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#e4e4e7] bg-[#f8f9fc] px-5 py-3.5 text-[14px] font-semibold text-[#18181b] transition-colors hover:border-[#6851f7] hover:text-[#6851f7]"
                >
                  <span>{HERO_DATA.secondaryCtaLabel}</span>
                  <span aria-hidden="true">↓</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-[#e4e4e7] pt-5 sm:flex sm:gap-8">
                {HERO_DATA.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[19px] font-extrabold text-[#18181b] sm:text-[22px]">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[#71717a] sm:text-[12px]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* App Preview Card */}
            <div
              id="app-features"
              className="reference-card flex flex-col gap-3 rounded-[24px] p-5"
            >
              <div className="brand-gradient flex items-center justify-between rounded-[16px] px-4 py-3.5 text-white">
                <div>
                  <div className="text-[11px] font-semibold tracking-wide opacity-90">
                    {APP_PREVIEW_DATA.appLabel}
                  </div>
                  <div className="text-[15px] font-bold">
                    {APP_PREVIEW_DATA.batchTitle}
                  </div>
                </div>
                <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold">
                  {APP_PREVIEW_DATA.liveBadge}
                </span>
              </div>

              {APP_PREVIEW_DATA.features.map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-[#e4e4e7] bg-white px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#18181b]">
                      {renderFeatureIcon(feat.icon)}
                      <span>{feat.title}</span>
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[#52525b]">
                      {feat.subtitle}
                    </div>
                  </div>
                  <span
                    className={`${
                      feat.badgeVariant === "accent"
                        ? "pill-accent"
                        : "pill-muted"
                    } shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold`}
                  >
                    {feat.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 EDUCATORS SECTION */}
        <section
          id="educators"
          className="border-b border-[#e4e4e7] bg-[#f8f9fc] py-12"
        >
          <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-[24px] font-extrabold tracking-[-0.4px] text-[#18181b] sm:text-[26px]">
                  {EDUCATORS_SECTION.title}
                </h2>
                <p className="mt-1 text-[14px] text-[#52525b]">
                  {EDUCATORS_SECTION.subtitle}
                </p>
              </div>
              <span className="pill-accent shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold">
                {EDUCATORS_SECTION.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {EDUCATORS_SECTION.educators.map((teacher) => (
                <ReferenceCard
                  key={teacher.id}
                  pills={[
                    { label: teacher.experience, variant: "muted" },
                    { label: teacher.role, variant: "accent" },
                  ]}
                  circleText={teacher.initials}
                  title={teacher.name}
                  description={teacher.bio}
                />
              ))}
            </div>
          </div>
        </section>

        {/* POPULAR BATCHES & BOARD TOPPERS */}
        <section id="batches" className="bg-white py-16 sm:py-20">
          <div className="mx-auto flex max-w-[1160px] flex-col gap-8 px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-[24px] font-extrabold tracking-[-0.4px] text-[#18181b] sm:text-[26px]">
                  {BATCHES_AND_TOPPERS.title}
                </h2>
                <p className="mt-1 text-[14px] text-[#52525b]">
                  {BATCHES_AND_TOPPERS.subtitle}
                </p>
              </div>
              <span className="pill-accent inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold">
                <GlobeIcon className="h-3.5 w-3.5" />
                <span>{BATCHES_AND_TOPPERS.languagesLabel}</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {BATCHES_AND_TOPPERS.resources.map((resource) => (
                <span
                  key={resource}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-[#f8f9fc] px-3.5 py-1.5 text-[12px] font-semibold text-[#3f3f46]"
                >
                  <BookOpenIcon className="h-3.5 w-3.5 text-[#6851f7]" />
                  <span>{resource}</span>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {BATCHES_AND_TOPPERS.batches.map((batch) => (
                <ReferenceCard
                  key={batch.id}
                  pills={[
                    { label: batch.boardTag, variant: "muted" },
                    { label: batch.priceTag, variant: "accent" },
                  ]}
                  circleText={batch.circleLabel}
                  title={batch.title}
                  description={batch.description}
                />
              ))}
            </div>

            <div
              id="results"
              className="grid grid-cols-1 gap-[18px] md:grid-cols-3"
            >
              {BATCHES_AND_TOPPERS.toppers.map((topper) => (
                <ReferenceCard
                  key={topper.id}
                  pills={[
                    { label: topper.scoreBadge, variant: "accent" },
                    { label: topper.classTag, variant: "muted" },
                  ]}
                  circleText={topper.initials}
                  title={topper.name}
                  description={topper.quote}
                  showChevron={false}
                  compact
                />
              ))}
            </div>
          </div>
        </section>

        {/* GET THE GURUKUL LEARNING APP PROMO STRIP */}
        <section id="download-app" className="bg-white pb-16 pt-4 sm:pb-20 sm:pt-6">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
            <div className="reference-card flex flex-col justify-between gap-7 rounded-[24px] p-7 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:gap-8">
              <div>
                <span className="pill-accent inline-block rounded-full px-3.5 py-1 text-[11.5px] font-semibold">
                  {APP_PROMO_DATA.badge}
                </span>
                <h2 className="mt-2.5 text-[24px] font-extrabold tracking-[-0.4px] text-[#18181b] sm:text-[28px]">
                  {APP_PROMO_DATA.title}
                </h2>
                <p className="mt-1.5 max-w-[500px] text-[14px] leading-[1.55] text-[#52525b]">
                  {APP_PROMO_DATA.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_BRAND.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#18181b] px-4 py-3 text-[13px] font-bold text-white transition-colors hover:bg-[#27272a]"
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    <span>{APP_PROMO_DATA.playCta}</span>
                  </a>

                  <span className="rounded-xl border border-[#e4e4e7] bg-[#f8f9fc] px-4 py-2.5 text-[13px] font-semibold text-[#18181b]">
                    {APP_PROMO_DATA.availabilityPill}
                  </span>
                </div>
              </div>

              <div className="brand-gradient shrink-0 rounded-[20px] px-6 py-5 text-white lg:min-w-[270px]">
                <div className="text-[11px] font-bold tracking-wider opacity-85">
                  {APP_PROMO_DATA.highlightsLabel}
                </div>
                <div className="mt-1 text-[17px] font-extrabold">
                  {APP_PROMO_DATA.ratingTitle}
                </div>
                <ul className="mt-2.5 space-y-1 text-[12.5px] leading-relaxed opacity-95">
                  {APP_PROMO_DATA.highlights.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
