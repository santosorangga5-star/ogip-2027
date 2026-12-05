"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarClock, Flame } from "lucide-react";
import { ogipMeta, registrationWaves } from "@/data/ogip-2027";
import { computeWaveState, pad2, splitCountdown } from "@/lib/waves";

export function Hero() {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNowMs(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const waveState = computeWaveState(
    registrationWaves,
    nowMs ?? Date.parse("2026-12-05T12:00:00+07:00"),
  );
  const countdown = splitCountdown(waveState.remainingMs);

  const statusHeadline =
    waveState.status === "open" && waveState.activeWave
      ? `${waveState.activeWave.label} is Open`
      : waveState.status === "upcoming" && waveState.nextWave
        ? `Countdown to ${waveState.nextWave.label}`
        : "Registration Closed — See You in Yogyakarta";

  return (
    <section
      aria-label="OGIP 2027 Hero"
      className="relative isolate flex min-h-[94svh] w-full flex-col justify-between overflow-hidden bg-ogip-plum-deep pt-24"
    >
      {/* Sky Dusk Gradient Layer (OGIP 2027 PDF Cover Palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30"
        style={{
          background:
            "linear-gradient(180deg, #240D30 0%, #3B184B 28%, #6D2B5B 52%, #B85A72 72%, #E58C5A 86%, #F2A359 96%)",
        }}
      />

      {/* Subtle Diagonal Facet & Atmospheric Glow Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 68%, rgba(245, 183, 126, 0.52) 0%, rgba(184, 90, 114, 0.22) 34%, transparent 66%)",
        }}
      />

      {/* Layered Animated Offshore Oil Rig Dusk Seascape SVG */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full select-none sm:h-[68%]"
      >
        <defs>
          <radialGradient id="ogip-sun-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0D6" stopOpacity="0.95" />
            <stop offset="42%" stopColor="#F5B77E" stopOpacity="0.82" />
            <stop offset="75%" stopColor="#F2A359" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#B85A72" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ogip-sea-back" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A275A" />
            <stop offset="45%" stopColor="#2B3A67" />
            <stop offset="100%" stopColor="#1A2342" />
          </linearGradient>
          <linearGradient id="ogip-sea-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2B3A67" />
            <stop offset="100%" stopColor="#161E3A" />
          </linearGradient>
          <linearGradient id="ogip-sea-front" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#241338" />
            <stop offset="100%" stopColor="#180A24" />
          </linearGradient>
          <linearGradient id="ogip-flare-grad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF5DB" />
            <stop offset="55%" stopColor="#F2A359" />
            <stop offset="100%" stopColor="#B85A72" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Soft Dusk Clouds */}
        <g className="animate-ogip-cloud" opacity="0.26">
          <path
            d="M110 155 Q165 130 225 148 Q275 128 330 152 Q365 162 340 175 L105 175 Z"
            fill="#F5B77E"
          />
          <path
            d="M990 120 Q1060 94 1140 116 Q1210 100 1280 125 Q1310 138 1275 148 L980 148 Z"
            fill="#F5B77E"
          />
        </g>

        {/* Sun Halo & Glowing Solar Disc */}
        <g className="animate-ogip-sun">
          <circle cx="720" cy="360" r="245" fill="url(#ogip-sun-core)" />
          <circle cx="720" cy="360" r="108" fill="#F5B77E" opacity="0.65" />
          <circle cx="720" cy="360" r="76" fill="#FFE6C2" opacity="0.88" />
        </g>

        {/* Gliding Seabirds */}
        <g className="animate-ogip-bird" stroke="#3B184B" strokeWidth="2.2" fill="none" opacity="0.55">
          <path d="M480 185 Q488 176 496 185 Q504 176 512 185" />
          <path d="M525 205 Q531 199 537 205 Q543 199 549 205" />
          <path d="M915 172 Q923 164 931 172 Q939 164 947 172" />
        </g>

        {/* Distant Left Offshore Platform */}
        <g opacity="0.52" fill="#321642" stroke="#321642">
          <rect x="200" y="340" width="96" height="14" rx="2" />
          <rect x="218" y="324" width="38" height="16" rx="1" />
          <path d="M268 340 L276 286 L284 340 Z" />
          <line x1="214" y1="354" x2="210" y2="412" strokeWidth="5" />
          <line x1="282" y1="354" x2="286" y2="412" strokeWidth="5" />
          <line x1="212" y1="378" x2="284" y2="378" strokeWidth="2.5" />
        </g>

        {/* Main Right Offshore Oil Rig Silhouette (Inspired by OGIP 2027 Cover) */}
        <g className="animate-ogip-rig">
          {/* Rig Legs into Ocean */}
          <line x1="1030" y1="350" x2="1014" y2="455" stroke="#240D30" strokeWidth="10" />
          <line x1="1190" y1="350" x2="1206" y2="455" stroke="#240D30" strokeWidth="10" />
          <line x1="1110" y1="350" x2="1110" y2="455" stroke="#240D30" strokeWidth="8" />
          {/* Cross Bracing */}
          <path
            d="M1024 378 L1110 412 L1196 378 M1018 415 L1110 378 L1202 415"
            stroke="#240D30"
            strokeWidth="3.5"
            fill="none"
          />
          {/* Main Deck & Modules */}
          <rect x="996" y="328" width="232" height="24" rx="3" fill="#240D30" />
          <rect x="1014" y="294" width="76" height="34" rx="2" fill="#2D123C" />
          {/* Lit Cabin Windows */}
          <g fill="#F5B77E" opacity="0.88">
            <rect x="1024" y="304" width="10" height="7" rx="1" />
            <rect x="1040" y="304" width="10" height="7" rx="1" />
            <rect x="1056" y="304" width="10" height="7" rx="1" />
            <rect x="1072" y="304" width="10" height="7" rx="1" />
          </g>
          {/* Helipad Deck */}
          <line x1="974" y1="306" x2="1014" y2="306" stroke="#240D30" strokeWidth="5" />
          <line x1="986" y1="306" x2="1008" y2="328" stroke="#240D30" strokeWidth="3" />
          {/* Derrick Lattice Tower */}
          <path
            d="M1116 328 L1138 192 L1152 192 L1174 328"
            fill="none"
            stroke="#240D30"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path
            d="M1122 296 L1168 296 M1127 262 L1163 262 M1133 228 L1157 228 M1122 296 L1163 262 M1168 296 L1127 262 M1127 262 L1157 228 M1163 262 L1133 228"
            stroke="#240D30"
            strokeWidth="2.8"
          />
          {/* Aviation Beacon */}
          <circle
            cx="1145"
            cy="184"
            r="4.5"
            fill="#F2A359"
            className="animate-ogip-beacon"
          />
          {/* Flare Boom & Flickering Flame */}
          <line
            x1="1212"
            y1="328"
            x2="1282"
            y2="254"
            stroke="#240D30"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <g className="animate-ogip-flare">
            <path
              d="M1282 254 C1274 238 1280 220 1291 208 C1293 222 1304 231 1298 246 C1294 254 1287 256 1282 254 Z"
              fill="url(#ogip-flare-grad)"
            />
            <circle cx="1289" cy="242" r="14" fill="#F2A359" opacity="0.32" />
          </g>
        </g>

        {/* Wave Layer 1 (Back Ocean Dusk Horizon) */}
        <g className="animate-ogip-wave-slow">
          <path
            d="M-60 402 Q140 384 340 402 T740 400 T1140 404 T1520 398 L1520 620 L-60 620 Z"
            fill="url(#ogip-sea-back)"
          />
        </g>

        {/* Golden Sunset Reflection Shimmer on Ocean */}
        <g opacity="0.45" fill="#F5B77E">
          <rect x="645" y="412" width="150" height="4" rx="2" />
          <rect x="670" y="426" width="102" height="3.5" rx="2" />
          <rect x="688" y="440" width="66" height="3" rx="1.5" />
          <rect x="662" y="456" width="118" height="3" rx="1.5" opacity="0.6" />
        </g>

        {/* Wave Layer 2 (Mid Ocean Swell) */}
        <g className="animate-ogip-wave-mid">
          <path
            d="M-80 446 Q160 426 400 446 T880 442 T1360 448 T1560 440 L1560 620 L-80 620 Z"
            fill="url(#ogip-sea-mid)"
            opacity="0.92"
          />
        </g>

        {/* Wave Layer 3 (Foreground Deep Plum Wave) */}
        <g className="animate-ogip-wave-fast">
          <path
            d="M-60 498 Q220 474 500 498 T1060 494 T1540 500 L1540 620 L-60 620 Z"
            fill="url(#ogip-sea-front)"
          />
        </g>
      </svg>

      {/* Main Hero Copy Stack */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pt-8 pb-12 text-center sm:px-6 lg:px-8">
        <div
          className="animate-ogip-rise inline-flex items-center gap-2 rounded-full border border-ogip-gold/40 bg-ogip-plum-deep/65 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-ogip-gold-soft uppercase backdrop-blur-md"
          style={{ animationDelay: "0.05s" }}
        >
          <Flame className="h-3.5 w-3.5 text-ogip-gold" />
          <span>
            {ogipMeta.edition} &middot; UPN &ldquo;Veteran&rdquo; Yogyakarta
          </span>
        </div>

        <h1
          className="animate-ogip-rise mt-6 font-display text-5xl font-black tracking-tight text-ogip-blush drop-shadow-[0_6px_28px_rgba(36,13,48,0.55)] sm:text-7xl lg:text-[5.5rem] lg:leading-[0.98]"
          style={{ animationDelay: "0.14s" }}
        >
          OGIP <span className="text-ogip-gold">2027</span>
        </h1>

        <p
          className="animate-ogip-rise mt-3 font-editorial text-2xl italic tracking-wide text-ogip-gold-soft drop-shadow-sm sm:text-3xl lg:text-4xl"
          style={{ animationDelay: "0.22s" }}
        >
          &ldquo;{ogipMeta.themeTitle}&rdquo;
        </p>

        <p
          className="animate-ogip-rise mt-5 max-w-2xl text-base leading-relaxed text-ogip-blush/90 sm:text-lg"
          style={{ animationDelay: "0.3s" }}
        >
          {ogipMeta.fullName} &mdash; {ogipMeta.themeStatement}
        </p>

        <div
          className="animate-ogip-rise mt-8 flex flex-wrap items-center justify-center gap-3.5"
          style={{ animationDelay: "0.38s" }}
        >
          <Link
            href="/sign-up"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-ogip-gold px-7 text-sm font-bold text-ogip-plum-deep shadow-lg shadow-ogip-plum-deep/35 transition-all hover:-translate-y-0.5 hover:bg-ogip-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ogip-gold sm:text-base"
          >
            Register Your Team
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="#categories"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-ogip-plum-deep/55 px-6 text-sm font-semibold text-ogip-blush backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-ogip-gold-soft/70 hover:bg-ogip-plum-deep/75 sm:text-base"
          >
            <BookOpen className="h-4 w-4 text-ogip-gold-soft" />
            Explore 8 Competitions
          </Link>
        </div>
      </div>

      {/* Bottom Live Registration Status Bar (DERRICK-inspired pure-logic wave clock) */}
      <div className="relative z-10 border-t border-white/12 bg-ogip-plum-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ogip-gold/15 text-ogip-gold">
              <CalendarClock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-ogip-gold-soft uppercase">
                Registration Status
              </p>
              <p className="font-display text-sm font-bold text-ogip-blush sm:text-base">
                {statusHeadline}
              </p>
            </div>
          </div>

          {waveState.status !== "closed" ? (
            <div
              className="flex items-center gap-2 sm:gap-3"
              aria-label="Registration countdown"
            >
              {[
                { label: "Days", value: String(countdown.days) },
                { label: "Hrs", value: pad2(countdown.hours) },
                { label: "Min", value: pad2(countdown.minutes) },
                { label: "Sec", value: pad2(countdown.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex min-w-[56px] flex-col items-center rounded-lg border border-white/12 bg-white/8 px-2.5 py-1.5"
                >
                  <span className="font-display text-lg font-extrabold tabular-nums text-ogip-gold sm:text-xl">
                    {unit.value}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-ogip-blush/75 uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <Link
              href="#schedule"
              className="text-sm font-semibold text-ogip-gold hover:underline"
            >
              View Main Event Schedule &rarr;
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
