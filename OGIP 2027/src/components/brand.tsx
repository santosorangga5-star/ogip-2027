import Link from "next/link";
import { Compass } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-3 rounded-md font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      aria-label={`${siteConfig.name} beranda`}
    >
      <span className="flex size-9 items-center justify-center rounded-lg border bg-foreground text-background">
        <Compass className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-foreground">
          {siteConfig.name}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          HMTM UPNVY
        </span>
      </span>
    </Link>
  );
}
