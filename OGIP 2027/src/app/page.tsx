import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, FileCheck2, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  DOCUMENT_TYPES,
  formatFee,
  OGIP_LINKS,
} from "@/lib/ogip-constants";
import { getSession, hasPermission } from "@/lib/session";
import { listActiveCompetitions } from "@/services/ogip.service";

const FLOW_OVERVIEW = [
  {
    code: "01",
    title: "Daftar atau masuk akun ketua tim",
    detail: "Satu akun mewakili ketua tim untuk mengelola pendaftaran timnya.",
  },
  {
    code: "02",
    title: "Pilih 1 cabang kompetisi OGIP 2027",
    detail: "Tersedia 7 cabang internasional. Pilihan dikunci setelah dikonfirmasi.",
  },
  {
    code: "03",
    title: "Isi informasi tim dan kuota 3–5 anggota",
    detail: "Tentukan nama tim, institusi, kategori National/International, dan jumlah anggota.",
  },
  {
    code: "04",
    title: "Lengkapi anggota dan unggah 5 berkas wajib",
    detail: "Data ketua terisi otomatis. Gambar besar dikecilkan otomatis di browser.",
  },
  {
    code: "05",
    title: "Pembayaran dan verifikasi dua jalur",
    detail: "Salin rekening 1-klik, unggah bukti bayar, lalu pantau status berkas dan pembayaran.",
  },
] as const;

export default async function HomePage() {
  const [session, activeCompetitions] = await Promise.all([
    getSession(),
    listActiveCompetitions(),
  ]);

  const isAdmin = session
    ? await hasPermission(session.user.id, { ogip: ["manage"] })
    : false;

  return (
    <div className="min-h-svh">
      <header className="border-b bg-card/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <Brand />
          <nav aria-label="Navigasi utama" className="flex items-center gap-3">
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex min-h-11 items-center gap-1.5 px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>Panitia</span>
              </Link>
            )}
            {session ? (
              <Button asChild className="min-h-11">
                <Link href="/app">
                  Buka portal tim
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Masuk
                </Link>
                <Button asChild className="min-h-11">
                  <Link href="/sign-up">Daftar akun ketua tim</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16">
        {/* Asymmetric split hero */}
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-mono tabular-nums">19th edition / 2027</span>
              <span>UPN Veteran Yogyakarta</span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-foreground sm:text-5xl">
              Oil and Gas Intellectual Parade 2027
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Portal resmi pendaftaran tim dan verifikasi pembayaran OGIP 2027
              oleh HMTM Teknik Perminyakan UPN Veteran Yogyakarta. Ketua tim
              membuat akun terlebih dahulu, memilih satu cabang kompetisi, lalu
              melengkapi anggota (3 hingga 5 orang) secara bertahap dengan
              penyimpanan draft.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="min-h-11">
                <Link href={session ? "/app" : "/sign-up"}>
                  {session ? "Lanjutkan pendaftaran tim" : "Daftar akun ketua tim"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              {!session && (
                <Button asChild variant="outline" size="lg" className="min-h-11">
                  <Link href="/sign-in">Sudah punya akun? Masuk</Link>
                </Button>
              )}
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t pt-6">
              <div>
                <dt className="text-xs text-muted-foreground">Cabang lomba</dt>
                <dd className="mt-1 font-mono text-xl font-medium tabular-nums">
                  {activeCompetitions.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Kuota anggota</dt>
                <dd className="mt-1 font-mono text-xl font-medium tabular-nums">
                  3–5 orang
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Kategori tim</dt>
                <dd className="mt-1 font-mono text-xl font-medium tabular-nums">
                  IDR / USD
                </dd>
              </div>
            </dl>
          </div>

          {/* Moment 1: Precision 5-step registration dossier */}
          <div className="rounded-xl border bg-card">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <span className="text-sm font-medium text-foreground">
                Alur pendaftaran 5 langkah
              </span>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                01 — 05
              </span>
            </div>
            <ol className="divide-y">
              {FLOW_OVERVIEW.map((step) => (
                <li key={step.code} className="flex items-start gap-4 px-6 py-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border bg-muted font-mono text-xs font-medium text-foreground tabular-nums">
                    {step.code}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex items-center justify-between border-t bg-muted/50 px-6 py-3.5 text-xs text-muted-foreground">
              <span>Status berkas dan pembayaran diperiksa terpisah</span>
              <span className="font-mono">Auto-save draft</span>
            </div>
          </div>
        </section>

        {/* Preparation guide for the 5 required documents */}
        <section
          aria-labelledby="persiapan-berkas"
          className="mt-16 rounded-xl border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
            <div>
              <p className="font-mono text-xs text-muted-foreground">
                Persiapan berkas anggota
              </p>
              <h2
                id="persiapan-berkas"
                className="mt-1 text-xl font-semibold tracking-tight"
              >
                Siapkan 5 berkas gambar untuk setiap anggota tim
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                Setiap anggota tim (termasuk ketua tim) mengunggah 5 gambar
                berformat JPG, PNG, atau WebP maksimal 5 MB per berkas. Foto
                berukuran besar otomatis dikecilkan di browser saat dipilih.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={OGIP_LINKS.instagramOgip}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-background px-3.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>Instagram {OGIP_LINKS.instagramOgipHandle}</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
              <a
                href={OGIP_LINKS.instagramHmtm}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border bg-background px-3.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>Instagram {OGIP_LINKS.instagramHmtmHandle}</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DOCUMENT_TYPES.map((doc) => (
              <div
                key={doc.id}
                className="rounded-lg border bg-background p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {doc.index}
                  </span>
                  <FileCheck2
                    className="size-4 text-muted-foreground"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-sm font-medium text-foreground">
                  {doc.label}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {doc.hint}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Catalog of the 7 OGIP 2027 Competitions */}
        <section aria-labelledby="daftar-cabang" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-muted-foreground tabular-nums">
                Katalog kompetisi / 01–0{activeCompetitions.length}
              </p>
              <h2
                id="daftar-cabang"
                className="mt-1 text-2xl font-semibold tracking-tight"
              >
                Tujuh cabang perlombaan internasional OGIP 2027
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Daftar akun ketua tim terlebih dahulu sebelum mengunci pilihan cabang
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {activeCompetitions.map((comp, idx) => (
              <article
                key={comp.id}
                className="flex flex-col justify-between rounded-xl border bg-card p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      3–5 anggota / tim
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                    {comp.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {comp.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="block text-xs text-muted-foreground">
                        National
                      </span>
                      <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                        {formatFee(comp.feeIdr, "IDR")}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-muted-foreground">
                        International
                      </span>
                      <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                        {formatFee(comp.feeUsd, "USD")}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Check className="size-3.5 text-primary" aria-hidden="true" />
                    <span>Pendaftaran dibuka</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground sm:px-8">
          <span>
            OGIP 2027 — Himpunan Mahasiswa Teknik Perminyakan UPN Veteran
            Yogyakarta
          </span>
          <span>SPE UPN-SC · IATMI-SM · INAGA-SM · Patrapala</span>
        </div>
      </footer>
    </div>
  );
}
