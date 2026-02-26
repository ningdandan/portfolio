"use client";

import { useRef, useState, useCallback } from "react";
import { NotionRenderer } from "react-notion-x";
import type { ExtendedRecordMap } from "notion-types";
import { X } from "lucide-react";
import { motion } from "framer-motion";

const NOTION_BASE = "https://www.notion.so";

function toAbsoluteUrl(url: unknown): string {
  if (url == null || typeof url !== "string") return "";
  try {
    new URL(url);
    return url;
  } catch {
    return url.startsWith("/") ? `${NOTION_BASE}${url}` : `${NOTION_BASE}/${url}`;
  }
}

/** Route Notion image URLs through our API so they load with server-side token */
function mapImageUrlForModal(url: unknown): string {
  const raw = url == null || typeof url !== "string" ? "" : url;
  if (!raw) return "";
  const absolute = toAbsoluteUrl(raw);
  if (!absolute) return "";
  const isNotion =
    absolute.includes("notion.so") ||
    absolute.includes("notion-static.com") ||
    absolute.includes("prod-files-secure") ||
    absolute.includes("amazonaws.com");
  if (isNotion) {
    return `/api/notion-image?url=${encodeURIComponent(absolute)}`;
  }
  return absolute;
}

function normalizeRecordMapUrls(map: ExtendedRecordMap): ExtendedRecordMap {
  const next = JSON.parse(JSON.stringify(map)) as ExtendedRecordMap;
  type BlockValue = { value?: { properties?: { source?: string[][] }; format?: { page_cover?: string | { url?: string } } } };
  const block = next.block as Record<string, BlockValue> | undefined;
  if (!block) return next;
  for (const id of Object.keys(block)) {
    const v = block[id]?.value;
    if (!v) continue;
    const format = v.format as { page_cover?: string | { url?: string } } | undefined;
    if (format?.page_cover != null) {
      if (typeof format.page_cover === "string") {
        const s = toAbsoluteUrl(format.page_cover);
        if (s) format.page_cover = s;
      } else if (typeof format.page_cover === "object" && format.page_cover?.url) {
        const s = toAbsoluteUrl(format.page_cover.url);
        if (s) format.page_cover = { url: s };
      }
    }
    const src = v.properties?.source;
    if (Array.isArray(src) && Array.isArray(src[0]) && typeof src[0][0] === "string") {
      const s = toAbsoluteUrl(src[0][0]);
      if (s) src[0][0] = s;
    }
  }
  if (next.signed_urls && typeof next.signed_urls === "object") {
    const su = next.signed_urls as Record<string, string>;
    for (const k of Object.keys(su)) {
      const s = toAbsoluteUrl(su[k]);
      if (s) su[k] = s;
    }
  }
  return next;
}

export function ArticleModal({
  recordMap,
  onClose,
}: {
  recordMap: ExtendedRecordMap;
  onClose: () => void;
}) {
  const safeRecordMap = normalizeRecordMapUrls(recordMap);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleScroll = useCallback(() => {
    setIsScrolling(true);
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
      scrollTimeoutRef.current = null;
    }, 800);
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        className="fixed inset-4 z-50 flex items-center justify-center overflow-hidden md:inset-8"
        onClick={onClose}
        aria-hidden
      >
        <div className="flex items-center gap-3 md:gap-4">
          <motion.div
            className="notion-article-card flex max-h-[calc(100vh-4rem)] w-full max-w-[min(840px,100%-2rem)] flex-col overflow-hidden rounded-2xl bg-[var(--card)] md:max-h-[calc(100vh-4rem)]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className={`notion-article-scroller flex-1 overflow-y-auto overflow-x-hidden ${isScrolling ? "is-scrolling" : ""}`}
            >
              <NotionRenderer
                recordMap={safeRecordMap}
                fullPage
                darkMode
                disableHeader
                mapImageUrl={mapImageUrlForModal}
                mapPageUrl={(pageId) => `/article/${pageId}`}
              />
            </div>
          </motion.div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>
    </>
  );
}
