import Link from "next/link";
import { ArrowRight, CalendarDays, Heart, Share2, Trophy, Upload, UserPlus } from "lucide-react";
import { EmptyState, SponsorStrip } from "@/components/blocks";
import { BrandMark, StatusPill } from "@/components/brand";
import { Countdown, Feed } from "@/components/feed";
import { getPhase } from "@/lib/competitions";
import { fmtDateTime, imageUrl } from "@/lib/format";
import { getT } from "@/lib/i18n";
import { listPublicCompetitions, listSponsors, listSubmissions, PAGE_SIZE } from "@/lib/queries";

export default async function HomePage() {
  const { t, locale } = await getT();
  const [comps, rows, sponsors] = await Promise.all([
    listPublicCompetitions(),
    listSubmissions({ locale, limit: PAGE_SIZE + 1 }),
    listSponsors(),
  ]);
  const now = new Date();
  const withPhase = comps.map((x) => ({ ...x, phase: getPhase(x.c, now) }));
  const featured =
    withPhase.filter((x) => x.phase === "open").sort((a, b) => +a.c.endAt - +b.c.endAt)[0] ??
    withPhase.filter((x) => x.phase === "upcoming").sort((a, b) => +a.c.startAt - +b.c.startAt)[0] ??
    null;
  const c = featured?.c;
  const steps = [
    { icon: UserPlus, title: t("home.step1Title"), text: t("home.step1Text") },
    { icon: Upload, title: t("home.step2Title"), text: t("home.step2Text") },
    { icon: Share2, title: t("home.step3Title"), text: t("home.step3Text") },
    { icon: Heart, title: t("home.step4Title"), text: t("home.step4Text") },
  ];

  return (
    <>
      {/* Editorial Asymmetric Gradient Hero Banner */}
      <section className="mx-auto w-full max-w-[1400px] px-0 pt-0 sm:px-6 sm:pt-10 lg:px-10">
        <div className="editorial-gradient relative overflow-hidden rounded-none border-b border-line/80 px-6 py-10 shadow-gallery sm:rounded-3xl sm:border sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="decorative-circle -top-24 -right-24 h-80 w-80 opacity-60" aria-hidden="true" />
          <div className="decorative-circle -bottom-16 -left-16 h-48 w-48 opacity-40" aria-hidden="true" />
          <div className="relative grid items-center gap-10 md:grid-cols-12 lg:gap-12">
          <div className="fade-in-up order-2 md:order-1 md:col-span-6">
            <div className="flex items-center gap-3">
              {featured && c ? (
                <StatusPill phase={featured.phase} label={t(`status.${featured.phase}`)} />
              ) : null}
              <span className="eyebrow text-saffron">PhotoFest</span>
            </div>

            {featured && c ? (
              <>
                <h1 className="mt-6 font-display text-4xl leading-[0.98] font-semibold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
                  {c.title}
                </h1>
                <p className="mt-5 flex items-center gap-2 text-xs font-medium tracking-wide text-muted">
                  <CalendarDays className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                  <span>
                    {fmtDateTime(c.startAt, locale)} – {fmtDateTime(c.endAt, locale)} {t("competition.ist")}
                  </span>
                </p>
                {c.description && (
                  <p className="mt-4 line-clamp-3 max-w-lg text-base leading-relaxed text-ink/75">
                    {c.description}
                  </p>
                )}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Link href={`/competitions/${c.id}`} className="btn btn-primary w-full px-7 py-3.5 text-sm shadow-sm sm:w-auto">
                    {featured.phase === "open" ? t("competition.registerSubmit") : t("home.viewCompetition")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/competitions" className="btn btn-outline w-full px-6 py-3.5 text-sm sm:w-auto">
                    {t("home.browseCompetitions")}
                  </Link>
                </div>
                <div className="mt-8 border-t border-line pt-6">
                  <Countdown
                    targetIso={(featured.phase === "open" ? c.endAt : c.startAt).toISOString()}
                    nowIso={now.toISOString()}
                    label={featured.phase === "open" ? t("countdown.endsIn") : t("countdown.startsIn")}
                  />
                </div>
              </>
            ) : (
              <>
                <h1 className="mt-5 font-display text-3xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
                  {t("home.heroEmptyTitle")}
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/75">{t("home.heroEmptyText")}</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/competitions" className="btn btn-primary px-7 py-3.5 text-sm shadow-sm">
                    {t("home.browseCompetitions")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/winners" className="btn btn-outline px-6 py-3.5 text-sm">
                    {t("nav.winners")}
                  </Link>
                </div>
              </>
            )}
          </div>

          <div className="slide-in-right relative order-1 -mx-6 -mt-10 md:order-2 md:col-span-6 md:mx-0 md:mt-0">
            <div className="relative mx-auto md:max-w-md lg:max-w-lg">
              <div className="overflow-hidden border-b border-line bg-sand shadow-gallery md:rounded-[2rem] md:border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c?.bannerImageId ? imageUrl(c.bannerImageId) : "/images/hero-placeholder.jpg"}
                  alt={c?.title ?? "Featured Photography"}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover md:aspect-[4/3.6]"
                />
              </div>

              {/* Overlapping Decorative Mark */}
              <div className="absolute -top-4 -right-4 hidden rounded-full border border-line bg-cream p-3.5 shadow-card sm:block">
                <BrandMark className="h-7 w-7 text-saffron" />
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      <div className="section-divider page" />

      {/* Curated Photography Feed */}
      <section aria-labelledby="feed-title" className="page mt-16 sm:mt-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-saffron">{t("nav.home")}</p>
            <h2 id="feed-title" className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t("home.latestTitle")}
            </h2>
            <p className="mt-1.5 text-sm text-muted">{t("home.latestText")}</p>
          </div>
          <Link
            href="/competitions"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-ink uppercase transition hover:text-saffron"
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            {t("nav.competitions")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {rows.length ? (
          <Feed initialItems={rows.slice(0, PAGE_SIZE)} initialHasMore={rows.length > PAGE_SIZE} />
        ) : (
          <EmptyState title={t("home.emptyTitle")} text={t("home.emptyText")}>
            <Link href="/competitions" className="btn btn-navy">
              {t("home.browseCompetitions")}
            </Link>
          </EmptyState>
        )}
      </section>

      {/* How It Works - Warm Editorial Cards */}
      <section aria-labelledby="how-title" className="photo-pattern mt-24 border-y border-line/70 bg-sand/40 py-20 sm:py-28">
        <div className="page">
          <div className="flex flex-col justify-between gap-6 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-saffron">PhotoFest</p>
              <h2 id="how-title" className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                {t("home.howTitle")}
              </h2>
            </div>
            <Link
              href="/competitions"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-ink uppercase transition hover:text-saffron"
            >
              {t("home.browseCompetitions")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={i} className="card group flex flex-col justify-between gap-6 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-gallery">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron/10 text-saffron transition group-hover:bg-saffron group-hover:text-white">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-3xl font-semibold text-ink/15 tabular-nums">0{i + 1}</span>
                </div>
                <div>
                  <p className="font-display text-xl font-semibold tracking-tight text-ink">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Editorial Call to Action */}
      <section className="page mt-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-cream shadow-gallery sm:px-14 sm:py-20">
          <div className="photo-dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow text-saffron">PhotoFest</p>
              <h2 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-cream sm:text-5xl">
                {t("home.heroEmptyTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-cream/70">{t("site.tagline")}</p>
            </div>
            <Link href="/competitions" className="btn btn-primary shrink-0 px-8 py-4 text-sm shadow-sm">
              {t("home.browseCompetitions")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SponsorStrip sponsors={sponsors} title={t("sponsors.title")} />
    </>
  );
}
