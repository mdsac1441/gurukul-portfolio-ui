import type { Metadata } from "next";
import { LegalPageShell, LegalSectionsList } from "@/components/LegalPageShell";
import { SITE_BRAND, TERMS_SECTIONS } from "@/data/landingData";

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_BRAND.name}`,
  description: `Terms & Conditions and Refund Policy for ${SITE_BRAND.appName} and ${SITE_BRAND.legalEntity}.`,
};

export default function TermsPage() {
  return (
    <LegalPageShell
      badge="TERMS & GUIDELINES"
      title="Terms & Conditions"
      subtitle={`Academic usage guidelines, intellectual property rules, and refund policy for ${SITE_BRAND.legalEntity} and the ${SITE_BRAND.appName}.`}
    >
      <LegalSectionsList sections={TERMS_SECTIONS} />
    </LegalPageShell>
  );
}
