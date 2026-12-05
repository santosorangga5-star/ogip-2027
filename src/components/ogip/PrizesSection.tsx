"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Award, Medal, Trophy } from "lucide-react";
import { competitions, ogipMeta } from "@/data/ogip-2027";
import { computeAnimatedPrize, formatIdr } from "@/lib/prize";

export function PrizesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [displayedAmount, setDisplayedAmount] = useState<number>(
    ogipMeta.totalPrizePoolIdr,
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();
        const durationMs = 1500;

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const value = computeAnimatedPrize(
            ogipMeta.totalPrizePoolIdr,
            elapsed,
            durationMs,
          );
          setDisplayedAmount(value);
          if (elapsed < durationMs) {
            frameId = window.requestAnimationFrame(tick);
          } else {
            setDisplayedAmount(ogipMeta.totalPrizePoolIdr);
          }
        };

        frameId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const topTracks = [...competitions]
    .sort((a, b) => b.totalPrizeIdr - a.totalPrizeIdr)
    .slice(0, 4);

  return (
    <section
      id="prizes"
      ref={sectionRef}
      className="ogip-plum-facet-bg relative scroll-mt-20 overflow-hidden py-20 text-ogip-blush sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Counter */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-ogip-gold/40 bg-ogip-gold/15 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-gold-soft uppercase">
              <Trophy className="h-3.5 w-3.5 text-ogip-gold" />
              Total Prize Pool
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-blush sm:text-4xl">
              Rewarding Breakthrough Engineering &amp; Bold Ideas
            </h2>

            <div className="mt-7 rounded-2xl border border-ogip-gold/30 bg-white/8 p-6 backdrop-blur-sm sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-ogip-gold-soft uppercase">
                Combined Cash Prizes Across 8 Competitions
              </p>
              <p className="mt-2 font-display text-4xl font-black tracking-tight tabular-nums text-ogip-gold sm:text-5xl lg:text-6xl">
                Rp {formatIdr(displayedAmount)}
                <span className="text-ogip-gold-soft">+</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ogip-blush/85">
                Awarded alongside official OGIP 2027 Trophies, International
                Certificates, Favorite Winner honors, and Best Speaker awards at
                Awarding Night in Yogyakarta.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-ogip-blush/90">
              <span className="inline-flex items-center gap-2">
                <Medal className="h-4 w-4 text-ogip-gold" />
                Champion, 1st &amp; 2nd Runner Up
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-ogip-gold" />
                Favorite Winner &amp; Best Speaker
              </span>
            </div>
          </div>

          {/* Right Breakdown Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {topTracks.map((track) => (
              <Link
                key={track.slug}
                href={`/competitions/${track.slug}`}
                className="group rounded-2xl border border-white/14 bg-white/7 p-5 transition-all hover:-translate-y-0.5 hover:border-ogip-gold/45 hover:bg-white/12"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-ogip-gold/20 px-2.5 py-0.5 font-mono text-xs font-bold text-ogip-gold">
                    {track.shortCode}
                  </span>
                  <span className="text-xs font-medium text-ogip-blush/75">
                    {track.teamSize}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ogip-blush group-hover:text-ogip-gold-soft">
                  {track.shortTitle}
                </h3>
                <p className="mt-2 font-display text-2xl font-extrabold text-ogip-gold">
                  Rp {formatIdr(track.totalPrizeIdr)}
                </p>
                <p className="mt-1 text-xs text-ogip-blush/75">
                  Champion: {track.prizes[0]?.idr}
                  {track.prizes[0]?.usd ? ` (${track.prizes[0].usd})` : ""}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
