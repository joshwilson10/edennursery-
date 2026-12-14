import { ex } from "@/lib/placeholder";

// Landing slide at the top of every page — shows the page name.
export function Slide({ title }: { title: string }) {
  return (
    <section aria-label={`${title} slide`} className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-900 to-ink opacity-90" />
      <div className="container relative flex min-h-[340px] flex-col items-center justify-center py-20 text-center md:min-h-[420px]">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Slide</p>
        <h1 className="mt-3 font-heading text-5xl md:text-7xl">{title}</h1>
        <p className="mt-4 max-w-xl text-white/80">{ex(6)}</p>
        <div className="mt-8 flex gap-2" aria-hidden>
          <span className="h-2 w-6 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
