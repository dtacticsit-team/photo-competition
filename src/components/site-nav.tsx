"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, Home, LogIn, LogOut, ShieldCheck, Trophy, User } from "lucide-react";
import { logoutAction, setLocaleAction } from "@/app/actions/auth";
import { Avatar, KolamMark } from "./brand";
import { useLocale, useT } from "./i18n-provider";

type NavUser = { name: string; username?: string | null; role: string; profileImageId: string | null } | null;

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const base = "min-h-7 cursor-pointer rounded-full px-2.5 text-[11px] font-semibold tracking-wider transition";
  const on = dark ? "bg-white text-ink" : "bg-ink text-cream";
  const off = dark ? "text-white/70 hover:text-white" : "text-muted hover:text-ink";
  return (
    <form
      action={setLocaleAction}
      aria-label={t("nav.language")}
      className={`inline-flex items-center rounded-full border p-0.5 ${dark ? "border-white/20 bg-white/5" : "border-line bg-paper"}`}
    >
      <button name="locale" value="en" lang="en" aria-pressed={locale === "en"} className={`${base} ${locale === "en" ? on : off}`}>
        EN
      </button>
      <button name="locale" value="ta" lang="ta" aria-pressed={locale === "ta"} className={`${base} ${locale === "ta" ? on : off}`}>
        தமிழ்
      </button>
    </form>
  );
}

export function SiteNav({ user }: { user: NavUser }) {
  const t = useT();
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const account = user
    ? { href: "/dashboard", label: t("nav.dashboard"), icon: User }
    : { href: "/login", label: t("nav.login"), icon: LogIn };
  const links = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/competitions", label: t("nav.competitions"), icon: Trophy },
    { href: "/winners", label: t("nav.winners"), icon: Award },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/60 bg-cream/90 backdrop-blur-xl">
        <div className="page flex h-16 items-center justify-between gap-6 sm:h-20">
          <Link href="/" className="group flex items-center gap-3 text-ink transition" aria-label="PhotoFest">
            <KolamMark className="h-7 w-7 text-saffron transition-transform duration-300 group-hover:rotate-45" />
            <span className="font-display text-2xl font-semibold tracking-tight">PhotoFest</span>
          </Link>

          <nav aria-label={t("nav.main")} className="hidden items-center gap-1 md:flex lg:gap-2">
            {[...links, ...(user ? [account] : [])].map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-200 lg:px-4 lg:tracking-[0.08em] ${
                    active
                      ? "bg-saffron text-white shadow-sm"
                      : "text-muted hover:bg-sand/70 hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <LanguageSwitcher />
            {user?.role === "admin" && (
              <Link href="/admin" className="btn btn-outline btn-sm" title={t("nav.admin")}>
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t("nav.admin")}</span>
              </Link>
            )}
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="hidden rounded-full ring-1 ring-line transition hover:ring-ink/40 md:block"
                  aria-label={user.name}
                  title={user.name}
                >
                  <Avatar name={user.name} imageId={user.profileImageId} size="sm" />
                </Link>
                <form action={logoutAction}>
                  <button className="btn btn-outline btn-sm" title={t("nav.logout")}>
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t("nav.logout")}</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="hidden items-center gap-2 md:flex">
                <Link href="/login" className="btn btn-outline btn-sm">
                  {t("nav.login")}
                </Link>
                <Link href="/register" className="btn btn-navy btn-sm">
                  {t("nav.register")}
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav
        aria-label={t("nav.main")}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {[...links, account].map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-1 px-0.5 text-[10px] font-semibold tracking-wider uppercase transition ${
                    active ? "text-saffron" : "text-muted"
                  }`}
                >
                  <l.icon className="h-4 w-4" strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
                  <span className="max-w-full truncate">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
