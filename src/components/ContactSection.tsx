"use client";

import { useState, type FormEvent } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { CONTACT_INFO, CONTACT_SECTION_DATA, SITE_BRAND } from "@/data/landingData";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>(
    CONTACT_SECTION_DATA.enquiryTypes[0]
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setEnquiryType(CONTACT_SECTION_DATA.enquiryTypes[0]);
    setMessage("");
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `[${enquiryType}] Enquiry from ${name.trim()}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `Enquiry Type: ${enquiryType}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n")
  )}`;

  const inputClassName =
    "w-full rounded-xl border border-[#e4e4e7] bg-white px-3.5 py-2.5 text-[13.5px] font-normal text-[#18181b] placeholder:text-[#a1a1aa] outline-none transition-colors focus:border-[#6851f7]";

  return (
    <section
      id="contact"
      className="border-t border-[#e4e4e7] bg-[#f8f9fc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left info column */}
          <div className="flex flex-col gap-5">
            <div>
              <span className="pill-accent inline-block rounded-full px-3.5 py-1 text-[11.5px] font-semibold">
                {CONTACT_SECTION_DATA.badge}
              </span>
              <h2 className="mt-3 text-[24px] font-extrabold tracking-[-0.4px] text-[#18181b] sm:text-[28px]">
                {CONTACT_SECTION_DATA.title}
              </h2>
              <p className="mt-2 max-w-[460px] text-[14px] leading-[1.6] text-[#52525b]">
                {CONTACT_SECTION_DATA.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="reference-card flex items-center gap-3.5 rounded-[18px] p-4">
                <div className="circle-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <PhoneIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-[#71717a]">
                    Admissions Helpline
                  </div>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-[14px] font-bold text-[#18181b] hover:text-[#6851f7]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="reference-card flex items-center gap-3.5 rounded-[18px] p-4">
                <div className="circle-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <MailIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-[#71717a]">
                    Student Support Email
                  </div>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="truncate text-[14px] font-bold text-[#18181b] hover:text-[#6851f7]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <a
                href="#coaching-location"
                className="reference-card group flex items-center gap-3.5 rounded-[18px] p-4 sm:col-span-2 lg:col-span-1"
              >
                <div className="circle-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <MapPinIcon className="h-[19px] w-[19px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-semibold text-[#71717a]">
                    {CONTACT_INFO.centreLabel} • {CONTACT_INFO.supportHours}
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#18181b] transition-colors group-hover:text-[#6851f7]">
                    {CONTACT_INFO.address}
                  </div>
                </div>
                <span className="pill-accent shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold">
                  View Map ↓
                </span>
              </a>
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="reference-card rounded-[24px] p-7 sm:px-9 sm:py-10">
            {submitted ? (
              <div className="flex flex-col gap-4 rounded-2xl border border-[#ddd6fe] bg-[#ece8ff]/55 p-6">
                <div className="flex items-center gap-2">
                  <span className="pill-accent rounded-full px-3 py-1 text-[11.5px] font-semibold">
                    Enquiry Ready
                  </span>
                </div>
                <h3 className="text-[20px] font-bold text-[#18181b]">
                  Thank you, {name}!
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#52525b]">
                  Your <span className="font-semibold text-[#18181b]">{enquiryType}</span>{" "}
                  enquiry for {SITE_BRAND.name} is ready. Click below to send it
                  via your email app, or call{" "}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-semibold text-[#6851f7] hover:underline"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>{" "}
                  for immediate counselling.
                </p>

                <div className="rounded-xl border border-[#e4e4e7] bg-white p-3.5 text-[12.5px] text-[#52525b]">
                  <div>
                    <strong className="text-[#18181b]">Name:</strong> {name}
                  </div>
                  <div>
                    <strong className="text-[#18181b]">Email:</strong> {email}
                  </div>
                  <div>
                    <strong className="text-[#18181b]">Number:</strong> {phone}
                  </div>
                  <div>
                    <strong className="text-[#18181b]">Enquiry Type:</strong>{" "}
                    {enquiryType}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={mailtoHref}
                    className="brand-gradient inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(104,81,247,0.22)] transition-opacity hover:opacity-95"
                  >
                    Open in Email App to Send
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#18181b] transition-colors hover:border-[#6851f7]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
                    <span>Name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className={inputClassName}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
                    <span>Email *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className={inputClassName}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
                    <span>Phone Number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={CONTACT_INFO.phoneDisplay}
                      className={inputClassName}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
                    <span>Enquiry Type *</span>
                    <select
                      name="enquiryType"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className={inputClassName}
                    >
                      {CONTACT_SECTION_DATA.enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#18181b]">
                  <span>Message *</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question about Class 7–12 batches, demo classes, or app support..."
                    className={`${inputClassName} resize-y`}
                  />
                </label>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="brand-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(104,81,247,0.25)] transition-opacity hover:opacity-95 sm:w-auto"
                  >
                    <span>{CONTACT_SECTION_DATA.submitLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Our Coaching Location Map Card */}
        <div
          id="coaching-location"
          className="reference-card mt-8 rounded-[24px] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill-muted rounded-full px-3 py-1 text-[11.5px] font-semibold">
                  {CONTACT_INFO.centreLabel}
                </span>
                <span className="pill-accent rounded-full px-3 py-1 text-[11.5px] font-semibold">
                  Google Maps Pin
                </span>
              </div>
              <h3 className="mt-2.5 text-[20px] font-extrabold tracking-[-0.3px] text-[#18181b] sm:text-[22px]">
                <a
                  href={CONTACT_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#6851f7]"
                >
                  <MapPinIcon className="h-5 w-5 shrink-0 text-[#6851f7]" />
                  <span>{CONTACT_INFO.mapTitle}</span>
                </a>
              </h3>
              <p className="mt-1 text-[13.5px] text-[#52525b]">
                {CONTACT_INFO.address}
              </p>
            </div>

            <a
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(104,81,247,0.22)] transition-opacity hover:opacity-95"
            >
              <span>Open in Google Maps</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-5 overflow-hidden rounded-[18px] border border-[#e4e4e7] bg-white">
            <iframe
              title={`${SITE_BRAND.legalEntity} — ${CONTACT_INFO.mapTitle}`}
              src={CONTACT_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[260px] w-full border-0 sm:h-[320px]"
            />
            <a
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 border-t border-[#e4e4e7] bg-[#f8f9fc] px-4 py-3 text-[13px] font-semibold text-[#18181b] transition-colors hover:bg-[#ece8ff]/55 hover:text-[#6851f7]"
            >
              <span>
                {CONTACT_INFO.mapTitle} — {SITE_BRAND.legalEntity}
              </span>
              <span className="shrink-0 font-bold text-[#6851f7]">
                Get Directions ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
