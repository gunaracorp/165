// 165 — PETA SLUG HALAMAN SANAD PER-JALUR (statis, crawlable, display-only)
//
// Permintaan langsung Founder (sesi 2 Des 2026): "harus ada halaman sanad
// TQN abah haji kaduparasi, dan TQN abah krawanggana karawang".
//
// DISIPLIN (Master Directive §15 — sama dengan sanad-data.ts):
//   - Tidak ada nama/teks sanad yang dikarang. Setiap nama, laqab, tempat,
//     dan tanggal di bawah adalah yang TEREKAM pada sumber teridentifikasi
//     (S1–S9 pada sanad-data.ts + dossier komunitas 165-SRC-000012).
//   - Halaman hanya MERENDER rantai yang sudah terekam (chainFor) —
//     tidak menggabung, memprediksi, atau melegitimasi apa pun.

import type { SanadJalur } from './sanad-data'
import { SANAD_JALUR } from './sanad-data'

export type SanadPageDef = {
  slug: string
  jalurKey: SanadJalur['key']
  /** judul halaman — laqab tempat yang dipakai pendiri & komunitas */
  title: string
  /** baris identitas: seluruh penamaan yang terekam, ber-sumber */
  identityLine: string
  /** judul Arab jalur — sama dengan SanadDiagram */
  titleAr: string
  /** peringkat terminal + entitas DB seperti terekam */
  terminalBadge: string
  metaDescription: string
}

export const SANAD_PAGES: SanadPageDef[] = [
  {
    slug: 'abah-kaduparasi',
    jalurKey: 'AL_BANTANI',
    title: 'Abah Haji Kaduparasi',
    identityLine:
      'Syekh KH. Agung Ahmad Sukanta bin Salmin — disebut "Abah Haji Sukanta" oleh pendiri jalur (S1); "Syekh Ahmad Sukanta Salmin Labuan al-Banteni RA, 1935 M/1356 H – 2015 M/1436 H" (kutipan akademik S4); TQN Asnawiyah Pandeglang (rekaman komunitas S6) — Kaduparasi, Labuan, Pandeglang, Banten.',
    titleAr: 'مَسْلَكُ البَنْتَانِيِّ الكَادُوبَرَاسِيِّ',
    terminalBadge: 'S1 #39b · 165-SANAD-000002',
    metaDescription:
      'Sanad TQN Jalur Al-Bantani dari Abah Haji Kaduparasi — Syekh KH. Agung Ahmad Sukanta bin Salmin (Kaduparasi, Labuan, Pandeglang, Banten, 1935–2015) naik ke #38 Mama Kadzim Asnawi, #34 Syekh Khatib Sambas, hingga Rasulullah ﷺ — direkam apa adanya, display-only.',
  },
  {
    slug: 'abah-karawanggana',
    jalurKey: 'KARAWANG',
    title: 'Abah Karawanggana',
    identityLine:
      '"Al Faqir Kiyai Haji Syekh Abah Gana Karawang" (S1 #39a); varian terekam: "Abah Ganda", "Abah Gana", "Mama Suganda" (S5); "Abah Krawanggana / KH Krawang Ghanna / Abah Cikangkung" (dossier kanal komunitas Ahbaabul Musthofa · grup Ikhwan TQN Cikangkung, 165-SRC-000012) — Dusun Cikangkung Timur, Desa Rengasdengklok Utara, Rengasdengklok, Karawang, Jawa Barat.',
    titleAr: 'مَسْلَكُ كَارَاوَانْغ',
    terminalBadge: 'S1 #39a · 165-SANAD-000001',
    metaDescription:
      'Sanad TQN Jalur Karawang dari Abah Karawanggana — Al Faqir Kiyai Haji Syekh Abah Gana Karawang (Dusun Cikangkung Timur, Rengasdengklok, Karawang) naik ke #38 Mama Kadzim Asnawi (Menes, Banten), #34 Syekh Khatib Sambas, hingga Rasulullah ﷺ — direkam apa adanya, display-only.',
  },
  {
    slug: 'abah-anom-suryalaya',
    jalurKey: 'SURYALAYA',
    title: 'Abah Anom Suryalaya',
    identityLine:
      'Syekh KH. Ahmad Shohibulwafa Tajul Arifin "Abah Anom" — silsilah ke-37 penomoran resmi Suryalaya (S2), kesaksian murid (S3); 1 Januari 1915 – 5 September 2011 (S9) — Pondok Pesantren Suryalaya, Pagerageung, Tasikmalaya.',
    titleAr: 'مَسْلَكُ سُورِيَلَايَا',
    terminalBadge: 'S2 ke-37 · 165-SANAD-000003',
    metaDescription:
      'Sanad TQN Jalur Suryalaya dari Abah Anom (Syekh KH. Ahmad Shohibulwafa Tajul Arifin, 1915–2011) naik ke Abah Sepuh, Syaikh Tholhah bin Talabudin, #34 Syekh Khatib Sambas, hingga Rasulullah ﷺ — catatan resmi institusi S2, direkam apa adanya, display-only.',
  },
]

export function getSanadPage(slug: string): SanadPageDef | undefined {
  return SANAD_PAGES.find((p) => p.slug === slug)
}

export function jalurOf(def: SanadPageDef): SanadJalur {
  const j = SANAD_JALUR.find((x) => x.key === def.jalurKey)
  if (!j) throw new Error(`Jalur tidak terekam: ${def.jalurKey}`)
  return j
}
