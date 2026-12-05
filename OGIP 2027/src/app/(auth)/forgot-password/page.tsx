"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Masukkan alamat email terdaftar yang valid.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="w-full max-w-md rounded-xl border bg-card p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between border-b pb-4">
        <span className="font-mono text-xs text-muted-foreground">
          PEMULIHAN AKSES
        </span>
        <span className="text-xs text-muted-foreground">OGIP 2027</span>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight">
        Atur ulang kata sandi
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Masukkan email akun ketua tim untuk menerima instruksi pemulihan kata
        sandi.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-lg border bg-muted/60 p-4 text-sm leading-6 text-foreground"
        >
          <div className="flex items-start gap-2.5">
            <Check
              className="mt-1 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p>
              Jika alamat email tersebut terdaftar pada portal OGIP 2027, tautan
              pemulihan kata sandi akan dikirimkan ke kotak masuk Anda.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reset-email">Email terdaftar</Label>
            <Input
              id="reset-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@kampus.ac.id"
              className="min-h-11"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "reset-err" : undefined}
            />
            {error && (
              <p id="reset-err" className="text-xs text-destructive">
                {error}
              </p>
            )}
          </div>
          <Button type="submit" size="lg" className="min-h-11 w-full">
            Kirim tautan pemulihan
          </Button>
        </form>
      )}

      <div className="mt-6 border-t pt-4">
        <Link
          href="/sign-in"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali ke halaman masuk
        </Link>
      </div>
    </div>
  );
}
