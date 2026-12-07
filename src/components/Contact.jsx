import React from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import Terminal from "./Terminal";
import Section from "./Section";
import { track } from "../lib/track";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <Section id="contact" eyebrow={t("contact.eyebrow")} title={t("contact.title")} titleClassName="mb-6">
      <Terminal
        className="max-w-[520px]"
        lines={[
          {
            prompt: "contact --email",
            output: "andrea.dondoni91@gmail.com",
            href: "mailto:andrea.dondoni91@gmail.com",
            onClick: () => track("contact_click", { method: "email" }),
          },
          {
            prompt: "contact --linkedin",
            output: "linkedin.com/in/andrea-dondoni-4b717978",
            href: "https://linkedin.com/in/andrea-dondoni-4b717978",
            onClick: () => track("contact_click", { method: "linkedin" }),
            spaced: true,
          },
          {
            prompt: "contact --github",
            output: "github.com/andreaDondoni91",
            href: "https://github.com/andreaDondoni91",
            onClick: () => track("contact_click", { method: "github" }),
            spaced: true,
          },
        ]}
      />

      <a
        href={t("cv.file")}
        download={t("cv.download")}
        onClick={() => track("cv_download", { location: "contact" })}
        className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md font-mono text-sm font-medium bg-ink text-paperwhite hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_#12213A] transition"
      >
        {t("contact.cvCta")}
      </a>
    </Section>
  );
}
