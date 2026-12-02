import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, ImageIcon, Users } from "lucide-react";
import { EmptyState } from "@/components/blocks";
import { StatusPill } from "@/components/brand";
import { getPhase, processLifecycle, type Phase } from "@/lib/competitions";
import { fmtDate, imageUrl, num } from "@/lib/format";
import { getT } from "@/lib/i18n";
import { listPublicCompetitions } from "@/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("competition.listTitle"), description: t("competition.listText") };
}

const ORDER: Phase[] = ["open", "upcoming", "ended", "results"];

export default async function CompetitionsPage() {
  await processLifecycle();
  const { t, locale } = await getT();
  const now = new Date();
  const list = (await listPublicCompetitions())
    .map((x) => ({ ...x, phase: getPhase(x.c, now) }))
    .sort((a, b) => ORDER.indexOf(a.phase) - ORDER.indexOf(b.phase) || +b.c.startAt - +a.c.startAt);

  return (
    <div className="page pt-10 sm:pt-16">
      <div className="photo-pattern relative overflow-hidden rounded-3xl border border-line/70 bg-paper/70 px-7 py-10 sm:px-12 sm:py-14">
        <div className="decorative-circle -top-12 -right-12 h-40 w-40 opacity-50" aria-hidden="true" />
        <p className="eyebrow text-saffron">{t("nav.competitions")}</p>
        <h1 className="mt-2 font-display text-4xl leading-[0.98] font-semibold tracking-tight text-ink sm:text-6xl">
          {t("competition.listTitle")}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{t("competition.listText")}</p>
      </div>

      {list.length === 0 ? (
        <div className="mt-10">
          <EmptyState title={t("competition.listEmptyTitle")} text={t("competition.listEmptyText")} />
        </div>
      ) : (
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ c, phase, participants, entries }, i) => (
            <li key={c.id} className={i === 0 && list.length > 1 ? "sm:col-span-2" : ""}>
              <Link
                href={`/competitions/${c.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-paper shadow-card transition duration-500 hover:-translate-y-1 hover:border-saffron/35 hover:shadow-gallery"
              >
                <div className={`relative overflow-hidden bg-ink ${i === 0 && list.length > 1 ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.bannerImageId ? imageUrl(c.bannerImageId, true) : "/images/hero-placeholder.jpg"}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4">
                    <StatusPill phase={phase} label={t(`status.${phase}`)} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-2xl leading-tight font-semibold text-ink transition group-hover:text-saffron">
                      {c.title}
                    </h2>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron" aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 flex items-center gap-2 text-xs font-medium text-muted">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-saffron" aria-hidden="true" />
                    {fmtDate(c.startAt, locale)} – {fmtDate(c.endAt, locale)}
                  </p>
                  <div className="mt-auto flex gap-6 border-t border-line/70 pt-4 text-xs font-semibold tracking-wide text-ink/75 uppercase">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      {num(participants)} {t(participants === 1 ? "competition.participantOne" : "competition.participants")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <ImageIcon className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      {num(entries)} {t(entries === 1 ? "competition.entryOne" : "competition.entries")}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
