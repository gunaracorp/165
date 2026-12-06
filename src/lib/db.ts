import { PrismaClient } from '@prisma/client'
import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

// ------------------------------------------------------------
// Resolver DATABASE_URL saat runtime.
//
// Target deploy utama (Vercel serverless) punya filesystem read-only
// dan bisa saja tidak membawa DATABASE_URL sama sekali. Doktrin situs
// "DB hidup → snapshot terkompilasi" diterapkan sampai ke lapisan
// koneksi:
//   1. `file:` URL yang benar-benar ada (absolut atau relatif-cwd)
//      dipakai apa adanya — dev lokal & standalone VPS;
//   2. URL remote non-`file:` (mis. Turso/Postgres) dipakai apa adanya;
//   3. selain itu, salinan db/custom.db yang di-commit (dikirim ke
//      dalam bundle lewat outputFileTracingIncludes / cp standalone)
//      disalin ke /tmp — satu-satunya direktori writable per instance
//      — dan dipakai dari sana, sehingga CMS/admin bisa login dan
//      membaca data sungguhan, bukan cuma fallback snapshot.
// ------------------------------------------------------------
function findBundledDb(): string | null {
  for (const p of [
    join(process.cwd(), 'db', 'custom.db'),
    join(process.cwd(), 'prisma', 'custom.db'),
    join(process.cwd(), '..', 'db', 'custom.db'),
  ]) {
    if (existsSync(p)) return p
  }
  return null
}

function ensureTmpDb(): string | null {
  try {
    const dest = '/tmp/165-tqn.db'
    if (!existsSync(dest)) {
      const src = findBundledDb()
      if (!src) return null
      copyFileSync(src, dest)
      for (const suffix of ['-wal', '-shm']) {
        if (existsSync(src + suffix)) copyFileSync(src + suffix, dest + suffix)
      }
    }
    return `file:${dest}`
  } catch {
    return null
  }
}

function resolveDatabaseUrl(): string | undefined {
  const envUrl = process.env.DATABASE_URL?.trim()
  if (envUrl && !envUrl.startsWith('file:')) return envUrl // DB remote — biarkan
  if (envUrl?.startsWith('file:')) {
    const p = envUrl.slice('file:'.length)
    const abs = p.startsWith('/') ? p : join(process.cwd(), p)
    if (existsSync(abs)) return envUrl
  }
  return ensureTmpDb() ?? envUrl
}

process.env.DATABASE_URL = resolveDatabaseUrl()

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
