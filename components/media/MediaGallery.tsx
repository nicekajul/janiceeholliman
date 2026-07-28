"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import VideoEmbed from "@/components/ui/VideoEmbed";
import { mediaCategories, mediaItems, type MediaCategory } from "@/content/media";

const filters: ("All" | MediaCategory)[] = ["All", ...mediaCategories];

export default function MediaGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(
    () => (active === "All" ? mediaItems : mediaItems.filter((item) => item.category === active)),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter media by category">
        {filters.map((filter) => {
          const isActive = filter === active;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(filter)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent text-white"
                  : "border border-border text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 0.06}>
            <VideoEmbed youtubeId={item.youtubeId} title={item.title} />
            <p className="mt-3 font-medium">{item.title}</p>
            <p className="text-sm text-muted">
              {item.category} · {item.source}
            </p>
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-muted">No media found in this category yet.</p>
      )}
    </div>
  );
}
