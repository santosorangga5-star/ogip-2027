"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "password", string>>;

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const signingUp = mode === "sign-up";
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validateClient(data: FormData): FieldErrors {
    const errs: FieldErrors = {};
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Masukkan alamat email aktif yang valid.";
    }
    if (password.length < 8) {
      errs.password = "Kata sandi minimal 8 karakter.";
    }
    if (signingUp) {
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      if (name.length < 2) {
        errs.name = "Masukkan nama lengkap ketua tim.";
      }
      if (!/^[+\d][\d\s()-]{6,23}$/.test(phone)) {
        errs.phone = "Masukkan nomor WhatsApp aktif (contoh: 081234567890).";
      }
    }
    return errs;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const errs = validateClient(data);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setPending(true);
    setError("");
    try {
      const email = String(data.get("email")).trim();
      const password = String(data.get("password"));
      const phone = String(data.get("phone") || "").trim();

      const result = signingUp
        ? await authClient.signUp.email({
            email,
            password,
            name: String(data.get("name")).trim(),
          })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        const msg = (result.error.message || "").toLowerCase();
        if (signingUp && (msg.includes("exist") || msg.includes("already"))) {
          setFieldErrors({
            email: "Email ini sudah terdaftar. Silakan masuk lewat halaman login.",
          });
        } else {
          setError(
            signingUp
              ? result.error.message ||
                  "Akun gagal dibuat. Periksa kembali isian Anda."
              : "Email atau kata sandi tidak sesuai. Periksa kembali lalu coba lagi.",
          );
        }
        return;
      }

      if (signingUp && phone) {
        await fetch("/api/ogip/workspace", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        });
      }

      router.replace(siteConfig.homePath);
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-xl border bg-card p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b pb-4">
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {signingUp ? "01 / Akun ketua tim" : "Portal peserta"}
        </span>
        <span className="text-xs text-muted-foreground">OGIP 2027</span>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {signingUp ? "Daftar akun ketua tim" : "Masuk ke portal tim"}
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {signingUp
          ? "Satu akun mewakili ketua tim untuk memilih cabang lomba, mengisi anggota, dan memantau verifikasi."
          : "Masuk dengan akun ketua tim untuk melanjutkan draft pendaftaran atau memantau status verifikasi."}
      </p>

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-6 space-y-5"
        aria-busy={pending}
        aria-describedby={error ? "auth-error" : undefined}
      >
        <fieldset disabled={pending} className="space-y-4">
          <legend className="sr-only">
            {signingUp ? "Data akun ketua tim" : "Kredensial masuk"}
          </legend>

          {signingUp && (
            <div className="space-y-1.5">
              <Label htmlFor="name">Nama lengkap ketua tim</Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Nama sesuai KTM atau Kartu Pelajar"
                className="min-h-11"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "err-name" : undefined}
              />
              {fieldErrors.name && (
                <p id="err-name" className="text-xs text-destructive">
                  {fieldErrors.name}
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="email">Email ketua tim</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nama@kampus.ac.id"
              className="min-h-11"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "err-email" : undefined}
            />
            {fieldErrors.email && (
              <p id="err-email" className="text-xs text-destructive">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {signingUp && (
            <div className="space-y-1.5">
              <Label htmlFor="phone">Nomor WhatsApp aktif</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="081234567890"
                className="min-h-11 font-mono tabular-nums"
                required
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={
                  fieldErrors.phone ? "err-phone" : "phone-hint"
                }
              />
              {fieldErrors.phone ? (
                <p id="err-phone" className="text-xs text-destructive">
                  {fieldErrors.phone}
                </p>
              ) : (
                <p id="phone-hint" className="text-xs text-muted-foreground">
                  Digunakan untuk kabar otomatis status berkas dan pembayaran.
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="password">Kata sandi</Label>
              {!signingUp && (
                <Link
                  href="/forgot-password"
                  className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  Lupa kata sandi?
                </Link>
              )}
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={signingUp ? "new-password" : "current-password"}
              className="min-h-11"
              required
              minLength={8}
              maxLength={128}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password
                  ? "err-password"
                  : signingUp
                    ? "password-hint"
                    : undefined
              }
            />
            {fieldErrors.password ? (
              <p id="err-password" className="text-xs text-destructive">
                {fieldErrors.password}
              </p>
            ) : signingUp ? (
              <p id="password-hint" className="text-xs text-muted-foreground">
                Minimal 8 karakter.
              </p>
            ) : null}
          </div>

          {error && (
            <p
              id="auth-error"
              role="alert"
              className="rounded-lg border border-destructive/25 bg-destructive/5 p-3 text-sm leading-6 text-destructive"
            >
              {error}
            </p>
          )}

          <Button
            className="min-h-11 w-full"
            type="submit"
            size="lg"
            disabled={pending}
          >
            {pending ? (
              <LoaderCircle
                className="size-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : null}
            {pending
              ? "Memproses"
              : signingUp
                ? "Buat akun dan mulai pendaftaran"
                : "Masuk ke portal"}
            {!pending && <ArrowRight className="size-4" aria-hidden="true" />}
          </Button>
        </fieldset>
      </form>

      <p className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
        {signingUp ? "Sudah memiliki akun ketua tim?" : "Belum memiliki akun tim?"}{" "}
        <Link
          className="rounded-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
          href={signingUp ? "/sign-in" : "/sign-up"}
        >
          {signingUp ? "Masuk di sini" : "Daftar akun ketua tim"}
        </Link>
      </p>
    </div>
  );
}
