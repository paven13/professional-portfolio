"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { InstagramIcon } from "../BrandIcons";
import { siteContent } from "@/data/content";
import { RollingButton } from "../RollingUI";
import { StretchDisplayText } from "../StretchDisplayText";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(
    siteContent.contact.projectTypes[0]
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    const useClientFormspree =
      Boolean(formspreeUrl) && !formspreeUrl?.includes("your-form-id");

    try {
      const endpoint = useClientFormspree ? formspreeUrl! : "/api/contact";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, projectType, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not send right now. Please message directly on Instagram or WhatsApp."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you — your project inquiry has been received."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending. Please reach out via Instagram DM or WhatsApp."
      );
    }
  };

  return (
    <div
      data-header-theme="dark"
      className="min-h-screen bg-[#101010] px-5 pt-32 pb-24 text-[#F2EFE6] md:px-10 md:pt-40 md:pb-32"
    >
      <div className="mx-auto max-w-[1040px]">
        <div className="text-center">
          <p className="inline-flex items-center rounded-full bg-[#4F5D34] px-3 py-0.5 text-[11px] font-medium tracking-[0.28em] text-[#F2EFE6] uppercase">
            {siteContent.contact.eyebrow}
          </p>
          <h1 className="font-display mt-2 text-[clamp(2.5rem,6.5vw,4.8rem)] leading-[0.96] font-normal uppercase tracking-[0.04em] text-[#F2EFE6]">
            <StretchDisplayText text={siteContent.contact.headline} />
          </h1>
          <p className="mx-auto mt-4 max-w-[580px] text-sm leading-relaxed text-[#F2EFE6]/65">
            {siteContent.contact.subcopy}
          </p>
        </div>

        {/* Direct Quick Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={siteContent.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#4F5D34] px-6 py-3 text-xs font-semibold tracking-wider text-[#F2EFE6] uppercase transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp {siteContent.contact.phoneDisplay}</span>
          </a>

          <a
            href={siteContent.contact.emailHref}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#292929] bg-[#292929]/50 px-6 py-3 text-xs font-medium tracking-wider text-[#F2EFE6] uppercase transition-colors hover:border-[#4F5D34] hover:bg-[#4F5D34]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {siteContent.contact.email}</span>
          </a>

          <a
            href={siteContent.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#292929] bg-[#292929]/50 px-6 py-3 text-xs font-medium tracking-wider text-[#F2EFE6] uppercase transition-colors hover:border-[#4F5D34] hover:bg-[#4F5D34]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>DM {siteContent.brand.instagramHandle}</span>
          </a>
        </div>

        {/* Minimalist Underline Inquiry Form matching reference aesthetic */}
        <form
          onSubmit={handleSubmit}
          className="mt-14 space-y-10 border-t border-[#292929] pt-12"
          noValidate={false}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium tracking-[0.18em] text-[#F2EFE6]/65 uppercase"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-2 w-full border-b border-[#292929] bg-transparent py-3 text-base text-[#F2EFE6] placeholder:text-[#F2EFE6]/25 focus:border-[#4F5D34] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium tracking-[0.18em] text-[#F2EFE6]/65 uppercase"
              >
                E-mail
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brand.com"
                className="mt-2 w-full border-b border-[#292929] bg-transparent py-3 text-base text-[#F2EFE6] placeholder:text-[#F2EFE6]/25 focus:border-[#4F5D34] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-project-type"
              className="block text-xs font-medium tracking-[0.18em] text-[#F2EFE6]/65 uppercase"
            >
              Project Type
            </label>
            <select
              id="contact-project-type"
              name="projectType"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="mt-2 w-full border-b border-[#292929] bg-[#101010] py-3 text-base text-[#F2EFE6] focus:border-[#4F5D34] focus:outline-none"
            >
              {siteContent.contact.projectTypes.map((type) => (
                <option key={type} value={type} className="bg-[#292929] text-[#F2EFE6]">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium tracking-[0.18em] text-[#F2EFE6]/65 uppercase"
            >
              Tell Me About Your Project
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Shoot dates, location, deliverables, or creative brief..."
              className="mt-2 w-full resize-y border-b border-[#292929] bg-transparent py-3 text-base text-[#F2EFE6] placeholder:text-[#F2EFE6]/25 focus:border-[#4F5D34] focus:outline-none"
            />
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                status === "success"
                  ? "border-[#4F5D34] bg-[#4F5D34]/20 text-[#F2EFE6]"
                  : "border-[#4F5D34] bg-[#292929] text-[#F2EFE6]"
              }`}
            >
              {status === "success" && (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex justify-center pt-4">
            <RollingButton
              type="submit"
              disabled={status === "submitting"}
              label={status === "submitting" ? "Sending..." : "Send Message"}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
