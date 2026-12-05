export const DOCUMENT_TYPES = [
  {
    id: "student_id",
    index: "01",
    label: "Student ID Card Photo",
    hint: "Foto KTM atau Kartu Pelajar aktif yang terbaca jelas",
  },
  {
    id: "twibbon",
    index: "02",
    label: "Twibbon Proof",
    hint: "Screenshot unggahan Twibbon resmi OGIP 2027 di akun utama",
  },
  {
    id: "social_follow",
    index: "03",
    label: "Social Media Follow",
    hint: "Bukti sudah mengikuti Instagram @ogip2027 dan @hmtm.upnyk",
  },
  {
    id: "ig_story",
    index: "04",
    label: "Instagram Story Share",
    hint: "Bukti membagikan poster resmi OGIP 2027 di Instagram Story",
  },
  {
    id: "like_repost",
    index: "05",
    label: "Like and Repost",
    hint: "Bukti like dan repost publikasi utama OGIP 2027",
  },
] as const;

export type DocumentTypeId = (typeof DOCUMENT_TYPES)[number]["id"];

export const OGIP_LINKS = {
  instagramOgip: "https://www.instagram.com/ogip2027/",
  instagramOgipHandle: "@ogip2027",
  instagramHmtm: "https://www.instagram.com/hmtm.upnyk/",
  instagramHmtmHandle: "@hmtm.upnyk",
  defaultTwibbonGuide: "https://www.ogip2026.id/home",
} as const;

export const PAYMENT_ACCOUNTS = {
  national: {
    currency: "IDR" as const,
    bankName: "Bank Mandiri",
    accountNumber: "1370020270019",
    accountHolder: "HMTM UPN Veteran Yogyakarta - OGIP 2027",
    noteFormat: "OGIP2027 - Cabang Lomba - Nama Tim",
  },
  international: {
    currency: "USD" as const,
    bankName: "Bank Mandiri (SWIFT: BMRIIDJA)",
    accountNumber: "1370020270027",
    accountHolder: "HMTM UPN Veteran Yogyakarta - OGIP 2027",
    noteFormat: "OGIP2027 - Competition - Team Name",
  },
} as const;

export const DEFAULT_COMPETITIONS = [
  {
    slug: "international-paper-poster",
    name: "International Paper & Poster Competition",
    description:
      "Presentasi karya tulis ilmiah dan poster riset inovasi energi berkelanjutan serta teknik perminyakan di hadapan panelis industri dan akademisi.",
    feeIdr: 250000,
    feeUsd: 25,
    sharedPriceGroup: true,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-paper-poster",
    sortOrder: 1,
  },
  {
    slug: "international-oil-rig-design",
    name: "International Oil Rig Design Competition",
    description:
      "Perancangan konstruksi dan sistem operasi anjungan pengeboran lepas pantai maupun darat yang aman, efisien, dan berorientasi lingkungan.",
    feeIdr: 300000,
    feeUsd: 30,
    sharedPriceGroup: false,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-rig-design",
    sortOrder: 2,
  },
  {
    slug: "international-mud-design",
    name: "International Mud Design Competition",
    description:
      "Formulasi dan optimasi sistem fluida pengeboran untuk menjaga kestabilan lubang sumur pada kondisi tekanan dan temperatur menantang.",
    feeIdr: 275000,
    feeUsd: 28,
    sharedPriceGroup: false,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-mud-design",
    sortOrder: 3,
  },
  {
    slug: "international-smart-competition",
    name: "International Smart Competition",
    description:
      "Kompetisi cerdas cermat cepat-tepat tingkat internasional mencakup teknik reservoir, pengeboran, produksi, geologi, dan keekonomian migas.",
    feeIdr: 250000,
    feeUsd: 25,
    sharedPriceGroup: true,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-smart-comp",
    sortOrder: 4,
  },
  {
    slug: "international-business-case",
    name: "International Business Case Competition",
    description:
      "Analisis strategi bisnis, transisi energi, dan kelayakan investasi korporasi energi global berbasis studi kasus nyata.",
    feeIdr: 250000,
    feeUsd: 25,
    sharedPriceGroup: true,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-business-case",
    sortOrder: 5,
  },
  {
    slug: "plan-of-development",
    name: "Plan of Development (POD) Competition",
    description:
      "Penyusunan rencana pengembangan lapangan migas terpadu meliputi evaluasi subsurface, fasilitas permukaan, keekonomian, dan aspek HSE.",
    feeIdr: 325000,
    feeUsd: 35,
    sharedPriceGroup: false,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-pod",
    sortOrder: 6,
  },
  {
    slug: "international-geothermal-case-study",
    name: "International Geothermal Case Study Competition",
    description:
      "Studi kasus eksplorasi dan pemanfaatan lapangan panas bumi untuk mendukung ketahanan energi bersih masa depan.",
    feeIdr: 250000,
    feeUsd: 25,
    sharedPriceGroup: true,
    twibbonGuideUrl: "https://www.instagram.com/ogip2027/",
    communityGroupUrl: "https://chat.whatsapp.com/ogip2027-geothermal",
    sortOrder: 7,
  },
] as const;

export const REGISTRATION_STEPS = [
  { number: 1, code: "01", title: "Pilih cabang lomba" },
  { number: 2, code: "02", title: "Informasi tim" },
  { number: 3, code: "03", title: "Data anggota" },
  { number: 4, code: "04", title: "Unggah 5 berkas" },
  { number: 5, code: "05", title: "Pembayaran" },
] as const;

export function formatFee(amount: number, currency: "IDR" | "USD"): string {
  if (currency === "USD") {
    return `USD ${amount.toLocaleString("en-US")}`;
  }
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function statusMeta(status: string): {
  label: string;
  tone: "neutral" | "amber" | "red" | "green";
  summary: string;
} {
  switch (status) {
    case "menunggu_verifikasi":
      return {
        label: "Menunggu Verifikasi",
        tone: "amber",
        summary: "Sudah terkirim dan sedang diperiksa oleh panitia OGIP 2027.",
      };
    case "perlu_revisi":
      return {
        label: "Perlu Revisi",
        tone: "red",
        summary: "Panitia memberikan catatan perbaikan. Perbarui bagian terkait lalu kirim ulang.",
      };
    case "terverifikasi":
      return {
        label: "Terverifikasi",
        tone: "green",
        summary: "Seluruh berkas anggota tim telah diperiksa dan disetujui panitia.",
      };
    case "lunas":
      return {
        label: "Lunas",
        tone: "green",
        summary: "Pembayaran pendaftaran tim telah cocok dan dinyatakan lunas.",
      };
    default:
      return {
        label: "Draft",
        tone: "neutral",
        summary: "Progres tersimpan sebagai draft dan belum dikirim ke panitia.",
      };
  }
}
