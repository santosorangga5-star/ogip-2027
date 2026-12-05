import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { competitions, events, ogipMeta } from "@/data/ogip-2027";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ogip-plum-deep text-ogip-blush">
      {/* Animated Dusk Wave Crest Transition */}
      <div aria-hidden="true" className="w-full overflow-hidden bg-white leading-none">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-16 w-full sm:h-24"
        >
          <path
            className="animate-ogip-wave-slow"
            d="M-40 52 Q220 12 480 48 T1020 44 T1480 38 L1480 110 L-40 110 Z"
            fill="#8E3B63"
            fillOpacity="0.35"
          />
          <path
            className="animate-ogip-wave-mid"
            d="M-40 68 Q260 32 560 66 T1160 58 T1480 64 L1480 110 L-40 110 Z"
            fill="#3B184B"
            fillOpacity="0.78"
          />
          <path
            d="M0 80 Q360 44 720 76 T1440 72 L1440 110 L0 110 Z"
            fill="#240D30"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Address Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-ogip-blush">
                  OGIP <span className="text-ogip-gold">2027</span>
                </p>
                <p className="text-xs font-semibold tracking-[0.18em] text-ogip-gold-soft uppercase">
                  {ogipMeta.edition} &middot; {ogipMeta.themeTitle}
                </p>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-ogip-blush/80">
              {ogipMeta.fullName} &mdash; hosted by the{" "}
              {ogipMeta.host}.
            </p>

            <div className="mt-5 flex items-start gap-2.5 text-sm text-ogip-blush/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ogip-gold" />
              <span>{ogipMeta.address}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {ogipMeta.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-ogip-blush transition-colors hover:border-ogip-gold/50 hover:text-ogip-gold-soft"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Competitions Quick Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-ogip-gold-soft uppercase">
              Competitions
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {competitions.map((comp) => (
                <li key={comp.slug}>
                  <Link
                    href={`/competitions/${comp.slug}`}
                    className="text-sm text-ogip-blush/80 transition-colors hover:text-ogip-gold-soft"
                  >
                    {comp.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Events & Portal Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-ogip-gold-soft uppercase">
              Events &amp; Portal
            </h3>
            <ul className="mt-4 space-y-2">
              {events.map((ev) => (
                <li key={ev.id}>
                  <Link
                    href="/#events"
                    className="text-sm text-ogip-blush/80 transition-colors hover:text-ogip-gold-soft"
                  >
                    {ev.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/sign-up"
                className="inline-flex h-10 items-center rounded-lg bg-ogip-gold px-4 text-xs font-bold text-ogip-plum-deep transition-colors hover:bg-ogip-gold-soft"
              >
                Register Team
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex h-10 items-center rounded-lg border border-white/20 px-4 text-xs font-semibold text-ogip-blush transition-colors hover:bg-white/10"
              >
                Participant Login
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-ogip-blush/65 sm:flex-row">
          <p>
            &copy; 2027 Oil &amp; Gas Intellectual Parade (OGIP 2027) &mdash;
            HMTM UPN &ldquo;Veteran&rdquo; Yogyakarta.
          </p>
          <p className="font-mono text-ogip-gold-soft/85">
            #RISEBEYOND &middot; #MENGGEMADIUDARA
          </p>
        </div>
      </div>
    </footer>
  );
}
