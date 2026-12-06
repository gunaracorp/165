// ============================================================
// 165 — formatting helpers (CLIENT-SAFE)
// Dipakai komponen browser (blog, CMS panels). Sengaja dipisah dari
// @/lib/cms supaya panel client tidak menyeret modul server (Prisma,
// node:fs) ke bundle browser — akar gagal build Turbopack.
// ============================================================

// ---------- formatting ----------
export function fmtDateTime(d: Date | string | null | undefined): string {
  if (!d) return '—'
  const date = typeof d === 'string' ? new Date(d) : d
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(date)
}

export function fmtDate(d: Date | string | null | undefined): string {
  if (!d) return '—'
  const date = typeof d === 'string' ? new Date(d) : d
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(date)
}
