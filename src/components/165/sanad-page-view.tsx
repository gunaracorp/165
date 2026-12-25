// 165 — HALAMAN SANAD PER-JALUR (server component, zero client JS)
//
// Halaman statis crawlable untuk setiap jalur sanad TQN yang terekam —
// dipinta langsung oleh Founder (2 Des 2026) untuk Abah Haji Kaduparasi
// (Jalur Al-Bantani) dan Abah Karawanggana (Jalur Karawang).
//
// DISIPLIN Master Directive §15: sanad TIDAK dibuat, digabung, diprediksi,
// atau dilegitimasi — halaman ini hanya MERENDER data terekam dari
// src/lib/sanad-data.ts (S1–S9) apa adanya, ber-grade dan ber-sumber.
import Link from 'next/link'
import { CalendarDays, MapPin, ScrollText } from 'lucide-react'
import {
  chainFor,
  SANAD_ARABIC,
  SANAD_JALUR,
  SANAD_POLICY,
  SANAD_SOURCES,
  SANAD_TAFSIR,
  type SanadJalur,
  type SanadNode,
} from '@/lib/sanad-data'
import { SANAD_PAGES, jalurOf, type SanadPageDef } from '@/lib/sanad-slugs'

// ---------- badge server-safe (visual sama dengan ui.tsx, tanpa client JS) ----------
const TONE: Record<string, { bg: string; text: string; border: string }> = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-900', border: 'border-emerald-700/30' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-700/30' },
  sky: { bg: 'bg-sky-50', text: 'text-sky-900', border: 'border-sky-700/30' },
  slate: { bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-400/40' },
}

function LevelBadge({ level }: { level: string }) {
  const t = level === 'A' || level === 'B' ? TONE.emerald : level === 'C' ? TONE.sky : TONE.slate
  return (
    <span
      title={`Tingkat bukti ${level}`}
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold leading-none ${t.bg} ${t.text} ${t.border}`}
    >
      <span aria-hidden className="font-display mr-1">{level}</span>
      Bukti
    </span>
  )
}

function StatusChip({ status }: { status: string }) {
  const t = status === 'DOCUMENTED' ? TONE.emerald : status === 'TRADITIONAL_ACCOUNT' ? TONE.amber : TONE.slate
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-bold leading-none ${t.bg} ${t.text} ${t.border}`}
    >
      <span aria-hidden className="inline-block size-1.5 rounded-full bg-current opacity-70" />
      {status === 'DOCUMENTED' ? 'Terdokumentasi' : status === 'TRADITIONAL_ACCOUNT' ? 'Riwayat Tradisi' : status}
    </span>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--brass)]/40 bg-[var(--brass-soft)]/50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--brass)]">
      {children}
    </span>
  )
}

// ---------- pengelompokan rantai (urutan render: terminal → apex, sesuai S1) ----------
const GROUP_META: Record<string, { title: string; sub?: string }> = {
  terminal: { title: 'Mursyid Terminal — murid-murid langsung #38 yang terekam' },
  banten: {
    title: 'Jalur Banten/Asnawi — #38 Mama Kadzim (Menes) → #35 Abdul Karim Tanara',
    sub: 'Urutan terekam S1: #39 murid #38 · #38 murid #37 · #37 murid #36 · #36 murid #35',
  },
  suryalaya: {
    title: 'Jalur Suryalaya — catatan resmi institusi (ke-37 → ke-35, S2)',
    sub: 'Abah Anom ← Abah Sepuh (pendiri Ponpes Suryalaya 1905) ← Syaikh Tholhah bin Talabudin (Kalisapu, Cirebon)',
  },
  sambas: {
    title: 'Titik Konvergensi — #34 Syekh Khatib Sambas, pendiri TQN',
    sub: 'Penomoran S1 dan penomoran resmi Suryalaya sepakat pada simpul ini',
  },
  spine: {
    title: 'Punggung Bersama — guru-guru di Makkah & Baghdad (#33–#21)',
    sub: 'Rantai kini utuh 1→39 — nomor 20 terisi (S10, arahan Founder 25-12-2026)',
  },
  naqsh: {
    title: 'Penyisipan Naqsabandiyah — Syekh Bahauddin Naqsyaband',
    sub: 'Angka 22 dipakai ulang oleh daftar sumber untuk pendiri Naqsabandiyah — apa adanya',
  },
  qodiriah: {
    title: 'Pondasi Qodiriah — Syekh Abdul Qadir al-Jaelani, putra penerusnya & gurunya',
    sub: '#20 Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani (putra & khalifah penerus #19 — S10, arahan Founder 25-12-2026) · #19 murid #18 Abu Sa’id Mubarak al-Mukharrami — ribat al-Muzaffariyyah, Baghdad',
  },
  baghdad: { title: 'Punggung Sufi Baghdad — Junaid al-Baghdadi & para gurunya (#17–#11)' },
  ahlulbait: {
    title: 'Ahlul Bait — dari Imam Ali bin Musa Ridho ke Sayyidina Ali (#10–#4)',
    sub: 'Rantai keluarga Rasulullah ﷺ: Musa al-Kadhim, Ja’far Shoddiq, Al-Baqir, Zainal Abidin, Imam Husain',
  },
  apex: {
    title: 'Puncak Sanad',
    sub: 'Rasulullah ﷺ menerima dari Jibril ‘alaihissalam, dari Robbul Arbab Subhaanahu wata’aalaa',
  },
}

function spineGroup(node: SanadNode): string {
  if (node.rank === 34) return 'sambas'
  if (node.founderOf === 'NAQSABANDIYAH') return 'naqsh'
  if (node.rank >= 21 && node.rank <= 33) return 'spine'
  if (node.rank >= 18 && node.rank <= 20) return 'qodiriah'
  if (node.rank >= 11 && node.rank <= 17) return 'baghdad'
  if (node.rank >= 4 && node.rank <= 10) return 'ahlulbait'
  return 'apex'
}

function buildGroups(nodes: SanadNode[], isSuryalaya: boolean) {
  const groups: { key: string; nodes: SanadNode[] }[] = []
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i]
    let key: string
    if (i === 0) key = 'terminal'
    else if (isSuryalaya && n.rank >= 35 && n.rank <= 37) key = 'suryalaya'
    else if (!isSuryalaya && n.rank >= 35 && n.rank <= 38) key = 'banten'
    else key = spineGroup(n)
    const last = groups[groups.length - 1]
    if (last && last.key === key) last.nodes.push(n)
    else groups.push({ key, nodes: [n] })
  }
  return groups
}

type Tone = 'apex' | 'rasul' | 'founder' | 'pivot' | 'normal'

function nodeTone(n: SanadNode, isTerminal: boolean): Tone {
  if (n.kind === 'APEX') return 'apex'
  if (n.kind === 'RASUL') return 'rasul'
  if (n.founderOf || isTerminal) return 'founder'
  if (n.rank === 34) return 'pivot'
  return 'normal'
}

function RankPill({ rank, dark }: { rank: number; dark?: boolean }) {
  return (
    <span
      title="Peringkat pada daftar sumber (S1/S2) — termasuk keunikan penomorannya, apa adanya"
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-1.5 font-mono text-[11.5px] font-bold ${
        dark ? 'bg-white/15 text-white' : 'bg-[var(--brass)]/15 text-[var(--brass)]'
      }`}
    >
      {rank}
    </span>
  )
}

function ChainNode({ node, isTerminal }: { node: SanadNode; isTerminal: boolean }) {
  const tone = nodeTone(node, isTerminal)
  const dark = tone === 'rasul' || tone === 'pivot'
  return (
    <li
      className={[
        'rounded-xl border px-4 py-3.5',
        tone === 'apex'
          ? 'border-[var(--brass)]/50 bg-[var(--brass-soft)]/30'
          : tone === 'rasul'
            ? 'border-transparent bg-gradient-to-br from-emerald-900 to-emerald-950 text-white shadow-md shadow-emerald-950/20'
            : tone === 'founder'
              ? 'border-[var(--brass)] bg-[var(--brass-soft)]/40 shadow-sm'
              : tone === 'pivot'
                ? 'border-transparent bg-gradient-to-br from-emerald-800 to-emerald-950 text-white shadow-lg shadow-emerald-950/25'
                : 'border-border bg-card',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <RankPill rank={node.rank} dark={dark} />
        <div className="min-w-0">
          <p className={`text-[15px] leading-snug font-semibold ${dark ? 'text-white' : ''}`}>
            {node.name}
            {node.role && (
              <span
                className={`ml-2 inline-flex translate-y-[-1px] items-center rounded-full border px-2 py-0.5 text-[10.5px] font-bold ${
                  dark ? 'border-white/30 bg-white/10 text-white' : 'border-[var(--brass)]/45 bg-[var(--brass-soft)]/60 text-[var(--brass)]'
                }`}
              >
                {node.role}
              </span>
            )}
          </p>
          {node.nameAr && (
            <p dir="rtl" lang="ar" className={`font-arabic mt-0.5 text-[19px] leading-relaxed ${dark ? 'text-emerald-50' : 'text-[var(--brass)]'}`}>
              {node.nameAr}
            </p>
          )}
          {node.place && (
            <p className={`mt-1 flex items-start gap-1.5 text-[12.5px] leading-snug ${dark ? 'text-emerald-100/85' : 'text-muted-foreground'}`}>
              <MapPin className="mt-0.5 size-3 shrink-0 text-emerald-600" aria-hidden />
              {node.place}
            </p>
          )}
          {node.dates ? (
            <p className={`mt-1 flex items-start gap-1.5 text-[12px] leading-snug ${dark ? 'text-emerald-100/85' : 'text-muted-foreground'}`}>
              <CalendarDays className="mt-0.5 size-3 shrink-0 text-emerald-600" aria-hidden />
              <span className="font-mono">{node.dates}</span>
            </p>
          ) : (
            node.kind !== 'APEX' && (
              <p className="mt-1 flex items-start gap-1.5 text-[11.5px] italic text-muted-foreground/70">
                <CalendarDays className="mt-0.5 size-3 shrink-0" aria-hidden />
                Tahun belum terdokumentasi publik — terbuka untuk deposit kolasi Level A
              </p>
            )
          )}
          {node.note && (
            <p className={`mt-1.5 text-[12.5px] leading-relaxed ${dark ? 'text-emerald-50/90' : 'text-muted-foreground'}`}>{node.note}</p>
          )}
          <p className={`mt-1.5 font-mono text-[10px] tracking-wide ${dark ? 'text-emerald-200/70' : 'text-muted-foreground/60'}`}>
            sumber: {node.sources.join(' · ')}
          </p>
        </div>
      </div>
    </li>
  )
}

// ---------- fragmen bersama ----------
function Breadcrumb({ trail }: { trail: string[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-muted-foreground mb-7 text-sm">
      {trail.map((t, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-1.5" aria-hidden>/</span>}
          {i === 0 ? (
            <Link href="/" className="hover:text-[var(--brass)] hover:underline">165</Link>
          ) : i < trail.length - 1 ? (
            <Link href="/sanad" className="hover:text-[var(--brass)] hover:underline">{t}</Link>
          ) : (
            <span className="text-foreground">{t}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

function FooterLine() {
  return (
    <div className="border-border/70 text-muted-foreground mt-14 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-[12.5px]">
      <p>165 — rekaman sanad display-only · tidak ada nama yang dikarang</p>
      <p className="flex flex-wrap gap-x-4 gap-y-1">
        <Link href="/" className="hover:text-[var(--brass)] hover:underline">Beranda</Link>
        <Link href="/sanad" className="hover:text-[var(--brass)] hover:underline">Halaman Sanad</Link>
        <a href="/#trust" className="hover:text-[var(--brass)] hover:underline">Ruang Kejujuran</a>
        <a href="/diagrams/sanad-tqn-165.png" className="hover:text-[var(--brass)] hover:underline" download>
          Unduh peta sanad (PNG)
        </a>
      </p>
    </div>
  )
}

const TAFSIR_IDS = ['t1', 't6', 't7']

function TafsirBlock() {
  const items = SANAD_TAFSIR.filter((t) => TAFSIR_IDS.includes(t.id))
  return (
    <section aria-labelledby="tafsir-h" className="mt-12">
      <p className="border-[var(--brass)]/35 bg-[var(--brass-soft)]/60 text-[var(--brass)] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase">
        <span aria-hidden className="bg-[var(--brass)] inline-block size-1.5 rounded-full" />
        Ayat &amp; peringatan ahlul ilm
      </p>
      <h2 id="tafsir-h" className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
        Mengapa sanad dijaga — dan dijaga dengan jujur
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4">
        {items.map((t) => (
          <figure key={t.id} className="border-border bg-card rounded-xl border p-5">
            <span className="text-muted-foreground font-mono text-[10.5px] tracking-widest uppercase">{t.kind} · {t.source}</span>
            <p dir="rtl" lang="ar" className="font-arabic text-foreground mt-3 text-[20px] leading-[2]">{t.ar}</p>
            <figcaption className="text-foreground/90 mt-3 text-[13.5px] leading-relaxed">{t.idn}</figcaption>
            <p className="text-muted-foreground mt-3 border-t border-border/60 pt-3 text-[12.5px] leading-relaxed">{t.note}</p>
          </figure>
        ))}
      </div>
    </section>
  )
}

function PolicyNotes({ withNumbering }: { withNumbering: boolean }) {
  return (
    <section aria-labelledby="policy-h" className="mt-12">
      <h2 id="policy-h" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Catatan kejujuran</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-2xl border border-amber-700/30 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
          <strong>Status:</strong> {SANAD_POLICY.statusNoteId}
        </div>
        <div className="rounded-2xl border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
          <strong>Kolasi Level A terbuka:</strong> {SANAD_POLICY.collationNoteId}
        </div>
        {withNumbering && (
          <div className="rounded-2xl border border-amber-700/30 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
            <strong>Penomoran apa adanya:</strong> {SANAD_POLICY.numberingNoteId}
          </div>
        )}
      </div>
    </section>
  )
}

function CrossLinks({ currentSlug }: { currentSlug: string }) {
  const others = SANAD_PAGES.filter((p) => p.slug !== currentSlug)
  return (
    <section aria-labelledby="cross-h" className="mt-12">
      <h2 id="cross-h" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Jalur lain yang terekam</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {others.map((p) => {
          const j = jalurOf(p)
          return (
            <Link
              key={p.slug}
              href={`/sanad/${p.slug}`}
              className="border-border bg-card hover:border-[var(--brass)]/60 group rounded-xl border p-5 transition-colors"
            >
              <p className="text-[11px] font-bold tracking-[0.12em] text-[var(--brass)] uppercase">{j.shortName} · {j.terminalRank}</p>
              <p className="font-display group-hover:text-[var(--brass)] mt-1.5 text-[15.5px] font-semibold transition-colors">{p.title}</p>
              <p className="text-muted-foreground mt-1 text-[12.5px] leading-relaxed">{j.region}</p>
              <p className="text-[var(--brass)] mt-3 text-[12.5px] font-semibold">Buka halaman sanad →</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

// ---------- halaman detail per-jalur ----------
export function SanadJalurPage({ def }: { def: SanadPageDef }) {
  const jalur: SanadJalur = jalurOf(def)
  const chain = chainFor(jalur.key)
  if (!chain) throw new Error(`Rantai tidak terekam: ${jalur.key}`)
  const isSuryalaya = jalur.key === 'SURYALAYA'
  const groups = buildGroups(chain.nodes, isSuryalaya)

  const usedSourceIds = [...new Set(chain.nodes.flatMap((n) => n.sources))]
  const usedSources = SANAD_SOURCES.filter((s) => usedSourceIds.includes(s.id))
  const terminal = chain.nodes[0]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Sanad TQN — ${def.title} (${jalur.shortName})`,
    description: def.metaDescription,
    url: `https://165.web.id/sanad/${def.slug}`,
    isPartOf: { '@type': 'WebSite', name: '165', url: 'https://165.web.id' },
    about: { '@type': 'Person', name: terminal.name, affiliation: 'Tarekat Qodiriah wa Naqsabandiyah' },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '165', item: 'https://165.web.id' },
        { '@type': 'ListItem', position: 2, name: 'Halaman Sanad', item: 'https://165.web.id/sanad' },
        { '@type': 'ListItem', position: 3, name: def.title, item: `https://165.web.id/sanad/${def.slug}` },
      ],
    },
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb trail={['165', 'Halaman Sanad', def.title]} />

      {/* kepala halaman */}
      <header>
        <span className="border-[var(--brass)]/35 bg-[var(--brass-soft)]/60 text-[var(--brass)] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase">
          <span aria-hidden className="bg-[var(--brass)] inline-block size-1.5 rounded-full" />
          Halaman Sanad TQN · Display-Only
        </span>
        <h1 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
          Sanad TQN — {def.title}
        </h1>
        <p dir="rtl" lang="ar" className="font-arabic text-[var(--brass)] mt-2 text-[24px] leading-relaxed">{def.titleAr}</p>
        <p className="text-muted-foreground mt-4 max-w-3xl text-[15px] leading-relaxed">{jalur.summaryId}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Chip>{def.terminalBadge}</Chip>
          <Chip>{jalur.region}</Chip>
          <LevelBadge level={jalur.evidenceLevel} />
          <StatusChip status={jalur.verificationStatus} />
        </div>
      </header>

      {/* kartu identitas terminal */}
      <section aria-labelledby="ident-h" className="border-[var(--brass)]/40 bg-[var(--brass-soft)]/25 mt-8 rounded-xl border px-5 py-5 sm:px-6">
        <h2 id="ident-h" className="font-display flex items-center gap-2 text-[17px] font-semibold tracking-tight">
          <ScrollText className="size-4.5 text-[var(--brass)]" aria-hidden />
          Identitas terekam — {def.title}
        </h2>
        <p className="text-foreground/90 mt-3 text-[14px] leading-relaxed">{def.identityLine}</p>
        {terminal.note && <p className="text-muted-foreground mt-3 text-[13px] leading-relaxed">{terminal.note}</p>}
        <p className="text-muted-foreground mt-3 border-t border-[var(--brass)]/25 pt-3 font-mono text-[11px] leading-relaxed">
          entitas DB: {jalur.dbEntity} · rantai: {chain.nodes.length} simpul terekam (terminal → apex, sesuai urutan sumber)
        </p>
      </section>

      {/* rantai sanad */}
      <section aria-labelledby="chain-h" className="mt-12">
        <p className="border-[var(--brass)]/35 bg-[var(--brass-soft)]/60 text-[var(--brass)] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase">
          <span aria-hidden className="bg-[var(--brass)] inline-block size-1.5 rounded-full" />
          Rantai Sanad
        </p>
        <h2 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">Dari mursyid naik ke atas — hingga Rasulullah ﷺ</h2>
        <p dir="rtl" lang="ar" className="font-arabic text-[var(--brass)] mt-2 text-[20px]">{SANAD_ARABIC.sanadMuttashilAr}</p>
        <div className="mt-6 space-y-9">
          {groups.map((g) => {
            const meta = GROUP_META[g.key]
            return (
              <div key={g.key + g.nodes[0].key}>
                <h3 className="font-display text-[15.5px] font-semibold tracking-tight">{meta.title}</h3>
                {meta.sub && <p className="text-muted-foreground mt-0.5 text-[12.5px] leading-relaxed">{meta.sub}</p>}
                <ul className="mt-3 space-y-2.5">
                  {g.nodes.map((n, i) => (
                    <ChainNode key={n.key} node={n} isTerminal={g.key === 'terminal' && i === 0} />
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* sumber */}
      <section aria-labelledby="sources-h" className="mt-12">
        <h2 id="sources-h" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          Sumber yang merekam jalur ini ({usedSources.length})
        </h2>
        <p className="text-muted-foreground mt-1.5 text-[13px]">Setiap simpul di atas menunjuk sumber-sumber berikut — tingkat bukti mengikuti sumber terlemah yang ia pakai.</p>
        <ul className="divide-border border-border bg-card mt-4 divide-y rounded-xl border">
          {usedSources.map((s) => (
            <li key={s.id} className="px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-center gap-2">
                <Chip>{s.id}</Chip>
                <LevelBadge level={s.evidenceLevel} />
                <StatusChip status={s.verificationStatus} />
                <span className="text-muted-foreground font-mono text-[11px]">{s.publisher}</span>
              </div>
              <p className="text-foreground mt-1.5 text-[13.5px] font-medium leading-snug">{s.title}</p>
              {s.url && (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[var(--brass)] mt-0.5 inline-block max-w-full truncate text-[11.5px] hover:underline">
                  {s.url}
                </a>
              )}
              <p className="text-muted-foreground mt-1.5 text-[12.5px] leading-relaxed">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <TafsirBlock />
      <PolicyNotes withNumbering={!isSuryalaya} />
      <CrossLinks currentSlug={def.slug} />

      <div className="mt-12">
        <a
          href="/#trust"
          className="border-border bg-card hover:border-[var(--brass)]/60 block rounded-xl border p-5 transition-colors"
        >
          <p className="font-display text-[15.5px] font-semibold">Peta gabungan tiga jalur &amp; papan sanad interaktif</p>
          <p className="text-muted-foreground mt-1 text-[12.5px] leading-relaxed">
            Diagram pohon sanad lengkap (Apex → Qodiriah → penyisipan Naqsabandiah → konvergensi #34 → tiga jalur terminal), peta dunia sanad, dan registri ber-grade ada di Ruang Kejujuran.
          </p>
          <p className="text-[var(--brass)] mt-2 text-[12.5px] font-semibold">Buka Ruang Kejujuran →</p>
        </a>
      </div>

      <FooterLine />
    </main>
  )
}

// ---------- halaman indeks /sanad ----------
export function SanadIndexPage() {
  const featured = SANAD_PAGES.filter((p) => p.jalurKey !== 'SURYALAYA')
  const third = SANAD_PAGES.find((p) => p.jalurKey === 'SURYALAYA')!

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Halaman Sanad TQN 165 — Abah Haji Kaduparasi & Abah Karawanggana',
    description:
      'Halaman sanad TQN per-jalur yang terekam: Jalur Al-Bantani (Abah Haji Kaduparasi, Labuan, Banten) dan Jalur Karawang (Abah Karawanggana, Cikangkung, Rengasdengklok) — direkam apa adanya, display-only.',
    url: 'https://165.web.id/sanad',
    isPartOf: { '@type': 'WebSite', name: '165', url: 'https://165.web.id' },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '165', item: 'https://165.web.id' },
        { '@type': 'ListItem', position: 2, name: 'Halaman Sanad', item: 'https://165.web.id/sanad' },
      ],
    },
    hasPart: SANAD_PAGES.map((p) => ({
      '@type': 'WebPage',
      name: `Sanad TQN — ${p.title}`,
      url: `https://165.web.id/sanad/${p.slug}`,
    })),
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb trail={['165', 'Halaman Sanad']} />

      <header>
        <span className="border-[var(--brass)]/35 bg-[var(--brass-soft)]/60 text-[var(--brass)] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase">
          <span aria-hidden className="bg-[var(--brass)] inline-block size-1.5 rounded-full" />
          Halaman Sanad TQN · Display-Only
        </span>
        <h1 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
          Sanad TQN — Halaman per-Jalur
        </h1>
        <p dir="rtl" lang="ar" className="font-arabic text-[var(--brass)] mt-2 text-[24px] leading-relaxed">
          {SANAD_ARABIC.satuTigaAr}
        </p>
        <p className="text-muted-foreground mt-4 max-w-3xl text-[15px] leading-relaxed">
          &ldquo;Sesungguhnya ilmu ini adalah agama, maka perhatikanlah dari siapa kalian mengambil agama kalian&rdquo; (peringatan Ibnu Sīrīn, muqaddimah Shahih Muslim). Halaman-halaman di bawah merender rantai sanad TQN yang terekam pada sumber teridentifikasi — dari mursyid terminal naik ke atas hingga Rasulullah ﷺ — apa adanya, dengan sumber dan tingkat buktinya masing-masing.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Chip>S1 — daftar silsilah bernomor 39→1</Chip>
          <Chip>S2 — catatan resmi Suryalaya</Chip>
          <Chip>S1–S9 · display-only</Chip>
        </div>
      </header>

      {/* dua halaman yang dipinta pendiri */}
      <section aria-labelledby="featured-h" className="mt-10">
        <h2 id="featured-h" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          Jalur terminal dua Abah
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featured.map((p) => {
            const j = jalurOf(p)
            return (
              <Link
                key={p.slug}
                href={`/sanad/${p.slug}`}
                className="border-[var(--brass)]/45 bg-[var(--brass-soft)]/25 group rounded-xl border p-5 shadow-sm transition-colors hover:border-[var(--brass)]"
              >
                <p className="text-[11px] font-bold tracking-[0.12em] text-[var(--brass)] uppercase">
                  {j.shortName} · terminal {j.terminalRank}
                </p>
                <p className="font-display group-hover:text-[var(--brass)] mt-2 text-[19px] font-semibold transition-colors">{p.title}</p>
                <p dir="rtl" lang="ar" className="font-arabic text-[var(--brass)] mt-1 text-[18px]">{p.titleAr}</p>
                <p className="text-foreground/85 mt-2 text-[13px] leading-relaxed">{j.region}</p>
                <p className="text-muted-foreground mt-1.5 text-[12px] leading-relaxed">{j.summaryId.slice(0, 150)}…</p>
                <p className="text-[var(--brass)] mt-3 text-[12.5px] font-semibold">Buka halaman sanad →</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* jalur ketiga tercatat */}
      <section aria-labelledby="third-h" className="mt-8">
        <h2 id="third-h" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Jalur ketiga yang terekam</h2>
        <Link
          href={`/sanad/${third.slug}`}
          className="border-border bg-card group mt-4 block rounded-xl border p-5 transition-colors hover:border-[var(--brass)]/60"
        >
          <p className="text-[11px] font-bold tracking-[0.12em] text-[var(--brass)] uppercase">
            {jalurOf(third).shortName} · terminal {jalurOf(third).terminalRank}
          </p>
          <p className="font-display group-hover:text-[var(--brass)] mt-1.5 text-[16px] font-semibold transition-colors">{third.title}</p>
          <p className="text-muted-foreground mt-1 text-[12.5px]">{jalurOf(third).region}</p>
          <p className="text-[var(--brass)] mt-2.5 text-[12.5px] font-semibold">Buka halaman sanad →</p>
        </Link>
      </section>

      <TafsirBlock />
      <PolicyNotes withNumbering />

      {/* peta & arsip */}
      <section aria-labelledby="map-h" className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a href="/#trust" className="border-border bg-card hover:border-[var(--brass)]/60 block rounded-xl border p-5 transition-colors">
          <p className="font-display text-[15.5px] font-semibold">Diagram sanad interaktif</p>
          <p className="text-muted-foreground mt-1 text-[12.5px] leading-relaxed">Pohon gabungan tiga jalur + peta dunia sanad + registri ber-grade di Ruang Kejujuran.</p>
        </a>
        <a href="/diagrams/sanad-tqn-165.png" download className="border-border bg-card hover:border-[var(--brass)]/60 block rounded-xl border p-5 transition-colors">
          <p className="font-display text-[15.5px] font-semibold">Unduh peta sanad (poster PNG)</p>
          <p className="text-muted-foreground mt-1 text-[12.5px] leading-relaxed">Poster vertikal seluruh simpul terekam — nama lengkap, tempat, dan tahun (yang terdokumentasi).</p>
        </a>
      </section>

      <FooterLine />
    </main>
  )
}
