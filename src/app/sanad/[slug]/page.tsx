import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SanadJalurPage } from '@/components/165/sanad-page-view'
import { SANAD_PAGES, getSanadPage, jalurOf } from '@/lib/sanad-slugs'

// 165 — halaman sanad detail per-jalur (statis, crawlable, display-only).
// Satu slug = satu jalur terekam; konten dirender dari sanad-data.ts apa adanya.

export function generateStaticParams() {
  return SANAD_PAGES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const def = getSanadPage(slug)
  if (!def) return { title: 'Halaman sanad tidak ditemukan' }
  const jalur = jalurOf(def)
  const title = `Sanad TQN ${def.title} — ${jalur.shortName}`
  return {
    title,
    description: def.metaDescription,
    alternates: { canonical: `/sanad/${def.slug}` },
    openGraph: {
      title: `${title} · 165`,
      description: def.metaDescription,
      url: `/sanad/${def.slug}`,
      type: 'article',
      siteName: '165',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · 165`,
      description: def.metaDescription,
    },
  }
}

export default async function SanadDetailRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const def = getSanadPage(slug)
  if (!def) notFound()
  return <SanadJalurPage def={def} />
}
