"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, Trophy, Users } from "lucide-react";
import { competitions } from "@/data/ogip-2027";
import { formatIdr } from "@/lib/prize";
import { cn } from "@/lib/utils";

type FilterMode = "All" | "International" | "National";

export function CompetitionsSection() {
  const [filter, setFilter] = useState<FilterMode>("All");

  const filtered =
    filter === "All"
      ? competitions
      : competitions.filter((item) => item.level === filter);

  return (
    <section
      id="categories"
      className="scroll-mt-20 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-ogip-plum/20 bg-ogip-plum/8 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-plum uppercase">
              Competition Categories
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl">
              8 Competitive Arenas for Future Energy Leaders
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Challenge your engineering rigor, subsurface insight, and
              strategic acumen across seven international tracks and one
              national debate stage.
            </p>
          </div>

          {/* Accessible Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter competitions by level"
            className="inline-flex self-start rounded-xl border border-ogip-blush-border bg-ogip-blush p-1 md:self-auto"
          >
            {(["All", "International", "National"] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-semibold transition-all",
                    active
                      ? "bg-ogip-plum text-ogip-blush shadow-sm"
                      : "text-ogip-plum-deep/75 hover:text-ogip-plum-deep",
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((comp) => (
            <Link
              key={comp.slug}
              href={`/competitions/${comp.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ogip-blush-border bg-ogip-blush/45 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ogip-magenta/50 hover:bg-white hover:shadow-xl hover:shadow-ogip-plum/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ogip-magenta"
            >
              {/* Top Gradient Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-ogip-plum via-ogip-magenta to-ogip-gold opacity-85 transition-opacity group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-ogip-plum px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-ogip-gold">
                    {comp.shortCode}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-ogip-magenta/25 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ogip-magenta">
                    <Globe2 className="h-3 w-3" />
                    {comp.level}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-ogip-plum-deep transition-colors group-hover:text-ogip-magenta">
                  {comp.shortTitle}
                </h3>
                <p className="mt-1 text-xs font-semibold text-ogip-plum/70">
                  {comp.categoryTag}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {comp.tagline}
                </p>
              </div>

              <div className="mt-6 border-t border-ogip-blush-border pt-4">
                <div className="flex items-center justify-between text-xs text-ogip-plum-deep/80">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="h-3.5 w-3.5 text-ogip-magenta" />
                    {comp.teamSize}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-ogip-plum">
                    <Trophy className="h-3.5 w-3.5 text-ogip-gold-deep" />
                    Rp {formatIdr(comp.totalPrizeIdr)}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between text-sm font-bold text-ogip-plum transition-colors group-hover:text-ogip-magenta">
                  <span>View Details &amp; Prizes</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
