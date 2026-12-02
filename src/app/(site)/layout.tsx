import type { ReactNode } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand";
import { SiteNav } from "@/components/site-nav";
import { getCurrentUser } from "@/lib/auth";
import { getT } from "@/lib/i18n";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [user, { t }] = await Promise.all([getCurrentUser(), getT()]);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        {t("nav.skip")}
      </a>
      <SiteNav user={user ? { name: user.name, username: user.username, role: user.role, profileImageId: user.profileImageId } : null} />
      <main id="main" className="pb-12">
        {children}
      </main>
      <footer className="photo-dots-light mt-24 border-t border-saffron/30 bg-ink text-cream pb-24 md:pb-0">
        <div className="page py-16 sm:py-20">
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <div className="space-y-4 md:col-span-5">
              <div className="flex items-center gap-3">
                <BrandMark className="h-8 w-8 text-saffron" />
                <span className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">PhotoFest</span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-cream/65">{t("site.tagline")}</p>
            </div>
            <nav aria-label={t("nav.footer")} className="flex flex-col gap-3 text-xs font-semibold tracking-[0.16em] uppercase text-cream/75 md:col-span-4">
              <span className="text-[10px] text-cream/40">{t("nav.main")}</span>
              <Link href="/" className="transition hover:text-saffron">
                {t("nav.home")}
              </Link>
              <Link href="/competitions" className="transition hover:text-saffron">
                {t("nav.competitions")}
              </Link>
              <Link href="/winners" className="transition hover:text-saffron">
                {t("nav.winners")}
              </Link>
              <Link href="/dashboard" className="transition hover:text-saffron">
                {t("nav.dashboard")}
              </Link>
            </nav>
            <div className="space-y-3 md:col-span-3">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-cream/40 uppercase">Connect</span>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition hover:border-saffron hover:text-saffron">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition hover:border-saffron hover:text-saffron">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.6a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.5-1.7.5-5.6.5-5.6s0-3.9-.5-5.6Z" />
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition hover:border-saffron hover:text-saffron">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} PhotoFest</span>
            <span>{t("site.name")}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
