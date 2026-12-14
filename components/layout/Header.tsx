import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { NavMenu } from "./NavMenu";
import { MobileMenu } from "./MobileMenu";
import { AnnouncementBar } from "./AnnouncementBar";
import { authEnabled } from "@/lib/auth-enabled";

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 shadow-sm backdrop-blur">
      <AnnouncementBar />
      <div className="container relative flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-heading text-2xl text-brand-700">
          Logo
        </Link>
        <NavMenu />
        <div className="flex items-center gap-2">
          <Link href="/search" aria-label="Search" className="rounded-full p-2 text-brand-900 hover:bg-brand-50">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          {authEnabled && (
            <>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="hidden rounded-full px-3 py-2 text-sm font-semibold text-brand-900 hover:bg-brand-50 sm:block">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href="/account" className="hidden px-2 text-sm font-semibold text-brand-900 sm:block">My account</Link>
            <UserButton />
          </SignedIn>
            </>
          )}
          <Link href="/support/donate"
            className="hidden rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 sm:block">
            Donate
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
