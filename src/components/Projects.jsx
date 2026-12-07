import React from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import Section from "./Section";
import Terminal from "./Terminal";
import { track } from "../lib/track";

function ProjectCard({ project, privateRepoLabel }) {
  return (
    <article className="border border-paper2 rounded-[10px] bg-paperwhite overflow-hidden md:grid md:grid-cols-[1.2fr_1fr]">
      <div className="p-7 md:p-8">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-block font-mono text-[11px] px-2 py-0.5 rounded-full bg-tealdim text-teal mr-1.5 mb-1.5"
          >
            {tag}
          </span>
        ))}
        <h3 className="font-display text-xl md:text-[26px] mt-3 mb-2.5">{project.title}</h3>
        <p className="text-inksoft text-[15px] mb-6 max-w-[460px]">{project.description}</p>

        <div className="flex items-center gap-3 flex-wrap">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("project_click", { project: project.id, target: link.kind })}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-md font-mono text-sm font-medium hover:-translate-y-0.5 transition ${
                i === 0
                  ? "bg-ink text-paperwhite hover:shadow-[0_8px_24px_-8px_#12213A]"
                  : "border border-ink text-ink hover:bg-ink hover:text-paperwhite"
              }`}
            >
              {link.label}
            </a>
          ))}
          {project.privateRepo && (
            <span className="font-mono text-[12.5px] text-muted border border-paper2 rounded-full px-3 py-1">
              {privateRepoLabel}
            </span>
          )}
        </div>
      </div>

      <div className="bg-paper2 p-7 md:p-8 flex items-center">
        <Terminal
          className="w-full"
          lines={project.terminal.map((line, i) => ({ ...line, spaced: i > 0 }))}
        />
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const projects = t("projects.items", { returnObjects: true });

  return (
    <Section id="projects" eyebrow={t("projects.eyebrow")} title={t("projects.title")} titleClassName="mb-2" altBg>
      <p className="text-muted text-[15px] mb-7">{t("projects.intro")}</p>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} privateRepoLabel={t("projects.privateRepo")} />
        ))}
      </div>
    </Section>
  );
}
