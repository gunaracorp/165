// 165 — SANAD CHAIN DATA (display-only, recorded — never generated)
//
// Sanad Safety (Master Directive §15): the system does NOT create, merge,
// predict or legitimize sanad. Chains below are RECORDED — reproduced
// faithfully from an identified source with Source → Relationship → Evidence
// → Context → Verification Status — and are displayed AS RECORDED.
//
// Primary chain source: 165-SRC-000003 — the numbered silsilah list
// "Silsilah TQN di Indonesia Yang Diakui Dunia (Mu'tabaroh)", compiled and
// publicly posted by "Al Faqir Santri Angon Gugun Gunara" (the Founder of
// 165, cf. 165-PERSON-000001) on 13-12-2023. The list is reproduced in its
// original order and numbering. The original 2023 posting left the numeral
// 20 empty; on 25-12-2026 the SAME author (the Founder) directed that rank
// 20 be completed — #20 = Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani,
// putra & khalifah penerus #19 — recorded via S10 and cross-checked against
// standard published Qodiriyah silsilahs. The chain now runs unbroken by
// rank 1→39. The double use of the numeral 22 remains reproduced as-is.
// 165 does NOT silently fix what its sources say — every change is a
// RECORDED founder directive with its own source entry.
//
// The three jalur (transmission lines) recorded here are the ones directed
// by the Founder for institutional recording:
//   1. Jalur Karawang    — terminal: Abah Ganda/Gana, Cikangkung, Rengasdengklok, Karawang
//   2. Jalur Al-Bantani  — terminal: Abah Haji Sukanta (KH. Agung Ahmad Sukanta bin Salmin), Kaduparasi, Labuan, Banten
//   3. Jalur TQN Suryalaya — terminal: Abah Anom (Syekh Ahmad Shohibulwafa Tajul Arifin), Tasikmalaya
//
// Evidence discipline: every node carries the evidence level of the source it
// rests on. A recorded chain is a record of tradition, NOT a verified
// historical fact and NOT a spiritual legitimacy certificate. Formal Level-A
// collation (ijazah/manuscript deposition) remains open via the contribute
// workflow — never pay-to-verify.

import type { EvidenceLevelKey, VerificationStatusKey } from './165'

// ---------------- sources ----------------

export type SanadSource = {
  id: string
  title: string
  publisher: string
  url?: string
  date?: string
  evidenceLevel: EvidenceLevelKey
  verificationStatus: VerificationStatusKey
  note: string
  dbEntity?: string
}

export const SANAD_SOURCES: SanadSource[] = [
  {
    id: 'S1',
    title: "Silsilah TQN di Indonesia Yang Diakui Dunia (Mu'tabaroh) — daftar silsilah bernomor 39→1",
    publisher: 'KASKUS — Hukum Islam (penyusun: Al Faqir Santri Angon Gugun Gunara)',
    url: 'https://www.kaskus.co.id/thread/657972234642bc41ca6964da/silsilah-tqn-di-indonesia-yang-diakui-dunia--mutabaroh',
    date: '2023-12-13',
    evidenceLevel: 'B',
    verificationStatus: 'DOCUMENTED',
    note: 'THE chain source. Numbered list 39→1 authored and publicly posted by the Founder of 165 ("Penyusun: Al Faqir Santri Angon Gugun Gunara", hashtags #TQN165). Recorded as founder communication — same evidence class as the Master Build Directive. Reproduced verbatim. The original 2023 posting left the numeral 20 empty — completed per founder directive 25-12-2026 (see S10); the numeral 22 is still used twice, reproduced as-is.',
    dbEntity: '165-SRC-000003',
  },
  {
    id: 'S2',
    title: 'Sejarah Thariqah Qadiriyah Naqsyabandiyah Pondok Pesantren Suryalaya',
    publisher: 'suryalaya.org — situs resmi Pondok Pesantren Suryalaya',
    url: 'https://www.suryalaya.org/tqn2.html',
    evidenceLevel: 'C',
    verificationStatus: 'DOCUMENTED',
    note: 'Official Suryalaya institutional record: Tholhah bin Talabudin = silsilah ke-35 (after the death of Syaikh Ahmad Khatib, 1878); Abdullah Mubarok bin Nur Muhammad "Abah Sepuh" = ke-36, received khirqah at age 72, founded the pesantren on 7 Rajab 1323 H / 5 September 1905; his 5th son KH. A. Shohibulwafa Tajul Arifin "Abah Anom" appointed wakil talqin and successor. Corroborates the shared anchor: Khatib Sambas = #34.',
  },
  {
    id: 'S3',
    title: 'Kesaksianku Untuk Dia',
    publisher: 'mahmudjonsen.blogspot.com — community testimony',
    url: 'https://mahmudjonsen.blogspot.com/2013/11/kesaksianku-untuk-dia.html',
    date: '2013-11-12',
    evidenceLevel: 'E',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    note: 'Community testimony: Abah Anom, Syekh Shohibulwafa\' Tajul Arifin, was Mursyid TQN PP Suryalaya "silsilah ke-37"; passed away 05 September 2011 at the age of 96. Cross-checks S2.',
  },
  {
    id: 'S4',
    title: 'Pengaruh Syekh Asnawi di Caringin (excerpt akademik)',
    publisher: 'Scribd — skripsi/tesis akademik',
    url: 'https://id.scribd.com/document/pengaruh-syekh-asnawi-caringin',
    evidenceLevel: 'C',
    verificationStatus: 'DOCUMENTED',
    note: 'Scholarly excerpt: "Syekh Ahmad Sukanta Salmin Labuan al-Banteni RA (1935 M/1356 H – 2015 M/1436 H)". Provides dating for the Al-Bantani terminal mursyid.',
  },
  {
    id: 'S5',
    title: 'Diskusi grup TQN — "tarekat qodiriyah wa naqsabandiyah abah ganda cikangkung, rengasdengklok, karawang. Warid ti ahmad kazim bin asnawi banten"',
    publisher: 'Facebook group (public post & comment)',
    url: 'https://www.facebook.com/groups/piss.ktb/posts/2133624713326992',
    evidenceLevel: 'E',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    note: 'Independent community cross-check of the Jalur Karawang transmission: Abah Ganda (Cikangkung, Rengasdengklok, Karawang) received the tariqa from Ahmad Kadzim bin Asnawi of Banten — matching the S1 record (#39 ← #38).',
  },
  {
    id: 'S6',
    title: 'Syekh Ahmad Sukanta bin Salmin — TQN Asnawiyah, Kabupaten Pandeglang',
    publisher: 'Instagram @katasef (public post)',
    url: 'https://www.instagram.com/katasef/',
    date: '2026-07',
    evidenceLevel: 'E',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    note: 'Community record naming "Syekh Ahmad Sukanta bin Salmin" with Tarekat Qodiriyah wa Naqsyabandiyah (TQN) Asnawiyah in Kabupaten Pandeglang. Cross-checks S1/S4.',
  },
  {
    id: 'S7',
    title: 'Syaikh Tubagus Ahmad Kadzim Asnawi, Ulama Sufi Besar dari Banten',
    publisher: 'Pandeglang News (media)',
    url: 'https://www.pandeglangnews.co.id',
    evidenceLevel: 'C',
    verificationStatus: 'DOCUMENTED',
    note: 'News profile of Syaikh Tubagus Ahmad Kadzim Asnawi — "ulama sufi yang berperan penting menjaga kesinambungan sanad keilmuan dan Tarekat Qodiriyah wa Naqsyabandiyah di tanah Banten" (#38 in S1). Page is bot-protected; title/snippet recorded.',
  },
  {
    id: 'S8',
    title: 'Syekh Abdul Karim Mursyid Tarekat dari Banten · Abdul Karim al-Bantani',
    publisher: 'NU Online Banten · Wikipedia (id)',
    url: 'https://id.wikipedia.org/wiki/Abdul_Karim_al-Bantani',
    evidenceLevel: 'C',
    verificationStatus: 'DOCUMENTED',
    note: 'Published background on Syekh Abdul Karim al-Bantani (#35 in S1): mursyid TQN of 19th-century Banten; Wikipedia calls him the last mursyid to unite leadership of the whole TQN branch; NU Online profiles him as mursyid from Banten.',
  },
  {
    id: 'S10',
    title: 'Arahan Founder 25-12-2026: nomor 20 wajib ada + silsilah Qodiriah standar terpublikasi (silang-cek)',
    publisher: 'Kominikasi langsung Founder 165 (Al Faqir Santri Angon Gugun Gunara) · silang-cek: Sabilus Salikin — "Silsilah Tarekat Qadiriyah" (alif.id) · dokumen silsilah TQN pesantren (antara lain PP Rhaudlotul Ulum Kencong)',
    url: 'https://alif.id/buku-kita/sabilus-salikin-68-silsilah-tarekat-qadiriyah',
    date: '2026-12-25',
    evidenceLevel: 'B',
    verificationStatus: 'DOCUMENTED',
    note: 'Founder directive (25-12-2026): "harus ada nomor 20 — itu siapa?" — the author of S1 himself directed that the empty rank 20 of his own 2023 list be completed. Name recorded: SYEKH ABDUL AZIZ BIN ABDUL QODIR AL-JAELANI — putra & khalifah penerus #19 di Baghdad. On standard published Qodiriyah silsilahs (Sabilus Salikin; dokumen silsilah TQN pesantren) the name Abdul Aziz always appears in the immediate sequence between Abdul Qodir al-Jailani and Muhammad al-Hattaq. Same evidence class as S1: a recorded founder communication, cross-checked against public literature — never generated.',
  },
  {
    id: 'S9',
    title: 'Referensi biografi publik terdokumentasi — tanggal lahir/wafat (dates-only enrichment)',
    publisher: 'suryalaya.org (riwayat1, riwayat2) · Wikipedia (id) · NU Online Jabar · biografi komunitas tersilang',
    url: 'https://www.suryalaya.org/riwayat2.html',
    evidenceLevel: 'C',
    verificationStatus: 'DOCUMENTED',
    note: 'DATES-ONLY source — it changes no chain position. Recorded dates: Abah Anom lahir 1 Januari 1915 di Suryalaya, wafat 5 September 2011 (suryalaya.org riwayat2 + Wikipedia id); Abah Sepuh lahir 1836 di Cicalung Sumedang, wafat 25 Januari 1956, pendiri Ponpes Suryalaya 5-9-1905 (suryalaya.org riwayat1 + NU Online); Tholhah bin Tholabuddin lahir ±1825 di Trusmi Weru Cirebon, wafat 1935 di Kalisapu (NU Online Jabar + komunitas); Khatib Sambas lahir 1803 (Shafar 1217 H) di Sambas, wafat 1875/1291 H menurut Wikipedia & akademik — catatan resmi Suryalaya (S2) menulis 1878; perbedaan direkam tanpa memutus; Abdul Karim al-Bantani lahir ±1830/1250 H di Lempuyang Tanara (Wikipedia id + NU Online), tahun wafatnya belum terdokumentasi publik spesifik; Asnawi Caringin lahir ±1850 (9-11-1850 per komunitas), wafat 15 Rabiul Awal 1356 H / 1937 di Caringin Labuan (Wikipedia id Asnawi al-Bantani); Mama Kadzim Asnawi lahir ±1912 di Menes, wafat ±1982 (biografi komunitas); Sukanta bin Salmin 1935/1356 H – 2015/1436 H (S4). Tahun syekh klasik & imam ahlul bait (perangkat #4–#20, #22b) dari riwayat biografi standar — termasuk Abdul Aziz bin Abdul Qodir al-Jaelani (#20) wafat 602 H / ±1205–1206 M (18 Rabiul Akhir 602 H menurut biografi komunitas). Simpul tanpa tanggal = belum terdokumentasi publik — terbuka untuk deposit kolasi Level A.',
  },
]

// ---------------- chain nodes (shared spine, 34 → 1) ----------------

export type SanadNode = {
  /** rank as printed in S1 (20 completed per founder directive 25-12-2026 — S10; 22 used twice, reproduced as-is) */
  rank: number
  /** short key for stable rendering */
  key: string
  name: string
  /** Arabic-script rendering of the recorded Latin name — transliterasi/penulisan standar,
   *  BUKAN sumber baru dan BUKAN koreksi fakta. Nama Latin tetap referensi utama. */
  nameAr?: string
  place?: string
  dates?: string
  role?: string
  /** which jalur-segment the node belongs to (above the shared spine) */
  segment?: 'KARAWANG_BANTANI' | 'SURYALAYA'
  /** the founder-marked nodes get brass emphasis */
  founderOf?: 'QODIRIYAH' | 'NAQSABANDIYAH' | 'TQN'
  /** apex/messenger rows are rendered distinctly */
  kind?: 'APEX' | 'RASUL' | 'NORMAL'
  sources: string[]
  note?: string
}

// ---- segment: the Banten/Asnawi transmission recorded in S1 (#38 → #35) ----
const SEG_BANTEN: SanadNode[] = [
  { rank: 38, key: 'ahmad-kadzim-asnawi', name: 'Al Faqir Tubagus Haji Ahmad Kadzim Asnawi "Mama Kadzim"', nameAr: 'أَحْمَدُ كَاظِمُ أَسْنَوِيُّ', place: 'Menes, Pandeglang, Banten', dates: '±1912 M – ±1982 M', segment: 'KARAWANG_BANTANI', sources: ['S1', 'S7', 'S9'], note: 'Mengambil ilmu tarekat, hirko(h) tasawuf dan ijazah dari #37. Teacher of both recorded terminals #39a (Karawang) and #39b (Al-Bantani). Komunitas mencatatnya sebagai putra #36 Syekh Asnawi Caringin; lahir ±1912 di Menes, wafat ±1982, dimakamkan di Menes (S9).' },
  { rank: 37, key: 'ahmad-suhari-cibeber', name: 'Syekh KH. Ahmad Suhari', nameAr: 'أَحْمَدُ سُهَارِيُّ', place: 'Cibeber, Banten', segment: 'KARAWANG_BANTANI', sources: ['S1'], note: 'Tahun lahir/wafat belum terdokumentasi publik — terbuka untuk deposit (kolasi Level A).' },
  { rank: 36, key: 'muhammad-asnawi-caringin', name: 'Syekh KH. Agung Muhammad Asnawi', nameAr: 'مُحَمَّدُ أَسْنَوِيُّ', place: 'Caringin, Labuan, Pandeglang, Banten', dates: '±1850 M – 1937 M (w. 15 Rabiul Awal 1356 H)', segment: 'KARAWANG_BANTANI', sources: ['S1', 'S9'], note: 'Namesake of the TQN Asnawiyah line in Pandeglang (cf. S4, S6). Lahir ±1850 di Kampung Caringin, Labuan (Wikipedia id: Asnawi al-Bantani); dimakamkan di Caringin (S9).' },
  { rank: 35, key: 'abdul-karim-tanara', name: 'Syekh KH. Agung Abdul Karim al-Bantani', nameAr: 'عَبْدُ الكَرِيمِ البَنْتَانِيُّ', place: 'Lempuyang, Tanara, Serang, Banten / Makkah', dates: 'l. ±1830 M / 1250 H — tahun wafat belum terdokumentasi publik spesifik', segment: 'KARAWANG_BANTANI', sources: ['S1', 'S8', 'S9'], note: 'Identified with Syekh Abdul Karim al-Bantani, khalifah Syekh Khatib Sambas di Tanah Suci dan mursyid TQN terakhir yang menyatukan kepemimpinan seluruh cabang tarekat (S8, S9).' },
]

// ---- segment: the Suryalaya transmission recorded in S2 (#37 → #34) ----
const SEG_SURYALAYA: SanadNode[] = [
  { rank: 37, key: 'abah-anom', name: 'Syekh KH. Ahmad Shohibulwafa Tajul Arifin "Abah Anom"', nameAr: 'أَحْمَدُ صَحْبُ الوَفَاءِ تَاجُ العَرِفِينَ', place: 'Pondok Pesantren Suryalaya, Pagerageung, Tasikmalaya', dates: '1 Januari 1915 M – 5 September 2011 M (usia 96)', segment: 'SURYALAYA', sources: ['S2', 'S3', 'S9'], note: 'Putra ke-5 Abah Sepuh; lahir 1 Januari 1915 di Patapan Suryalaya, Dusun Godebag, Desa Tanjungkerta, Pagerageung (suryalaya.org riwayat2, S9); diangkat wakil talqin lalu mursyid penerus di Suryalaya; silsilah ke-37 menurut penomoran Suryalaya (S2) dan kesaksian murid (S3). Wakil talqin tersebar di ±35 wilayah termasuk Singapura dan Malaysia (S2). Catatan kejujuran: penerus setelah Abah Anom dipersoalkan secara publik oleh pihak-pihak berbeda — 165 mencatat perbedaan itu tanpa memihak dan tidak menetapkan silsilah ke-38.' },
  { rank: 36, key: 'abah-sepuh', name: 'Syaikh Abdullah Mubarok bin Nur Muhammad "Abah Sepuh"', nameAr: 'عَبْدُ اللهِ المُبَارَكُ بْنُ نُورِ مُحَمَّدٍ', place: 'Pondok Pesantren Suryalaya, Tasikmalaya', dates: '1836 M – 25 Januari 1956 M · pendiri pesantren 7 Rajab 1323 H / 5 September 1905 M', segment: 'SURYALAYA', sources: ['S2', 'S9'], note: 'Lahir 1836 di kampung Cicalung, Tarikolot, Sumedang (suryalaya.org riwayat1, S9); menerima khirqah pada usia 72 tahun dari Mama Guru Agung Syaikh Tholhah bin Talabudin (ke-35); silsilah ke-36.' },
  { rank: 35, key: 'tholhah-talabudin', name: 'Syaikh Tholhah bin Talabudin "Mama Guru Agung"', nameAr: 'طَلْحَةُ بْنُ طَلَبُ الدِّينِ', place: 'Trusmi, Desa Kalisapu, Weru, Cirebon', dates: '±1825 M – 1935 M', segment: 'SURYALAYA', sources: ['S2', 'S9'], note: 'Wakil Syaikh Ahmad Khatib yang melanjutkan pengembangan TQN setelah wafatnya Khatib Sambas (1878 menurut S2); lahir ±1825 di Trusmi, putra KH. Tholabuddin putra KH. Saidin; wafat 1935, dimakamkan di kompleks Kalisapu (NU Online Jabar, S9); silsilah ke-35.' },
]

// ---- shared spine #34 → #01, recorded in S1 ----
const SPINE: SanadNode[] = [
  { rank: 34, key: 'ahmad-khatib-sambas', name: 'Syekh KH. Maulana Ahmad Khotib Sambas', nameAr: 'أَحْمَدُ خَطِيبُ السَّمْبَاسِ', place: 'Sambas (Kalimantan Barat) / Makkah', dates: '1803 M / 1217 H – 1875 M / 1291 H (catatan resmi Suryalaya menulis 1878)', role: 'Pendiri Tarekat Qodiriah wa Naqsabandiyah', founderOf: 'TQN', sources: ['S1', 'S2', 'S3', 'S9'], note: 'Titik temu (convergence point) ketiga jalur: penomoran S1 dan penomoran resmi Suryalaya sama-sama menempatkannya pada urutan ke-34. Lahir Shafar 1217 H di Kampung Asam, Sambas (S9).' },
  { rank: 33, key: 'syamsuddin-makkah', name: 'Syekh KH. Syamsuddin', nameAr: 'شَمْسُ الدِّينِ', place: 'Makkah', sources: ['S1'] },
  { rank: 32, key: 'murod', name: 'Syekh Al-Alamah Murod', nameAr: 'مُرَادُ', place: 'Makkah', dates: 'w. 1277 H / 1860 M di Madinah', sources: ['S1'] },
  { rank: 31, key: 'abdul-fattah', name: 'Syekh Abdul Fattah', nameAr: 'عَبْدُ الفَتَّاحِ', dates: 'w. 1266 H / 1850 M di Madinah', sources: ['S1'] },
  { rank: 30, key: 'alim-utsman', name: 'Syekh Alim Utsman', nameAr: 'عَلِيمُ عُثْمَانُ', sources: ['S1'] },
  { rank: 29, key: 'abdul-rohim', name: 'Syekh Abdul Rohim', nameAr: 'عَبْدُ الرَّحِيمِ', sources: ['S1'] },
  { rank: 28, key: 'abu-bakar', name: 'Syekh Abu Bakar', nameAr: 'أَبُو بَكْرٍ', sources: ['S1'] },
  { rank: 27, key: 'yahya', name: 'Syekh Yahya', nameAr: 'يَحْيَى', sources: ['S1'] },
  { rank: 26, key: 'hisamuddin', name: 'Syekh Hisamuddin', nameAr: 'حُسَامُ الدِّينِ', sources: ['S1'] },
  { rank: 25, key: 'waliyuddin', name: 'Syekh Waliyuddin', nameAr: 'وَلِيُّ الدِّينِ', sources: ['S1'] },
  { rank: 24, key: 'nurruddin', name: 'Syekh Nurruddin', nameAr: 'نُورُ الدِّينِ', sources: ['S1'] },
  { rank: 23, key: 'syaripuddin', name: 'Syekh Syaripuddin', nameAr: 'شَرِيفُ الدِّينِ', sources: ['S1'] },
  { rank: 22, key: 'syamsuddin-2', name: 'Syekh Syamsuddin', nameAr: 'شَمْسُ الدِّينِ', sources: ['S1'], note: 'Angka 22 pertama dalam daftar sumber (angka 22 dipakai dua kali — direproduksi apa adanya).' },
  { rank: 21, key: 'muhammad-al-hattaq', name: 'Syekh Muhammad Al-Hattaq', nameAr: 'مُحَمَّدُ الحَتَّاقُ', sources: ['S1'] },
  { rank: 20, key: 'abdul-aziz-bin-jaelani', name: 'Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani', nameAr: 'عَبْدُ العَزِيزِ بْنُ عَبْدِ القَادِرِ الجِيلَانِيُّ', place: 'Baghdad', dates: 'w. 602 H / ±1205–1206 M', role: 'Putra & khalifah penerus #19 — Qodiriah', sources: ['S1', 'S10', 'S9'], note: 'Ditambahkan 25-12-2026 atas arahan langsung Founder — penyusun daftar S1 sendiri: "harus ada nomor 20". Nama direkam dari silsilah Qodiriah standar terpublikasi (S10): pada urutan langsung setelah Abdul Qodir al-Jailani dan sebelum Muhammad al-Hattaq, silsilah-silsilah itu selalu mencatat Syekh Abdul Aziz — putra sulung & khalifah penerus al-Jailani di Baghdad. Wafat 602 H (S9, referensi biografi publik).' },
  { rank: 19, key: 'abdul-qadir-al-jaelani', name: "Sultoni Al-Aulia'i Sayyidi Syekh Abdul Qodir Al-Jaelani", nameAr: 'مُحِيِّ الدِّينِ عَبْدُ القَادِرِ الجِيلَانِيُّ', place: 'Jilan, Persia / Baghdad', dates: '470–561 H / 1077–1166 M', role: 'Pendiri Qodiriah', founderOf: 'QODIRIYAH', sources: ['S1', 'S9'], note: 'Murid dari #18. Nomor 20 setelahnya (arus sanad turun ke murid) kini terisi: Syekh Abdul Aziz, putra & khalifah penerusnya — arahan Founder 25-12-2026 (S10).' },
  { rank: 18, key: 'abu-said-mubarak', name: "Syekh Abu Sa'id Mubarak Al-Majzumi", nameAr: 'أَبُو سَعِيدٍ مُبَارَكُ المَجْزُومِيُّ', place: 'Baghdad — ribat al-Muzaffariyyah', dates: 'w. ±1119 M (513 H)', sources: ['S1', 'S9'], note: 'Dalam literatur klasik dikenal sebagai Abu Sa\u2019id Mubarak al-Mukharrami (أبو سعيد المخرمي), pemegang ribat al-Muzaffariyyah di Baghdad — syaikh tempat Syekh Abdul Qadir al-Jilani menetap dan mengambil dzikir; penulisan Majzumi direkam apa adanya dari S1.' },
  { rank: 22, key: 'baha-udin-naqsyabandiyah', name: 'Syekh Muhammad Baha\'udin Al-Naqsyabandiyah', nameAr: 'مُحَمَّدُ بَهَاءُ الدِّينِ النَّقْشَبَنْدِيُّ', place: 'Qasr al-Arifan, dekat Bukhara', dates: '718–791 H / 1318–1389 M', role: 'Pendiri Naqsabandiyah', founderOf: 'NAQSABANDIYAH', sources: ['S1', 'S9'], note: 'Penyisipan jalur Naqsabandiyah: angka 22 dipakai ulang oleh daftar sumber — direproduksi apa adanya.' },
  { rank: 17, key: 'hasan-ali-karakhi', name: 'Syekh Hasan Ali Al-Karakhi', nameAr: 'حَسَنُ عَلِيٍّ الكَرَاخِيُّ', sources: ['S1'] },
  { rank: 16, key: 'abu-al-faraj-turtusi', name: 'Syekh Abu Al-Faraj Al-Turtusi', nameAr: 'أَبُو الفَرَجِ التَّرْطُوسِيُّ', sources: ['S1'] },
  { rank: 15, key: 'abdul-wahid-tamimi', name: 'Syekh Abdul Wahid Al-Tamimi', nameAr: 'عَبْدُ الوَاحِدِ التَّمِيمِيُّ', sources: ['S1'] },
  { rank: 14, key: 'abu-bakar-syibli', name: 'Syekh Abu Bakar Al-Syibli', nameAr: 'أَبُو بَكْرٍ الشِّبْلِيُّ', place: 'Baghdad', dates: 'w. 334 H / 945–946 M', sources: ['S1', 'S9'] },
  { rank: 13, key: 'junaid-al-bagdadi', name: "Sayyidi To'ifatussufiyah Maulana Abu Qasim Junaidi Al-Bagdadi", nameAr: 'أَبُو القَاسِمِ الجُنَيْدُ البَغْدَادِيُّ', place: 'Baghdad', dates: '±830–910 M (w. 297–298 H)', sources: ['S1', 'S9'] },
  { rank: 12, key: 'sirrullah-saqati', name: 'Syekh SIRRullah Al-Saqati', nameAr: 'سِرِّي السَّقَطِيُّ', place: 'Baghdad', dates: 'w. 253 H / 867 M', sources: ['S1', 'S9'] },
  { rank: 11, key: 'maruf-karakhi', name: "Syekh Ma'ruf Al-Karakhi", nameAr: 'مَعْرُوفُ الكَرْخِيُّ', place: 'Karkh, Baghdad', dates: 'w. 200 H / 815 M', sources: ['S1', 'S9'] },
  { rank: 10, key: 'ali-bin-musa-ridho', name: 'Syekh Abu Hasan Ali Bin Musa Ridho', nameAr: 'عَلِيُّ بْنُ مُوسَى الرِّضَا', place: 'Madinah / Thus, Persia', dates: '148–203 H / 765–818 M', sources: ['S1', 'S9'] },
  { rank: 9, key: 'musa-al-kadhim', name: 'Maulana Syekh Musa Al-Kadhim', nameAr: 'مُوسَى الكَاظِمُ', place: 'Madinah', dates: '128–183 H / 745–799 M', sources: ['S1', 'S9'] },
  { rank: 8, key: 'jafar-shoddiq', name: "Syekh Al-Imam Ja'far Shoddiq", nameAr: 'جَعْفَرُ الصَّادِقُ', place: 'Madinah', dates: '80–148 H / 700–765 M', sources: ['S1', 'S9'] },
  { rank: 7, key: 'muhammad-al-baqir', name: 'Syekh Al-Imam Muhammad Al-Baqir', nameAr: 'مُحَمَّدُ البَاقِرُ', place: 'Madinah', dates: '57–114 H / 676–733 M', sources: ['S1', 'S9'] },
  { rank: 6, key: 'zainal-abidin', name: 'Syekh Al-Imam Zainal Abidin', nameAr: 'عَلِيُّ زَيْنُ العَابِدِينَ', place: 'Madinah', dates: '38–94 H / 659–713 M', sources: ['S1', 'S9'] },
  { rank: 5, key: 'imam-husain', name: 'Sayyidina Syekh Al-Imam Husain', nameAr: 'الحُسَيْنُ بْنُ عَلِيٍّ', place: 'Madinah / Karbala', dates: '4–61 H / 626–680 M', role: 'Cucu Rasulullah ﷺ', sources: ['S1', 'S9'] },
  { rank: 4, key: 'imam-ali', name: 'Sayyidina wa Maulana Syekh Al-Imam Ali Karramallahu Wajhahu', nameAr: 'عَلِيُّ بْنُ أَبِي طَالِبٍ كَرَّمَ اللهُ وَجْهَهُ', place: 'Makkah / Kufa', dates: '±601–661 M (w. 40 H)', role: 'Menantu Rasulullah ﷺ', sources: ['S1', 'S9'] },
  { rank: 3, key: 'rasulullah', name: 'Sayyidul Mursaliin — Rasulillahi Muhammad ﷺ', nameAr: 'مُحَمَّدٌ رَسُولُ اللهِ ﷺ', place: 'Makkah / Madinah', dates: '±571–632 M (11 H)', kind: 'RASUL', sources: ['S1', 'S9'] },
  { rank: 2, key: 'malak-jibril', name: 'Sayyidunaa Malak Jibril ʿalaihissalam', nameAr: 'جِبْرِيلُ عَلَيْهِ السَّلَامُ', kind: 'APEX', sources: ['S1'] },
  { rank: 1, key: 'allah', name: 'Robbul Arbab — Allah Subhaanahu wata\'aalaa', nameAr: 'اللهُ سُبْحَانَهُ وَتَعَالَى', kind: 'APEX', sources: ['S1'] },
]

// ---------------- terminals (the two #39 murids recorded in S1) ----------------

export type SanadTerminal = SanadNode & { jalurKey: string }

export const SANAD_SEG_BANTEN = SEG_BANTEN
export const SANAD_SEG_SURYALAYA = SEG_SURYALAYA
export const SANAD_SPINE = SPINE

const TERMINAL_KARAWANG: SanadNode = {
  rank: 39, key: 'abah-gana-karawang', name: 'Al Faqir Kiyai Haji Syekh "Abah Gana Karawang"',
  nameAr: 'أَبَا غَانَا',
  place: 'Dusun Cikangkung Timur, Desa Rengasdengklok Utara, Kec. Rengasdengklok, Kab. Karawang, Jawa Barat',
  segment: 'KARAWANG_BANTANI', sources: ['S1', 'S5'],
  note: 'Direkam dalam S1 sebagai murid #38 (Ahmad Kadzim Asnawi, Menes). S5 (komunitas, independen): "abah ganda cikangkung, rengasdengklok, karawang — warid ti ahmad kazim bin asnawi banten". Varian sebutan yang terekam: "Abah Ganda", "Abah Gana", "Mama Suganda" (S5).',
}
export const TERMINAL_KARAWANG_NODE = TERMINAL_KARAWANG

const TERMINAL_ALBANTANI: SanadNode = {
  rank: 39, key: 'ahmad-sukanta-salmin', name: 'Syekh KH. Agung Ahmad Sukanta bin Salmin',
  nameAr: 'أَحْمَدُ سُكَانْتَا بْنُ سَالْمِينْ',
  place: 'Kaduparasi, Labuan, Pandeglang, Banten',
  dates: '1935 M / 1356 H – 2015 M / 1436 H (S4)',
  segment: 'KARAWANG_BANTANI', sources: ['S1', 'S4', 'S6'],
  note: 'Direkam dalam S1 sebagai murid #38 (Ahmad Kadzim Asnawi, Menes) — satu baris dengan terminal Karawang. Dikenal juga sebagai "Syekh Ahmad Sukanta Salmin Labuan al-Banteni" (S4); TQN Asnawiyah Pandeglang (S6). Disebut "Abah Haji Sukanta" oleh Founder.'
}

export const TERMINAL_ALBANTANI_NODE = TERMINAL_ALBANTANI

// ---------------- jalur (the three recorded lines) ----------------

export type SanadJalur = {
  key: string
  slug: string
  name: string
  shortName: string
  region: string
  summary: string
  summaryId: string
  terminalRank: string
  evidenceLevel: EvidenceLevelKey
  verificationStatus: VerificationStatusKey
  dbEntity: string
}

export const SANAD_JALUR: SanadJalur[] = [
  {
    key: 'KARAWANG',
    slug: 'jalur-karawang-abah-gana',
    name: 'Jalur Karawang — Abah Ganda (Cikangkung, Rengasdengklok)',
    shortName: 'Jalur Karawang',
    region: 'Karawang, Jawa Barat',
    terminalRank: '39a',
    evidenceLevel: 'B',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    dbEntity: '165-SANAD-000001',
    summary: 'The Karawang transmission recorded in S1: terminal mursyid #39a at Majelis Dzikir Tarekat Al-Qodiriyah wa Naqsabandiyah, Dusun Cikangkung Timur, Rengasdengklok, Karawang — a murid of #38 Tubagus Haji Ahmad Kadzim Asnawi (Menes, Banten), through the Banten/Asnawi line (#37 Suhari Cibeber → #36 Muhammad Asnawi Caringin → #35 Abdul Karim Tanara) down to #34 Ahmad Khotib Sambas. Independently corroborated at community level by S5.',
    summaryId: 'Jalur Karawang sesuai daftar S1: mursyid terminal #39a di Majelis Dzikir Tarekat Al-Qodiriyah wa Naqsabandiyah, Dusun Cikangkung Timur, Rengasdengklok, Karawang — murid #38 Tubagus Haji Ahmad Kadzim Asnawi (Menes, Banten), melalui jalur Banten/Asnawi (#37 Ahmad Suhari Cibeber → #36 Muhammad Asnawi Caringin → #35 Abdul Karim Tanara) turun ke #34 Ahmad Khotib Sambas. Dukungan silang tingkat komunitas dari S5.',
  },
  {
    key: 'AL_BANTANI',
    slug: 'jalur-al-bantani-ahmad-sukanta',
    name: 'Jalur Al-Bantani — Abah Haji Sukanta (Kaduparasi, Labuan)',
    shortName: 'Jalur Al-Bantani',
    region: 'Labuan, Pandeglang, Banten',
    terminalRank: '39b',
    evidenceLevel: 'B',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    dbEntity: '165-SANAD-000002',
    summary: 'The Al-Bantani transmission recorded in S1: terminal mursyid #39b, Syekh KH. Agung Ahmad Sukanta bin Salmin of Kaduparasi, Labuan, Banten (1935–2015 per S4) — listed in the same source line as the Karawang terminal, taking the tariqa, hirko(h) tasawuf and ijazah from the same #38 Ahmad Kadzim Asnawi (Menes). TQN Asnawiyah Pandeglang context per S6.',
    summaryId: 'Jalur Al-Bantani sesuai daftar S1: mursyid terminal #39b, Syekh KH. Agung Ahmad Sukanta bin Salmin dari Kaduparasi, Labuan, Banten (1935–2015 menurut S4) — tertulis satu baris dengan terminal Karawang, mengambil ilmu tarekat, hirko(h) tasawuf dan ijazah dari #38 Ahmad Kadzim Asnawi (Menes) yang sama. Konteks TQN Asnawiyah Pandeglang dari S6.',
  },
  {
    key: 'SURYALAYA',
    slug: 'jalur-tqn-suryalaya-abah-anom',
    name: 'Jalur TQN Suryalaya — Abah Anom (Tasikmalaya)',
    shortName: 'Jalur TQN Suryalaya',
    region: 'Suryalaya, Tasikmalaya, Jawa Barat',
    terminalRank: '37 (penomoran Suryalaya)',
    evidenceLevel: 'C',
    verificationStatus: 'TRADITIONAL_ACCOUNT',
    dbEntity: '165-SANAD-000003',
    summary: 'The Suryalaya transmission per the official institutional record S2: Abah Anom (Syekh KH. Ahmad Shohibulwafa Tajul Arifin, † 5 September 2011, silsilah ke-37) ← his father Abah Sepuh (Syaikh Abdullah Mubarok bin Nur Muhammad, silsilah ke-36, khirqah at age 72, founder of Pondok Pesantren Suryalaya 1905) ← Syaikh Tholhah bin Talabudin of Kalisapu, Cirebon (silsilah ke-35) ← Syaikh Ahmad Khatib Sambas (ke-34). Numbering agrees with S1 at the #34 anchor.',
    summaryId: 'Jalur Suryalaya menurut catatan resmi institusi (S2): Abah Anom (Syekh KH. Ahmad Shohibulwafa Tajul Arifin, † 5 September 2011, silsilah ke-37) ← ayahnya Abah Sepuh (Syaikh Abdullah Mubarok bin Nur Muhammad, silsilah ke-36, khirqah usia 72 tahun, pendiri Ponpes Suryalaya 1905) ← Syaikh Tholhah bin Talabudin dari Kalisapu, Cirebon (silsilah ke-35) ← Syaikh Ahmad Khatib Sambas (ke-34). Penomoran sepakat dengan S1 pada simpul #34.',
  },
]

// ---------------- assembled chains (render order: terminal → apex) ----------------

export type AssembledChain = {
  jalur: SanadJalur
  nodes: SanadNode[]
}

export function chainFor(jalurKey: string): AssembledChain | null {
  const jalur = SANAD_JALUR.find((j) => j.key === jalurKey)
  if (!jalur) return null

  let nodes: SanadNode[]
  if (jalur.key === 'SURYALAYA') {
    const terminal: SanadNode = {
      ...SEG_SURYALAYA[0],
      // the terminal is presented as recorded; rank kept as source numbering
    }
    nodes = [terminal, ...SEG_SURYALAYA.slice(1), ...SPINE]
  } else {
    const terminal = jalur.key === 'KARAWANG' ? TERMINAL_KARAWANG : TERMINAL_ALBANTANI
    nodes = [terminal, ...SEG_BANTEN, ...SPINE]
  }
  return { jalur, nodes }
}

export function allChains(): AssembledChain[] {
  return SANAD_JALUR.map((j) => chainFor(j.key)!).filter(Boolean)
}

export const SANAD_POLICY = {
  statusNote:
    'Recorded chains are displayed AS RECORDED from their identified sources. A recorded chain is a record of tradition — not a verified historical fact, not a spiritual legitimacy certificate, and never a certificate issued by 165.',
  statusNoteId:
    'Sanad yang terekam ditampilkan APA ADANYA dari sumbernya yang teridentifikasi. Sanad terekam adalah catatan tradisi — bukan fakta sejarah terverifikasi, bukan sertifikat legitimasi ruhani, dan bukan sesuatu yang diterbitkan 165.',
  collationNote:
    'Formal collation (Level A) is open: ijazah letters, talqin records, silsilah manuscripts and oral testimony from the jalur holders themselves can be deposited through the contribute workflow. Until then every chain carries its current evidence level — and stays below its ceiling.',
  collationNoteId:
    'Kolasi formal (Level A) terbuka: surat ijazah, catatan talqin, manuskrip silsilah, dan kesaksian lisan dari pemegang jalur dapat didepositkan lewat alur contribute. Sampai saat itu setiap sanad memakai tingkat buktinya sekarang — tidak pernah melebihi langit-langitnya.',
  numberingNote:
    'Numbering note (updated 25-12-2026): the original S1 posting (2023) left the numeral 20 empty and used the numeral 22 twice. On 25-12-2026 the same author — the Founder — directed that rank 20 be completed: #20 = Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani, putra & khalifah penerus #19 (S10, cross-checked against standard published Qodiriyah silsilahs). The chain now runs unbroken by rank 1→39; the double use of 22 remains recorded as-is. 165 never silently renumbers its sources — every change is a recorded directive.',
  numberingNoteId:
    'Catatan penomoran (diperbarui 25-12-2026): daftar S1 asli (2023) membiarkan angka 20 kosong dan memakai angka 22 dua kali. Pada 25-12-2026 penulisnya sendiri — Founder — mengarahkan nomor 20 diisi: #20 = Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani, putra & khalifah penerus #19 (S10, silang-cek silsilah Qodiriah standar terpublikasi). Rantai kini utuh 1→39 tanpa nomor kosong; pemakaian ganda angka 22 tetap terekam apa adanya. 165 tidak pernah menomori ulang sumbernya diam-diam — setiap perubahan adalah arahan yang terekam.',
  successornote:
    'Succession note: public records disagree about who (if anyone) continues after Abah Anom in the Suryalaya line. 165 records the disagreement without adjudicating it — no silsilah ke-38 is asserted here.',
  successorNoteId:
    'Catatan suksesi: catatan publik berbeda pendapat tentang siapa (jika ada) penerus Abah Anom di jalur Suryalaya. 165 mencatat perbedaan itu tanpa memutus — silsilah ke-38 tidak ditegaskan di sini.',
}

// ---------------- tafsir indah — ayat & hadis tentang sanad dan rijalullah ----------------
//
// Tafsir band bilingual Arab–Indonesia. Teks Arab direkam dari mushaf/hadis standar;
// terjemah Indonesia mengikuti gaya terjemah resmi. Catatan tafsir (note) ditulis
// untuk menjelaskan KAITAN ayat dengan makna sanad TQN — bukan fatwa, bukan keputusan.

export type SanadTafsir = {
  id: string
  kind: 'AYAT' | 'HADIS' | 'PERINGATAN AHLUL ILM'
  ar: string
  idn: string
  source: string
  note: string
}

export const SANAD_TAFSIR: SanadTafsir[] = [
  {
    id: 't1',
    kind: 'AYAT',
    ar: '﴿فِي بُيُوتٍ أَذِنَ اللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ يُسَبِّحُ لَهُ فِيهَا بِالْغُدُوِّ وَالْآصَالِ ۝ رِجَالٌ لَّا تُلْهِيهِمْ تِجَارَةٌ وَلَا بَيْعٌ عَن ذِكْرِ اللَّهِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ يَخَافُونَ يَوْمًا تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ﴾',
    idn: '"Dalam rumah-rumah yang Allah izinkan untuk dimuliakan dan disebut nama-Nya di dalamnya, yang bertasbih kepada-Nya pada waktu pagi dan petang — laki-laki yang tidak dilalaikan oleh perniagaan dan tidak pula oleh jual beli dari mengingat Allah, (dari) mendirikan salat dan menunaikan zakat. Mereka takut pada hari yang pada hari itu mengalihkan hati dan penglihatan."',
    source: 'QS. An-Nūr [24] : 36–37',
    note: 'Inilah ayat para Rijālullah yang paling dekat dengan jiwa tharīqah. Peta sanad TQN ini sesungguhnya peta warisan "rumah-rumah yang dimuliakan" itu: dari ribāṭ-ribāṭ Baghdad pada masa Junaid dan al-Jailani, hingga langgar-langgar dzikir di Karawang, Kaduparasi, dan Suryalaya — rumah yang sama, diisi dzikir yang sama, diwariskan lewat tangan yang bersambung.',
  },
  {
    id: 't2',
    kind: 'AYAT',
    ar: '﴿أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ ۝ الَّذِينَ آمَنُوا وَكَانُوا يَتَّقُونَ﴾',
    idn: '"Ingatlah, sesungguhnya para wali Allah, tidak ada kekhawatiran bagi mereka dan mereka tidak pula bersedih hati — (yaitu) mereka yang beriman dan senantiasa bertakwa."',
    source: 'QS. Yūnus [10] : 62–63',
    note: 'Ayat ini menegaskan ukuran kemuliaan seorang syekh: bukan garis keturunan dan bukan popularitas, melainkan iman dan takwa. Sebab itu menghormati para syekh dalam sanad adalah menghormati jalan iman dan takwa yang mereka tafsirkan dengan kehidupan mereka — bukan pemujaan pribadi.',
  },
  {
    id: 't3',
    kind: 'AYAT',
    ar: '﴿الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾',
    idn: '"(Yaitu) orang-orang yang beriman dan hati mereka menjadi tenteram dengan mengingat Allah. Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram."',
    source: 'QS. Ar-Raʿd [13] : 28',
    note: 'Denyut terendah dari seluruh silsilah ini adalah dzikir. Dzikir TQN bukan dzikir karangan: dzikirnya diambil dari guru yang mengambil dari gurunya, bersambung tanpa terputus sampai Rasulullah ﷺ — sehingga yang menenteramkan hati bukan sekadar bunyi, melainkan amanah yang bersambung.',
  },
  {
    id: 't4',
    kind: 'AYAT',
    ar: '﴿فَوَجَدَا عَبْدًا مِّنْ عِبَادِنَا آتَيْنَاهُ رَحْمَةً مِّنْ عِندِنَا وَعَلَّمْنَاهُ مِن لَّدُنَّا عِلْمًا﴾',
    idn: '"Maka bertemulah keduanya dengan seorang hamba di antara hamba-hamba Kami, yang telah Kami berikan kepadanya rahmat dari sisi Kami, dan telah Kami ajarkan kepadanya ilmu dari sisi Kami."',
    source: 'QS. Al-Kahf [18] : 65',
    note: '"ʿibādanā — hamba-hamba Kami" adalah sumber sebutan Ibadullah; ilmu "min ladunnā — dari sisi Kami" adalah gambaran tertinggi guru ruhani. Tarekat meyakini ilmu seperti ini berpindah melalui sanad yang bersambung: rahmat yang turun dari sisi Allah mengalir lewat tangan-tangan para syekh dalam peta ini.',
  },
  {
    id: 't5',
    kind: 'AYAT',
    ar: '﴿قُلْ هَٰذِهِ سَبِيلِي أَدْعُو إِلَى اللَّهِ عَلَى بَصِيرَةٍ أَنَا وَمَنِ اتَّبَعَنِي﴾',
    idn: '"Katakanlah: Inilah jalanku, aku dan orang-orang yang mengikutiku, kami mengajak kepada Allah dengan bukti yang terang."',
    source: 'QS. Yūsuf [12] : 108',
    note: '"Ṣabīlī — jalanku" adalah akar jiwa kata ṭarīqah. Jalan ini tidak pernah dilangkaki sendirian: ia dilangkaki bersama, di atas bekas-bekas langkah para mujaddid dan para syekh dalam sanad, dari Baghdad sampai Banten, sampai Karawang.',
  },
  {
    id: 't6',
    kind: 'PERINGATAN AHLUL ILM',
    ar: '"إِنَّمَا هَذَا الْعِلْمُ دِينٌ فَانْظُرُوا عَمَّنْ تَأْخُذُونَ دِينَكُمْ"',
    idn: '"Sesungguhnya ilmu ini adalah agama, maka perhatikanlah dari siapa kalian mengambil agama kalian."',
    source: 'Peringatan Ibnu Sīrīn — diriwayatkan pada muqaddimah Shahih Muslim',
    note: 'Satu kalimat yang memuat seluruh rahasia sanad: mengambil dzikir bukan sekadar memilih teknik, melainkan memilih tangan dari siapa cahaya itu diambil. Sebab itu 165 merekam sanad apa adanya — supaya murid tahu persis dari siapa ia mengambil.',
  },
  {
    id: 't7',
    kind: 'PERINGATAN AHLUL ILM',
    ar: '"اَلْأَسَانِيدُ مِنَ الدِّينِ لَوْلَا الْأَسَانِيدُ لَقَالَ مَنْ شَاءَ مَا شَاءَ"',
    idn: '"Sanad itu bagian dari agama; sekiranya bukan karena sanad, niscaya setiap orang akan berkata sesukanya."',
    source: 'Abdullah bin al-Mubārak — dikutip pada muqaddimah Shahih Muslim',
    note: 'Inilah tameng tharīqah dari pemalsuan. Sanad muttashil menjaga murid tidak tercecer pada guruluruhan karangan — dan inilah alasan setiap simpul pada peta ini direkam dengan sumber dan tingkat buktinya, tidak pernah dikarang.',
  },
  {
    id: 't8',
    kind: 'HADIS',
    ar: '"مَا جَلَسَ قَوْمٌ يَذْكُرُونَ اللَّهَ عَزَّ وَجَلَّ إِلَّا حَفَّتْهُمُ الْمَلَائِكَةُ وَغَشِيَتْهُمُ السَّكِينَةُ وَأَبْتَدَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ"',
    idn: '"Tidaklah duduk suatu kaum yang berdzikir kepada Allah Azza wa Jalla, kecuali mereka dikelilingi para malaikat, ketenangan menyelimuti mereka, dan Allah menyebut-beri mereka dalam kumpulan yang ada di sisi-Nya."',
    source: 'HR. Muslim — Kitab adz-Dzikir wal-Istighfar',
    note: 'Setiap majelis dzikir TQN hari ini — di Karawang, di Kaduparasi, di Suryalaya — adalah kelanjutan majelis-majelis para syekh dalam peta ini. Malaikat masih mengelilingi, sakinah masih menyelimuti; sanad adalah saksi bahwa majelis itu bukan baru, ia warisan yang bersambung.',
  },
]

// ---------------- frasa Arab indah untuk judul & penanda diagram ----------------

export const SANAD_ARABIC = {
  /** nama tarekat dalam bahasa Arab */
  orderNameAr: 'الطَّرِيقَةُ القَادِرِيَّةُ النَّقْشَبَنْدِيَّةُ',
  /** sanad bersambung sampai Rasulullah ﷺ */
  sanadMuttashilAr: 'السَّنَدُ المُتَّصِلُ إِلَى رَسُولِ اللهِ ﷺ',
  /** Ibadullah Rijalullah — sebutan indah para pemilik sanad */
  rijalTitleAr: 'عِبَادُ اللهِ وَرِجَالُ اللهِ',
  /** silsilah dzikir bersambung */
  silsilahAr: 'سَلْسِلَةُ الذِّكْرِ المُتَّصِلَةِ',
  /** satu sanad, tiga jalur */
  satuTigaAr: 'سَنَدٌ وَاحِدٌ · ثَلَاثَةُ مَسَارِكَ',
}
