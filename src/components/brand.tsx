import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ogip/BrandMark";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-sm font-display font-extrabold tracking-tight text-ogip-plum-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      aria-label={`${siteConfig.name} home`}
    >
      <BrandMark className="h-8 w-8" />
      <span>
        {siteConfig.name}
        <span className="ml-2 font-editorial text-sm font-medium italic text-ogip-magenta">
          Rise Beyond
        </span>
      </span>
    </Link>
  );
}
