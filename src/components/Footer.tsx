import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { MapPinIcon, PhoneIcon, PlayIcon } from "@/components/Icons";
import {
  CONTACT_INFO,
  FOOTER_COLUMNS,
  SITE_BRAND,
  SOCIAL_LINKS,
} from "@/data/landingData";

export function Footer() {
  return (
    <footer className="border-t border-[#e4e4e7] bg-[#f8f9fc] text-[#18181b]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-11 px-4 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 lg:px-12">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
          {/* Col 1: Brand + Mission + Play Store + Reach Out */}
          <div className="flex flex-col gap-3.5">
            <BrandLogo />

            <p className="max-w-[290px] text-[13px] leading-[1.6] text-[#52525b]">
              {SITE_BRAND.mission}
            </p>

            <div>
              <a
                href={SITE_BRAND.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#18181b] px-3.5 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-[#27272a]"
              >
                <PlayIcon className="h-3 w-3" />
                <span>Google Play Store</span>
              </a>
            </div>

            <div className="mt-1 flex flex-col gap-1 border-t border-[#e4e4e7] pt-3.5">
              <div className="text-[13px] font-bold text-[#18181b]">
                {CONTACT_INFO.centreLabel}
              </div>
              <a
                href={CONTACT_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-[12px] text-[#52525b] transition-colors hover:text-[#6851f7] hover:underline"
              >
                <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6851f7]" />
                <span>{CONTACT_INFO.address}</span>
              </a>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] font-bold text-[#6851f7]">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <PhoneIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true">•</span>
                <a href={CONTACT_INFO.emailHref} className="hover:underline">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2-4: Structured Multi-Column Links */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-2.5">
              <div className="mb-0.5 text-[13.5px] font-bold text-[#18181b]">
                {col.title}
              </div>
              {col.links.map((link) => {
                if (link.href.startsWith("mailto:") || link.isExternal) {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-[13px] font-medium text-[#52525b] transition-colors hover:text-[#6851f7]"
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[13px] font-medium text-[#52525b] transition-colors hover:text-[#6851f7]"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#e4e4e7] pt-7 text-[12.5px] text-[#71717a] sm:flex-row sm:items-center">
          <div>{SITE_BRAND.copyright}</div>
          <div className="flex flex-wrap gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#e4e4e7] bg-white px-3 py-1 text-[11.5px] font-semibold text-[#52525b] transition-colors hover:border-[#6851f7] hover:text-[#6851f7]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
