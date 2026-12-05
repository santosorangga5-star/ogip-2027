import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { SignOutButton } from "@/components/sign-out-button";
import { hasPermission, requireSession } from "@/lib/session";

export const runtime = "nodejs";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requireSession();
  const isAdmin = await hasPermission(user.id, { ogip: ["manage"] });

  return (
    <div className="min-h-svh">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <Brand />
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <>
                <Link
                  href="/app"
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  Portal peserta
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-muted/60 px-3.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  <span>Dashboard panitia</span>
                </Link>
              </>
            )}
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main
        id="main-content"
        className="mx-auto max-w-6xl px-6 py-8 sm:px-8 sm:py-12"
      >
        {children}
      </main>
    </div>
  );
}
