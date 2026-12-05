import { Award, CalendarDays, Compass, Trophy } from "lucide-react";
import { collaborators, ogipMeta } from "@/data/ogip-2027";

const stats = [
  {
    icon: Compass,
    value: "19th",
    label: "Annual Edition",
    detail: "Continuous international heritage since UPNVY's inaugural parade",
  },
  {
    icon: Trophy,
    value: "8 Tracks",
    label: "Competitions",
    detail: "7 International engineering & business tracks + National Energy Debate",
  },
  {
    icon: CalendarDays,
    value: "6 Events",
    label: "Pre to Post-Events",
    detail: "Social action, company visits, CEO Talk, software training & gala",
  },
  {
    icon: Award,
    value: "Rp 80.5M+",
    label: "Total Prize Pool",
    detail: "Cash prizes, official trophies & international certificates",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="ogip-facet-bg relative scroll-mt-20 border-b border-ogip-blush-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Editorial Story Column */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-ogip-magenta/25 bg-ogip-magenta/10 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-ogip-magenta uppercase">
              About OGIP 2027
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ogip-plum-deep sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Fostering Global Excellence,{" "}
              <span className="font-editorial font-medium italic text-ogip-magenta">
                Rising Beyond
              </span>{" "}
              Every Frontier
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ogip-plum-deep/85 sm:text-lg">
              The <strong>Oil &amp; Gas Intellectual Parade (OGIP)</strong> is
              the flagship annual international event hosted by the{" "}
              <strong>
                Petroleum Engineering Department of UPN &ldquo;Veteran&rdquo;
                Yogyakarta
              </strong>{" "}
              that unites undergraduate innovators, academics, and global energy
              leaders.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ogip-plum-deep/80">
              Entering its <strong>19th edition</strong> in 2027 under the theme{" "}
              <strong>&ldquo;Rise Beyond&rdquo;</strong>, OGIP brings together{" "}
              <strong>HMTM UPNVY</strong> in collaboration with{" "}
              <strong>SPE UPN-SC</strong>, <strong>IATMI-SM</strong>,{" "}
              <strong>INAGA-SM UPNVY</strong>, and{" "}
              <strong>Patrapala Petroleum Adventure</strong>&mdash;delivering
              eight competitive engineering &amp; strategic arenas alongside CEO
              Talks, hands-on software training, company visits, and social
              stewardship.
            </p>

            {/* Official Hashtag Strip */}
            <div className="mt-7 flex flex-wrap gap-2">
              {ogipMeta.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-ogip-blush-border bg-white/85 px-2.5 py-1 font-mono text-xs font-semibold text-ogip-plum"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2x2 Key Metrics Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-ogip-blush-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ogip-magenta/40 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ogip-plum/10 text-ogip-plum transition-colors group-hover:bg-ogip-plum group-hover:text-ogip-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-display text-3xl font-black tracking-tight text-ogip-plum-deep">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-ogip-magenta">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Collaborator Ribbon */}
        <div className="mt-14 rounded-2xl border border-ogip-blush-border bg-white/90 p-5 sm:p-6">
          <p className="text-center text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
            Hosted &amp; Organized in Collaboration With
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {collaborators.map((org) => (
              <div
                key={org.acronym}
                className="flex items-center gap-2 rounded-xl border border-ogip-blush-border bg-ogip-blush px-4 py-2 text-sm font-bold text-ogip-plum-deep"
              >
                <span className="h-2 w-2 rounded-full bg-ogip-gold" />
                <span>{org.acronym}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
