import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Globe2,
  HelpCircle,
  Trophy,
  Users,
} from "lucide-react";
import { Header } from "@/components/ogip/Header";
import { Footer } from "@/components/ogip/Footer";
import { competitions, getCompetitionBySlug } from "@/data/ogip-2027";
import { formatIdr } from "@/lib/prize";

interface CompetitionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return competitions.map((comp) => ({ slug: comp.slug }));
}

export async function generateMetadata({
  params,
}: CompetitionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const comp = getCompetitionBySlug(slug);
  if (!comp) {
    return { title: "Competition Not Found" };
  }
  return {
    title: comp.title,
    description: comp.tagline,
  };
}

export default async function CompetitionDetailPage({
  params,
}: CompetitionPageProps) {
  const { slug } = await params;
  const comp = getCompetitionBySlug(slug);

  if (!comp) {
    notFound();
  }

  const otherCompetitions = competitions.filter(
    (item) => item.slug !== comp.slug,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header solidByDefault />

      <main id="main-content" className="flex-1 pt-18">
        {/* Competition Hero Banner */}
        <section className="ogip-plum-facet-bg relative overflow-hidden py-16 text-ogip-blush sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ogip-gold-soft transition-colors hover:text-ogip-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Competitions
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-md bg-ogip-gold px-3 py-1 font-mono text-xs font-extrabold tracking-wider text-ogip-plum-deep">
                {comp.shortCode}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-ogip-blush">
                <Globe2 className="h-3.5 w-3.5 text-ogip-gold" />
                {comp.level} Track
              </span>
              <span className="rounded-full border border-ogip-gold/30 bg-ogip-gold/15 px-3 py-1 text-xs font-semibold text-ogip-gold-soft">
                {comp.categoryTag}
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-3xl font-black tracking-tight text-ogip-blush sm:text-5xl">
              {comp.title}
            </h1>
            <p className="mt-4 max-w-2xl font-editorial text-lg italic text-ogip-gold-soft sm:text-xl">
              {comp.tagline}
            </p>

            {/* Quick Facts Strip */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ogip-gold-soft uppercase">
                  <Users className="h-4 w-4" />
                  Team Size
                </p>
                <p className="mt-1.5 font-display text-lg font-bold">
                  {comp.teamSize}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ogip-gold-soft uppercase">
                  <Trophy className="h-4 w-4" />
                  Total Track Prize
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-ogip-gold">
                  Rp {formatIdr(comp.totalPrizeIdr)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ogip-gold-soft uppercase">
                  <Calendar className="h-4 w-4" />
                  Grand Final
                </p>
                <p className="mt-1.5 font-display text-lg font-bold">
                  May 2 – 3, 2027 (Yogyakarta)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="ogip-facet-bg py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Details Column */}
            <div className="space-y-8 lg:col-span-8">
              {/* Overview Card */}
              <div className="rounded-2xl border border-ogip-blush-border bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-2xl font-extrabold text-ogip-plum-deep">
                  Competition Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ogip-plum-deep/85">
                  {comp.overview}
                </p>

                <h3 className="mt-6 text-xs font-bold tracking-[0.16em] text-ogip-magenta uppercase">
                  Focus Areas &amp; Evaluation Highlights
                </h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {comp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-ogip-blush-border bg-ogip-blush/50 p-3.5 text-sm font-medium text-ogip-plum-deep"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ogip-magenta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prize Breakdown */}
              <div className="rounded-2xl border border-ogip-blush-border bg-white p-6 shadow-xs sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ogip-plum-deep">
                  <Trophy className="h-5 w-5 text-ogip-gold-deep" />
                  Prize Breakdown
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  All winners receive official OGIP 2027 Trophies and
                  Certificates in addition to cash awards.
                </p>

                <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {comp.prizes.map((prize, idx) => (
                    <div
                      key={prize.rank}
                      className={
                        idx === 0
                          ? "rounded-xl border border-ogip-gold bg-ogip-plum p-5 text-ogip-blush"
                          : "rounded-xl border border-ogip-blush-border bg-ogip-blush/55 p-5 text-ogip-plum-deep"
                      }
                    >
                      <p
                        className={
                          idx === 0
                            ? "text-xs font-bold tracking-wider text-ogip-gold-soft uppercase"
                            : "text-xs font-bold tracking-wider text-ogip-magenta uppercase"
                        }
                      >
                        {prize.rank}
                      </p>
                      <p
                        className={
                          idx === 0
                            ? "mt-1.5 font-display text-2xl font-black text-ogip-gold"
                            : "mt-1.5 font-display text-xl font-extrabold text-ogip-plum-deep"
                        }
                      >
                        {prize.idr}
                      </p>
                      {prize.usd && (
                        <p
                          className={
                            idx === 0
                              ? "mt-0.5 text-xs text-ogip-blush/80"
                              : "mt-0.5 text-xs text-muted-foreground"
                          }
                        >
                          Approx. {prize.usd} + Certificates
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Track Schedule */}
              <div className="rounded-2xl border border-ogip-blush-border bg-white p-6 shadow-xs sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ogip-plum-deep">
                  <Calendar className="h-5 w-5 text-ogip-magenta" />
                  Track Timeline
                </h2>
                <ol className="mt-5 divide-y divide-ogip-blush-border">
                  {comp.timeline.map((step, i) => (
                    <li
                      key={step.phase}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ogip-plum/10 font-mono text-xs font-bold text-ogip-plum">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-semibold text-ogip-plum-deep">
                          {step.phase}
                        </span>
                      </div>
                      <span className="pl-10 font-mono text-sm font-semibold text-ogip-magenta sm:pl-0">
                        {step.date}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Track FAQ */}
              <div className="rounded-2xl border border-ogip-blush-border bg-white p-6 shadow-xs sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ogip-plum-deep">
                  <HelpCircle className="h-5 w-5 text-ogip-magenta" />
                  Track FAQ
                </h2>
                <div className="mt-5 space-y-4">
                  {comp.faq.map((item) => (
                    <div
                      key={item.question}
                      className="rounded-xl border border-ogip-blush-border bg-ogip-blush/40 p-4"
                    >
                      <h3 className="font-display text-base font-bold text-ogip-plum-deep">
                        {item.question}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="ogip-plum-facet-bg rounded-2xl border border-white/15 p-6 text-ogip-blush shadow-xl">
                  <p className="text-xs font-bold tracking-[0.16em] text-ogip-gold-soft uppercase">
                    Ready to Compete?
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">
                    Register for {comp.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ogip-blush/85">
                    <strong>Eligibility:</strong> {comp.eligibility}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ogip-blush/75">
                    <BookOpen className="mr-1.5 inline h-3.5 w-3.5 text-ogip-gold" />
                    {comp.guidebookNote}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href="/sign-up"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ogip-gold px-5 text-sm font-bold text-ogip-plum-deep transition-colors hover:bg-ogip-gold-soft"
                    >
                      Register Your Team
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/sign-in"
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 text-sm font-semibold text-ogip-blush transition-colors hover:bg-white/10"
                    >
                      Already Registered? Log in
                    </Link>
                  </div>
                </div>

                {/* Other Tracks Switcher */}
                <div className="rounded-2xl border border-ogip-blush-border bg-white p-5">
                  <h3 className="font-display text-sm font-bold tracking-[0.14em] text-ogip-plum uppercase">
                    Explore Other Tracks
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {otherCompetitions.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/competitions/${other.slug}`}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-ogip-plum-deep transition-colors hover:bg-ogip-blush hover:text-ogip-magenta"
                        >
                          <span>{other.shortTitle}</span>
                          <span className="font-mono text-xs font-bold text-ogip-plum/60">
                            {other.shortCode}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
