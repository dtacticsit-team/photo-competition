import type { Metadata } from "next";
import Link from "next/link";
import { and, asc, desc, eq, isNotNull } from "drizzle-orm";
import { Heart } from "lucide-react";
import { EmptyState, RankBadge } from "@/components/blocks";
import { db } from "@/db";
import { competitions, submissions, users, winners } from "@/db/schema";
import { APP_ID } from "@/lib/app-config";
import { processLifecycle } from "@/lib/competitions";
import { fmtDate, imageUrl, inr, num } from "@/lib/format";
import { getT } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("winners.title"), description: t("winners.text") };
}

export default async function WinnersPage() {
  await processLifecycle();
  const { t, locale } = await getT();
  const rows = await db
    .select({
      competitionId: competitions.id,
      competitionTitle: competitions.title,
      endAt: competitions.endAt,
      rank: winners.rank,
      likes: winners.finalLikes,
      prize: winners.prizeAmount,
      submissionId: winners.submissionId,
      name: users.name,
      imageId: submissions.imageId,
      title: submissions.title,
    })
    .from(winners)
    .innerJoin(competitions, eq(competitions.id, winners.competitionId))
    .innerJoin(users, eq(users.id, winners.userId))
    .innerJoin(submissions, eq(submissions.id, winners.submissionId))
    .where(and(eq(winners.appId, APP_ID), eq(competitions.appId, APP_ID), isNotNull(winners.publishedAt)))
    .orderBy(desc(competitions.endAt), asc(winners.rank));

  const groups = new Map<string, typeof rows>();
  for (const r of rows) groups.set(r.competitionId, [...(groups.get(r.competitionId) ?? []), r]);
  const rankLabel = [t("competition.prizeFirst"), t("competition.prizeSecond"), t("competition.prizeThird")];

  return (
    <div className="page pt-10 sm:pt-16">
      <div className="photo-pattern relative overflow-hidden rounded-3xl border border-line/70 bg-paper/70 px-7 py-10 sm:px-12 sm:py-14">
        <div className="decorative-circle -top-12 -right-12 h-40 w-40 opacity-50" aria-hidden="true" />
        <p className="eyebrow text-saffron">{t("nav.winners")}</p>
        <h1 className="mt-2 font-display text-4xl leading-[0.98] font-semibold tracking-tight text-ink sm:text-6xl">
          {t("winners.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{t("winners.text")}</p>
      </div>

      {groups.size === 0 ? (
        <div className="mt-10">
          <EmptyState title={t("winners.emptyTitle")} text={t("winners.emptyText")}>
            <Link href="/competitions" className="btn btn-navy">
              {t("home.browseCompetitions")}
            </Link>
          </EmptyState>
        </div>
      ) : (
        <div className="mt-14 space-y-16">
          {[...groups.values()].map((list) => (
            <section key={list[0].competitionId} aria-label={list[0].competitionTitle}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  <Link href={`/competitions/${list[0].competitionId}`} className="transition hover:text-saffron">
                    {list[0].competitionTitle}
                  </Link>
                </h2>
                <p className="text-xs font-semibold tracking-wider text-muted uppercase">{fmtDate(list[0].endAt, locale)}</p>
              </div>
              <ol className="mt-8 grid items-end gap-7 sm:grid-cols-2 md:grid-cols-3">
                {list.map((w) => (
                  <li key={w.rank} className={w.rank === 1 ? "md:order-2 md:-translate-y-3" : w.rank === 2 ? "md:order-1" : "md:order-3"}>
                    <Link
                      href={`/p/${w.submissionId}`}
                      className={`group block overflow-hidden rounded-3xl border bg-paper shadow-card transition duration-500 hover:-translate-y-1 hover:shadow-gallery ${
                        w.rank === 1 ? "border-gold/50 ring-1 ring-gold/20" : "border-line/80 hover:border-saffron/35"
                      }`}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl(w.imageId, true)}
                          alt={w.title ?? t("feed.imageAlt", { name: w.name })}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-cream/95 py-1 pr-3.5 pl-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-md">
                          <RankBadge rank={w.rank} />
                          {rankLabel[w.rank - 1]}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="truncate font-display text-lg font-semibold text-ink">{w.name}</p>
                        <p className="mt-2 flex items-center justify-between text-sm">
                          <span className="inline-flex items-center gap-1.5 text-muted tabular-nums">
                            <Heart className="h-4 w-4 fill-rose text-rose" aria-hidden="true" />
                            {num(w.likes)} {t(w.likes === 1 ? "dashboard.likeOne" : "dashboard.likes")}
                          </span>
                          <span className="font-display text-lg font-semibold text-gold tabular-nums">{inr(w.prize)}</span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
