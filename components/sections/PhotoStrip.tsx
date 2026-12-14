// Five-photo gallery strip. Replace the placeholders with next/image.
export function PhotoStrip() {
  return (
    <section aria-label="Photo gallery" className="grid grid-cols-2 gap-1 md:grid-cols-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="aspect-square bg-gradient-to-br from-brand-300 to-earth-300" style={{ opacity: 0.6 + i * 0.08 }} />
      ))}
    </section>
  );
}
