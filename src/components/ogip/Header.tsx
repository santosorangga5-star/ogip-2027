"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Competitions", href: "/#categories" },
  { label: "Events", href: "/#events" },
  { label: "Prizes", href: "/#prizes" },
  { label: "Timeline", href: "/#schedule" },
  { label: "FAQ", href: "/#faq" },
] as const;

interface HeaderProps {
  solidByDefault?: boolean;
}

export function Header({ solidByDefault = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (solidByDefault) return;

    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidByDefault]);

  const isSolid = solidByDefault || scrolled;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isSolid
            ? "border-b border-white/12 bg-ogip-plum-deep/92 py-3 shadow-lg shadow-ogip-plum-deep/25 backdrop-blur-md"
            : "bg-transparent py-4",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ogip-gold"
          >
            <BrandMark className="transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight text-ogip-blush">
                OGIP <span className="text-ogip-gold">2027</span>
              </span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-ogip-gold-soft/90 uppercase">
                Rise Beyond
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-ogip-blush/90 transition-colors hover:bg-white/10 hover:text-ogip-gold-soft focus-visible:outline-2 focus-visible:outline-ogip-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/sign-in"
              className="rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold text-ogip-blush transition-colors hover:border-ogip-gold-soft/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-ogip-gold"
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg bg-ogip-gold px-4 py-2 text-sm font-bold text-ogip-plum-deep shadow-md shadow-ogip-gold/25 transition-all hover:bg-ogip-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ogip-gold"
            >
              Register now
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-ogip-blush transition-colors hover:bg-white/15 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-ogip-plum-deep/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-white/12 bg-ogip-plum-deep p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <BrandMark className="h-8 w-8" />
                  <span className="font-display text-lg font-extrabold text-ogip-blush">
                    OGIP <span className="text-ogip-gold">2027</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ogip-blush/85 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3.5 py-3 text-base font-medium text-ogip-blush/90 transition-colors hover:bg-white/10 hover:text-ogip-gold-soft"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <Link
                href="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 text-sm font-semibold text-ogip-blush transition-colors hover:bg-white/10"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-ogip-gold text-sm font-bold text-ogip-plum-deep transition-colors hover:bg-ogip-gold-soft"
              >
                Register now
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
