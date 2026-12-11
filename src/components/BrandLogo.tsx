import Image from "next/image";
import Link from "next/link";
import { SITE_BRAND } from "@/data/landingData";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 text-[17px] font-extrabold tracking-tight text-[#18181b] sm:text-[18px]"
    >
      <Image
        src={SITE_BRAND.logoPath}
        alt={`${SITE_BRAND.name} logo`}
        width={36}
        height={36}
        className="h-9 w-9 rounded-[10px] border border-[#e4e4e7] object-cover shadow-xs"
        priority
      />
      <span>{SITE_BRAND.name}</span>
    </Link>
  );
}
