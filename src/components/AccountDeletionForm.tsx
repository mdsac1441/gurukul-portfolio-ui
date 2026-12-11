"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_INFO, SITE_BRAND } from "@/data/landingData";

export function AccountDeletionForm() {
  const [identifier, setIdentifier] = useState("");
  const [studentName, setStudentName] = useState("");
  const [reason, setReason] = useState("No longer preparing / finished exams");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!identifier.trim() || !confirmed) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.grievanceEmail}?subject=${encodeURIComponent(
    `Account Deletion Request — ${SITE_BRAND.appName}`
  )}&body=${encodeURIComponent(
    [
      `App: ${SITE_BRAND.appName} (${SITE_BRAND.appPackageId})`,
      `Registered Phone / Email: ${identifier.trim()}`,
      `Student Name: ${studentName.trim() || "Not provided"}`,
      `Reason: ${reason}`,
      "",
      "I confirm that I want my Gurukul account and eligible personal data permanently deleted.",
    ].join("\n")
  )}`;

  return (
    <article className="reference-card rounded-[22px] p-6 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="pill-accent rounded-full px-3 py-1 text-[11.5px] font-semibold">
          Web Deletion Request
        </span>
        <span className="pill-muted rounded-full px-3 py-1 text-[11.5px] font-semibold">
          Processed within 7 business days
        </span>
      </div>

      <h2 className="text-[20px] font-bold text-[#18181b]">
        Submit an Account Deletion Request
      </h2>
      <p className="mt-1 text-[13.5px] text-[#52525b]">
        Enter your registered phone number or email address to generate a verified
        deletion request for {SITE_BRAND.appName}.
      </p>

      {submitted ? (
        <div className="mt-5 rounded-2xl border border-[#ddd6fe] bg-[#ece8ff]/60 p-5">
          <div className="text-[15px] font-bold text-[#5038e0]">
            Deletion request prepared for {identifier}
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#3f3f46]">
            Click the button below to send this request directly to our privacy
            team at{" "}
            <span className="font-semibold">{CONTACT_INFO.grievanceEmail}</span>.
            Our team verifies account ownership within 48 hours and completes
            deletion within 7 business days.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="brand-gradient inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm"
            >
              Send Verified Email Request
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#18181b]"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
              <span>Registered Phone or Email *</span>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={`${CONTACT_INFO.phoneDisplay} or student@email.com`}
                className="rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-[13.5px] font-normal text-[#18181b] outline-none transition-colors focus:border-[#6851f7]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
              <span>Student Name (optional)</span>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Aryan Sharma"
                className="rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-[13.5px] font-normal text-[#18181b] outline-none transition-colors focus:border-[#6851f7]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
            <span>Reason for Deletion</span>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-[13.5px] font-normal text-[#18181b] outline-none transition-colors focus:border-[#6851f7]"
            >
              <option>No longer preparing / finished exams</option>
              <option>Created a duplicate account</option>
              <option>Privacy preference</option>
              <option>Other</option>
            </select>
          </label>

          <label className="flex items-start gap-2.5 text-[13px] text-[#3f3f46]">
            <input
              type="checkbox"
              required
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#6851f7]"
            />
            <span>
              I understand that deleting my {SITE_BRAND.appName} account is
              permanent and removes access to saved notes, mock test history, and
              doubt logs.
            </span>
          </label>

          <div>
            <button
              type="submit"
              className="brand-gradient inline-flex items-center justify-center rounded-xl px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(104,81,247,0.22)] transition-opacity hover:opacity-95"
            >
              Prepare Account Deletion Request
            </button>
          </div>
        </form>
      )}
    </article>
  );
}
