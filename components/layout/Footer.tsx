import Link from "next/link";
import { mainNav } from "@/lib/navigation";
import { site } from "@/lib/site";
import { ex } from "@/lib/placeholder";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_3fr]">
        <div>
          <p className="font-heading text-2xl">Logo</p>
          <p className="mt-3 max-w-xs text-sm text-white/80">{ex(5)}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer"
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20">{ex(1)}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {mainNav.map((group) => (
            <div key={group.label}>
              <p className="text-sm font-semibold">{group.label}</p>
              <ul className="mt-3 space-y-2">
                {group.children.slice(0, 6).map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-wrap justify-between gap-2 py-5 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {ex(4)}</p>
          <p>{ex(2)} · {ex(2)}</p>
        </div>
      </div>
    </footer>
  );
}
