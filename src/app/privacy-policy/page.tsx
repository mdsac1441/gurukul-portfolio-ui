import type { Metadata } from "next";
import { LegalPageShell, LegalSectionsList } from "@/components/LegalPageShell";
import { PRIVACY_POLICY_SECTIONS, SITE_BRAND } from "@/data/landingData";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_BRAND.name}`,
  description: `Privacy Policy for ${SITE_BRAND.appName} (${SITE_BRAND.appPackageId}) and ${SITE_BRAND.legalEntity}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      badge="GOOGLE PLAY STORE POLICY"
      title="Privacy Policy"
      subtitle={`How ${SITE_BRAND.legalEntity} collects, protects, and handles student information in the ${SITE_BRAND.appName} and website.`}
    >
      <LegalSectionsList sections={PRIVACY_POLICY_SECTIONS} />
    </LegalPageShell>
  );
}
