"use client";

import { useState, useMemo } from "react";
import { useCms } from "@/lib/useCms";

export default function GalleryPage() {
  const { cms, s } = useCms();
  const [selectedTag, setSelectedTag] = useState("all");
  const [activeImage, setActiveImage] = useState<{ src: string; title?: string; caption?: string } | null>(null);

  const items = cms.gallery;

  const tags = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.tag && item.tag.trim()) set.add(item.tag.trim());
    });
    return Array.from(set);
  }, [items]);

  const filtered =
    selectedTag === "all" ? items : items.filter((item) => item.tag?.trim() === selectedTag);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-1.5">
            {s("gallery_eyebrow", "Visual Archive")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            {s("gallery_title", "AVR Gallery")}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">{s("gallery_subtitle")}</p>
        </div>

        {tags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 mb-6 pb-3">
            <button
              type="button"
              onClick={() => setSelectedTag("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedTag === "all"
                  ? "bg-white text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-white"
              }`}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedTag === tag
                    ? "bg-white text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <figure
              key={item.id}
              onClick={() => setActiveImage({ src: item.image, title: item.title, caption: item.caption })}
              className="group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="h-48 bg-white flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title || "AVR gallery image"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              {(item.title || item.caption || item.tag) && (
                <figcaption className="p-4">
                  {item.tag && <span className="text-[11px] font-semibold text-teal-700 uppercase">{item.tag}</span>}
                  {item.title && <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-1">{item.title}</h2>}
                  {item.caption && <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.caption}</p>}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-white/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-white/60 text-white text-lg font-bold flex items-center justify-center hover:bg-white/80"
            >
              &times;
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage.src}
              alt={activeImage.title || "Gallery preview"}
              className="w-full max-h-[75vh] object-contain bg-white"
            />
            {(activeImage.title || activeImage.caption) && (
              <div className="p-4 sm:p-5">
                {activeImage.title && <h3 className="text-base font-bold text-slate-900">{activeImage.title}</h3>}
                {activeImage.caption && <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeImage.caption}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}






