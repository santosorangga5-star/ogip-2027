import { Building2, Handshake, Mail } from "lucide-react";
import { collaborators, ogipMeta } from "@/data/ogip-2027";

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-ogip-plum/20 bg-ogip-plum/8 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-plum uppercase">
            Organizers &amp; Collaborators
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl">
            Powered by UPNVY&rsquo;s Energy Community
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Hosted by the Petroleum Engineering Department of{" "}
            {ogipMeta.university} in collaboration with leading student chapters
            and communities.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {collaborators.map((org) => (
            <div
              key={org.acronym}
              className="flex flex-col justify-between rounded-2xl border border-ogip-blush-border bg-ogip-blush/45 p-5 text-center transition-all hover:border-ogip-magenta/40 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ogip-plum text-ogip-gold">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 font-display text-base font-extrabold text-ogip-plum-deep">
                  {org.acronym}
                </h3>
                <p className="mt-1 text-xs font-bold text-ogip-magenta">
                  {org.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {org.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Sponsorship & Media Partner Callout */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-ogip-blush-border bg-ogip-blush p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ogip-magenta text-ogip-blush">
              <Handshake className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-ogip-plum-deep">
                Partner With OGIP 2027
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Join us as an Industry Sponsor, Knowledge Partner, or Media
                Partner to connect with top energy talent across Indonesia and
                abroad.
              </p>
            </div>
          </div>
          <a
            href={`mailto:${ogipMeta.email}?subject=OGIP%202027%20Partnership%20Inquiry`}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-ogip-plum px-5 text-sm font-bold text-ogip-blush transition-colors hover:bg-ogip-plum-mid"
          >
            <Mail className="h-4 w-4 text-ogip-gold" />
            Become a Partner
          </a>
        </div>
      </div>
    </section>
  );
}
