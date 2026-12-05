"use client";

import { useEffect, useState } from "react";
import { CalendarCheck2, Clock, Sparkles } from "lucide-react";
import { eventTimeline, registrationWaves } from "@/data/ogip-2027";
import { computeWaveState, type WaveStatus } from "@/lib/waves";
import { cn } from "@/lib/utils";

const waveBadgeStyles: Record<WaveStatus, { label: string; className: string }> =
  {
    open: {
      label: "Open Now",
      className: "bg-ogip-gold text-ogip-plum-deep",
    },
    upcoming: {
      label: "Upcoming",
      className: "bg-ogip-plum/10 text-ogip-plum",
    },
    closed: {
      label: "Closed",
      className: "bg-muted text-muted-foreground",
    },
  };

const categoryDotStyles: Record<string, string> = {
  Registration: "bg-ogip-gold",
  "Pre-Event": "bg-ogip-magenta",
  Competition: "bg-ogip-plum",
  "Main Event": "bg-ogip-gold-deep",
};

export function TimelineSection() {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setNowMs(Date.now()));
    const interval = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(interval);
    };
  }, []);

  const waveState = computeWaveState(
    registrationWaves,
    nowMs ?? Date.parse("2026-12-05T12:00:00+07:00"),
  );

  return (
    <section id="schedule" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-ogip-plum/20 bg-ogip-plum/8 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-plum uppercase">
            Schedule &amp; Waves
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl">
            OGIP 2027 Journey &amp; Registration Waves
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Plan your preparation from registration opening in January through
            the Yogyakarta Grand Final and Awarding Night in May 2027.
          </p>
        </div>

        {/* 3 Registration Wave Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {registrationWaves.map((wave) => {
            const status = waveState.waveStatuses[wave.id] ?? "upcoming";
            const badge = waveBadgeStyles[status];
            const isActive = status === "open";

            return (
              <div
                key={wave.id}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl border p-6 transition-all",
                  isActive
                    ? "border-ogip-gold bg-ogip-plum text-ogip-blush shadow-xl shadow-ogip-plum/20"
                    : "border-ogip-blush-border bg-ogip-blush/50 text-ogip-plum-deep",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold",
                        badge.className,
                      )}
                    >
                      {isActive && <Sparkles className="h-3 w-3" />}
                      {badge.label}
                    </span>
                    <Clock
                      className={cn(
                        "h-4 w-4",
                        isActive ? "text-ogip-gold" : "text-ogip-magenta",
                      )}
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold">
                    {wave.label}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 font-mono text-sm font-semibold",
                      isActive ? "text-ogip-gold-soft" : "text-ogip-magenta",
                    )}
                  >
                    {wave.dateRangeLabel}
                  </p>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      isActive ? "text-ogip-blush/85" : "text-muted-foreground",
                    )}
                  >
                    {wave.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 12-Milestone Road Map */}
        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ogip-blush-border pb-4">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-ogip-plum-deep">
              <CalendarCheck2 className="h-5 w-5 text-ogip-magenta" />
              Official Event Timeline
            </h3>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-muted-foreground">
              {Object.entries(categoryDotStyles).map(([cat, dot]) => (
                <span key={cat} className="inline-flex items-center gap-1.5">
                  <span className={cn("h-2.5 w-2.5 rounded-full", dot)} />
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventTimeline.map((item, idx) => (
              <li
                key={item.id}
                className="relative flex flex-col justify-between rounded-2xl border border-ogip-blush-border bg-white p-5 transition-all hover:border-ogip-magenta/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-ogip-magenta uppercase">
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          categoryDotStyles[item.category] ?? "bg-ogip-plum",
                        )}
                      />
                      {item.date}
                    </span>
                    <span className="font-mono text-xs font-bold text-ogip-plum/45">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-lg font-bold text-ogip-plum-deep">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
