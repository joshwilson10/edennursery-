"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content/projects";

function Photo({ p, i, className = "" }: { p: Project; i: number; className?: string }) {
  return p.src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.src} alt={p.title} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-100 to-earth-300 ${className}`}>
      <span className="font-heading text-4xl text-brand-700/40">{i + 1}</span>
    </div>
  );
}

// Scrollable strip of project photos (arrows, swipe or trackpad) + click-to-enlarge viewer.
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const scrollBy = (dir: 1 | -1) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: "smooth" });

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + projects.length) % projects.length)),
    [projects.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const arrow = "flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-brand-900 shadow ring-1 ring-black/10 hover:bg-brand-50";

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-ink/60">{projects.length} projects · scroll or use the arrows</p>
        <div className="flex gap-2">
          <button className={arrow} onClick={() => scrollBy(-1)} aria-label="Scroll left">‹</button>
          <button className={arrow} onClick={() => scrollBy(1)} aria-label="Scroll right">›</button>
        </div>
      </div>

      <div ref={strip} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {projects.map((p, i) => (
          <button key={i} onClick={() => setOpen(i)}
            className="group w-[80%] shrink-0 snap-start text-left sm:w-[45%] lg:w-[31%]">
            <div className="aspect-[4/3] overflow-hidden rounded-card ring-1 ring-black/5">
              <Photo p={p} i={i} className="transition duration-300 group-hover:scale-105" />
            </div>
            <p className="mt-3 font-heading text-lg text-brand-900">{p.title}</p>
            <p className="text-sm text-ink/70">{p.caption}</p>
          </button>
        ))}
      </div>

      {open !== null && projects[open] && (
        <div role="dialog" aria-modal="true" aria-label={projects[open].title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}>
          <button className="absolute right-4 top-4 text-4xl text-white" aria-label="Close">×</button>
          <div className="flex w-full max-w-5xl items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button className={arrow} onClick={() => step(-1)} aria-label="Previous">‹</button>
            <div className="aspect-[4/3] flex-1 overflow-hidden rounded-card">
              <Photo p={projects[open]} i={open} />
            </div>
            <button className={arrow} onClick={() => step(1)} aria-label="Next">›</button>
          </div>
          <p className="mt-4 text-center text-white">
            <span className="font-heading text-xl">{projects[open].title}</span>
            <span className="block text-sm text-white/70">{projects[open].caption} · {open + 1} / {projects.length}</span>
          </p>
        </div>
      )}
    </div>
  );
}
