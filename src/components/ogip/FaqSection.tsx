"use client";

import { useState } from "react";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
import { globalFaqs, ogipMeta } from "@/data/ogip-2027";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="ogip-facet-bg scroll-mt-20 border-t border-ogip-blush-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Accordion */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-ogip-magenta/25 bg-ogip-magenta/10 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-magenta uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl">
              Everything Your Team Needs to Know
            </h2>

            <div className="mt-8 space-y-3">
              {globalFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `ogip-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-ogip-blush-border bg-white shadow-xs transition-colors hover:border-ogip-magenta/35"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-ogip-plum-deep sm:px-6 sm:py-5"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-ogip-magenta transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    <div
                      id={panelId}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-200 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-ogip-blush-border/80 px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Contact Support Card */}
          <div className="lg:col-span-5">
            <div className="ogip-plum-facet-bg sticky top-24 rounded-2xl border border-white/15 p-6 text-ogip-blush shadow-xl sm:p-8">
              <p className="text-xs font-bold tracking-[0.18em] text-ogip-gold-soft uppercase">
                Need Assistance?
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold">
                Contact the OGIP 2027 Committee
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ogip-blush/85">
                Have questions about eligibility, international delegate
                hospitality, or guidebook requirements? Reach our contact
                persons directly.
              </p>

              <div className="mt-6 space-y-4">
                {ogipMeta.contacts.map((person) => (
                  <div
                    key={person.phone}
                    className="rounded-xl border border-white/14 bg-white/8 p-4"
                  >
                    <p className="font-display text-base font-bold text-ogip-blush">
                      {person.name}
                    </p>
                    <p className="text-xs text-ogip-gold-soft">{person.role}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={person.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ogip-gold px-3 py-1.5 text-xs font-bold text-ogip-plum-deep transition-colors hover:bg-ogip-gold-soft"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={`tel:${person.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-ogip-blush transition-colors hover:bg-white/10"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {person.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <a
                  href={`mailto:${ogipMeta.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ogip-gold-soft hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  {ogipMeta.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
