import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Fraunces, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";
import { authEnabled } from "@/lib/auth-enabled";
import "./globals.css";

// Fonts: change here and the whole site updates (see docs/design-prompt/03-typography.md)
const heading = Fraunces({ subsets: ["latin"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const page = (
      <html lang="en" className={`${heading.variable} ${body.variable}`}>
        <body className="flex min-h-screen flex-col bg-white font-body text-ink antialiased">
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Skip to content</a>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </body>
      </html>
  );
  // Accounts switch on automatically once the Clerk keys are set.
  return authEnabled ? <ClerkProvider>{page}</ClerkProvider> : page;
}
