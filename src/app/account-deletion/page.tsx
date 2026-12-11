import type { Metadata } from "next";
import { AccountDeletionForm } from "@/components/AccountDeletionForm";
import { LegalPageShell } from "@/components/LegalPageShell";
import { ACCOUNT_DELETION_DATA, SITE_BRAND } from "@/data/landingData";

export const metadata: Metadata = {
  title: `Account Deletion — ${SITE_BRAND.name}`,
  description: `Request permanent account and personal data deletion for ${SITE_BRAND.appName} (${SITE_BRAND.appPackageId}).`,
};

export default function AccountDeletionPage() {
  return (
    <LegalPageShell
      badge="GOOGLE PLAY DATA SAFETY"
      title={ACCOUNT_DELETION_DATA.title}
      subtitle={ACCOUNT_DELETION_DATA.subtitle}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <article className="rounded-[20px] border border-[#e4e4e7] bg-white p-6">
          <span className="pill-accent inline-block rounded-full px-3 py-1 text-[11px] font-semibold">
            Option 1 • Inside Android App
          </span>
          <h2 className="mt-3 text-[18px] font-bold text-[#18181b]">
            Delete Directly in the App
          </h2>
          <ol className="mt-3 ml-5 list-decimal space-y-2 text-[13.5px] leading-relaxed text-[#52525b]">
            {ACCOUNT_DELETION_DATA.inAppSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>

        <article className="rounded-[20px] border border-[#e4e4e7] bg-white p-6">
          <span className="pill-muted inline-block rounded-full px-3 py-1 text-[11px] font-semibold">
            Option 2 • Via Web / Email
          </span>
          <h2 className="mt-3 text-[18px] font-bold text-[#18181b]">
            Request Deletion Online
          </h2>
          <ol className="mt-3 ml-5 list-decimal space-y-2 text-[13.5px] leading-relaxed text-[#52525b]">
            {ACCOUNT_DELETION_DATA.webSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </div>

      <AccountDeletionForm />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <article className="rounded-[20px] border border-[#e4e4e7] bg-white p-6">
          <h2 className="text-[17px] font-bold text-[#18181b]">
            Data Permanently Deleted
          </h2>
          <ul className="mt-3 ml-5 list-disc space-y-1.5 text-[13.5px] leading-relaxed text-[#52525b]">
            {ACCOUNT_DELETION_DATA.deletedDataList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-[20px] border border-[#e4e4e7] bg-white p-6">
          <h2 className="text-[17px] font-bold text-[#18181b]">
            Data Retained for Compliance
          </h2>
          <ul className="mt-3 ml-5 list-disc space-y-1.5 text-[13.5px] leading-relaxed text-[#52525b]">
            {ACCOUNT_DELETION_DATA.retainedDataList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <article className="rounded-[18px] border border-[#ddd6fe] bg-[#ece8ff]/55 px-6 py-4 text-[13.5px] font-medium text-[#5038e0]">
        {ACCOUNT_DELETION_DATA.slaNotice}
      </article>
    </LegalPageShell>
  );
}
