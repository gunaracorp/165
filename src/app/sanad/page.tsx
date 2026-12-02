import type { Metadata } from 'next'
import { SanadIndexPage } from '@/components/165/sanad-page-view'

// 165 — halaman indeks Sanad per-jalur (statis, crawlable, display-only)
// Permintaan Founder (2 Des 2026): "harus ada halaman sanad TQN abah haji
// kaduparasi, dan TQN abah krawanggana karawang".

export const metadata: Metadata = {
  title: 'Halaman Sanad TQN — Abah Haji Kaduparasi & Abah Karawanggana',
  description:
    'Halaman sanad TQN per-jalur yang terekam: Jalur Al-Bantani (Abah Haji Kaduparasi — Syekh Ahmad Sukanta bin Salmin, Kaduparasi, Labuan, Banten) dan Jalur Karawang (Abah Karawanggana — Cikangkung, Rengasdengklok, Karawang) naik ke Syekh Khatib Sambas hingga Rasulullah ﷺ — direkam apa adanya, ber-sumber, display-only.',
  alternates: { canonical: '/sanad' },
  openGraph: {
    title: 'Halaman Sanad TQN — Abah Haji Kaduparasi & Abah Karawanggana · 165',
    description:
      'Rantai sanad TQN per-jalur, direkam apa adanya dari sumber teridentifikasi — dari mursyid terminal naik ke atas hingga Rasulullah ﷺ.',
    url: '/sanad',
    type: 'website',
    siteName: '165',
  },
}

export default function SanadIndexRoute() {
  return <SanadIndexPage />
}
