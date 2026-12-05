import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <defs>
        <linearGradient
          id="ogip-mark-flame"
          x1="20"
          y1="4"
          x2="20"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5B77E" />
          <stop offset="52%" stopColor="#F2A359" />
          <stop offset="100%" stopColor="#B85A72" />
        </linearGradient>
      </defs>
      {/* Flame / oil-drop silhouette inspired by OGIP 2027 emblem */}
      <path
        d="M20 3.5C20 3.5 31 14.2 31 23.2C31 29.5 26.1 34.5 20 34.5C13.9 34.5 9 29.5 9 23.2C9 14.2 20 3.5 20 3.5Z"
        fill="url(#ogip-mark-flame)"
      />
      {/* Inner stylized derrick tower */}
      <path
        d="M20 11L15.2 29.5H24.8L20 11Z"
        fill="#240D30"
        fillOpacity="0.88"
      />
      <path
        d="M16.8 23.5L23.2 23.5M17.8 19.2L22.2 19.2M16 28L23 22M24 28L17 22"
        stroke="#F5B77E"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
