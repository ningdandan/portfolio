"use client";

import { useState, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ExtendedRecordMap } from "notion-types";
import { ArticleModal } from "./ArticleModal";

const GEM_SLUGS = ["gem1", "gem2", "gem3", "gem4"] as const;
type GemSlug = (typeof GEM_SLUGS)[number];

const PROJECTS: Array<{
  title: string;
  tag: string;
  videoSlug: GemSlug;
}> = [
  { title: "Workforce Management Tool Platform", tag: "2021, Salesforce", videoSlug: "gem1" },
  { title: "Self-Service Agentic Customer Experience", tag: "2025, Salesforce", videoSlug: "gem2" },
  { title: "Self-Service Agentic Customer Experience", tag: "2025, Salesforce", videoSlug: "gem3" },
  { title: "Touchdesigner and other stuffs", tag: "2025, Misc", videoSlug: "gem4" },
  { title: "Enterprise Knowledge & Automation", tag: "2024, Salesforce", videoSlug: "gem4" },
];

function ProjectCard({
  project,
  index,
  hoveredCardIndex,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  hoveredCardIndex: number | null;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { videoSlug } = project;
  const isDimmed = hoveredCardIndex !== null && hoveredCardIndex !== index;

  const handleMouseEnter = () => {
    onMouseEnter();
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };
  const handleMouseLeave = () => {
    onMouseLeave();
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };
  const handleLoadedData = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group card-surface relative flex h-[480px] w-[300px] flex-shrink-0 flex-col overflow-hidden snap-start cursor-pointer transition-[transform,opacity] duration-300 transition-card-hover hover:scale-[1.02] sm:w-[320px] md:w-[360px] ${isDimmed ? "opacity-50" : "opacity-100"}`}
    >
      <video
        ref={videoRef}
        src={`/assets/${videoSlug}.mp4`}
        loop
        muted
        playsInline
        preload="metadata"
        onLoadedData={handleLoadedData}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center [display:block]"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <h2 className="font-title font-title-card relative z-10 px-4 pt-4 pb-2 text-white transition-transform duration-300 transition-card-hover group-hover:translate-y-0.5">
        {project.title}
      </h2>
      <div className="relative z-10 min-h-0 flex-1" aria-hidden />
      <p className="relative z-10 px-4 pb-4 text-sm text-white/50 transition-transform duration-300 transition-card-hover group-hover:-translate-y-0.5">
        {project.tag}
      </p>
    </article>
  );
}

export function HomeView({ recordMap }: { recordMap: ExtendedRecordMap | null }) {
  const [articleOpen, setArticleOpen] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  const openArticle = () => setArticleOpen(true);
  const closeArticle = () => setArticleOpen(false);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="page-breath">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-24 md:pb-32">
        <header
          className={`mb-8 md:mb-12 transition-opacity duration-200 [container-type:inline-size] ${hoveredCardIndex !== null ? "opacity-50" : "opacity-100"}`}
        >
          <h1 className="font-title font-title-hero whitespace-nowrap">
            Designing AI Product That Scales
          </h1>
        </header>

        <section
          className={`mb-12 md:mb-16 transition-opacity duration-200 ${hoveredCardIndex !== null ? "opacity-50" : "opacity-100"}`}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="flex-1 min-w-0">
              <p className="text-white/90 text-sm leading-normal max-w-xl mb-4">
                Ningdan Zhang is a Senior Product Designer specializing in B2B
                SaaS, Agentic Enterprise Tools, 5+ years crafting solutions for
                teams at scale.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm leading-normal">
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent inline-flex items-center gap-1.5 font-medium"
                >
                  Download Resume
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                </a>
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent inline-flex items-center gap-1.5 font-medium"
                >
                  LinkedIn
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                </a>
              </div>
            </div>
            <div className="flex gap-8 lg:gap-12 shrink-0 text-sm leading-normal text-white/50">
              <div className="flex flex-col gap-1">
                <span>2020 - 2025</span>
                <span>Education</span>
              </div>
              <div className="flex flex-col gap-1 max-w-[200px] sm:max-w-xs text-white/60">
                <span>Salesforce Service Cloud</span>
                <span>
                  Self-Service, Workforce Management, Enterprise Knowledge,
                  Automation
                </span>
                <span>M.S. in Human Computer Interaction</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16 md:mb-20" aria-label="Projects">
          <div className="overflow-x-auto overflow-y-visible pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 scroll-smooth scrollbar-hide">
            <div className="flex gap-4 sm:gap-6 min-w-max">
              {PROJECTS.map((p, i) => (
                <ProjectCard
                  key={`project-${i}`}
                  project={p}
                  index={i}
                  hoveredCardIndex={hoveredCardIndex}
                  onClick={openArticle}
                  onMouseEnter={() => setHoveredCardIndex(i)}
                  onMouseLeave={() => setHoveredCardIndex(null)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="flex-1 min-w-0" aria-hidden />
          <div className="w-full max-w-[200px] sm:max-w-xs shrink-0">
            <h2 className="font-title text-2xl sm:text-3xl md:text-4xl mb-4">
              About
            </h2>
            <p className="text-white/70 text-sm leading-normal">
              Ningdan Zhang is a UX designer, lives in Bushwick. She spent half
              of her time working on Agentic Enterprise B2B SaaS, the other half
              of her time working on tangible craft, electronic music, VJing, 3D
              printed aliens.
            </p>
          </div>
        </section>
      </div>
      </div>

      {articleOpen && recordMap && (
        <ArticleModal recordMap={recordMap} onClose={closeArticle} />
      )}
    </div>
  );
}
