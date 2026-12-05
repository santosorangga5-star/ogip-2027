"use client";

import { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Sparkles, X } from "lucide-react";
import { events, type EventItem } from "@/data/ogip-2027";
import { cn } from "@/lib/utils";

const stageColors: Record<EventItem["stage"], string> = {
  "Pre-Event": "border-ogip-magenta/30 bg-ogip-magenta/10 text-ogip-magenta",
  "Main Event": "border-ogip-gold-deep/35 bg-ogip-gold/20 text-ogip-plum-deep",
  "Post-Event": "border-ogip-plum/25 bg-ogip-plum/10 text-ogip-plum",
};

export function EventsSection() {
  const [selected, setSelected] = useState<EventItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="events"
      className="ogip-facet-bg scroll-mt-20 border-y border-ogip-blush-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-ogip-magenta/25 bg-ogip-magenta/10 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-magenta uppercase">
            Events Series
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl">
            From Social Impact to the Yogyakarta Gala
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Beyond the eight competition stages, OGIP 2027 curates six flagship
            experiences connecting students with industry leaders, field
            operations, and local communities.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => setSelected(event)}
              className="group flex flex-col justify-between rounded-2xl border border-ogip-blush-border bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-ogip-magenta/45 hover:shadow-lg hover:shadow-ogip-plum/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ogip-magenta"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-0.5 text-xs font-bold",
                      stageColors[event.stage],
                    )}
                  >
                    {event.stage}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-ogip-magenta" />
                    {event.date}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ogip-plum-deep transition-colors group-hover:text-ogip-magenta">
                  {event.title}
                </h3>

                {event.theme && (
                  <p className="mt-1.5 font-editorial text-sm italic text-ogip-plum/80">
                    &ldquo;{event.theme}&rdquo;
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {event.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ogip-blush-border pt-4 text-sm font-bold text-ogip-plum group-hover:text-ogip-magenta">
                <span>Read Event Overview</span>
                <span aria-hidden="true">&rarr;</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Event Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
        >
          <div
            className="fixed inset-0 bg-ogip-plum-deep/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-ogip-blush-border bg-white shadow-2xl">
            <div className="ogip-plum-facet-bg flex items-start justify-between gap-4 p-6 text-ogip-blush">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ogip-gold/20 px-3 py-0.5 text-xs font-bold text-ogip-gold-soft">
                  <Sparkles className="h-3 w-3" />
                  {selected.stage} &middot; {selected.date}
                </span>
                <h3
                  id="event-modal-title"
                  className="mt-2.5 font-display text-2xl font-extrabold text-ogip-blush"
                >
                  {selected.title}
                </h3>
                {selected.theme && (
                  <p className="mt-1 font-editorial text-sm italic text-ogip-gold-soft">
                    &ldquo;{selected.theme}&rdquo;
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close event dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ogip-blush transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-base leading-relaxed text-ogip-plum-deep/85">
                {selected.details}
              </p>

              <div className="mt-5 rounded-xl border border-ogip-blush-border bg-ogip-blush/60 p-4">
                <p className="text-xs font-bold tracking-[0.14em] text-ogip-plum uppercase">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ogip-plum-deep/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ogip-magenta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-ogip-plum px-5 text-sm font-bold text-ogip-blush transition-colors hover:bg-ogip-plum-mid"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
