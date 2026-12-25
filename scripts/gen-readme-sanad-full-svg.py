#!/usr/bin/env python3
# 165 — BAGAN FULL SANAD (assets/readme/sanad-full.svg)
# Rantai UTUH #1 → #39 dirender dari scripts/sanad-data.json
# (dump dari src/lib/sanad-data.ts — satu sumber kebenaran situs).
# Gaya visual: zamrud gelap + kuningan, SMIL murni (tanpa JS) — animasi hidup di GitHub.
# Jalankan: python3 scripts/gen-readme-sanad-full-svg.py
import json, html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'scripts' / 'sanad-data.json').read_text())
flow = DATA['flow']
segB = DATA['segBanten']
segS = DATA['segSuryalaya']
termK = DATA['terminalKarawang']
termA = DATA['terminalAlBantani']

def esc(s):
    return html.escape(s or '')

# nama pendek khusus chip kecil (tampilan saja — data tetap nama lengkap)
SHORT = {
    'imam-ali': 'Imam Ali bin Abi Thalib',
    'imam-husain': 'Imam Husain',
    'zainal-abidin': 'Imam Zainal Abidin',
    'muhammad-al-baqir': 'Imam Muhammad Al-Baqir',
    'jafar-shoddiq': "Imam Ja'far Shoddiq",
    'musa-al-kadhim': 'Imam Musa Al-Kadhim',
    'ali-bin-musa-ridho': 'Imam Ali bin Musa Ridho',
    'maruf-karakhi': "Syekh Ma'ruf Al-Karakhi",
    'sirrullah-saqati': 'Syekh Sirrullah Al-Saqati',
    'junaid-al-bagdadi': 'Junaid Al-Bagdadi',
    'abu-bakar-syibli': 'Syekh Abu Bakar Al-Syibli',
    'abdul-wahid-tamimi': 'Syekh Abdul Wahid Al-Tamimi',
    'abu-al-faraj-turtusi': 'Syekh Abu Al-Faraj Al-Turtusi',
    'hasan-ali-karakhi': 'Syekh Hasan Ali Al-Karakhi',
    'abu-said-mubarak': "Syekh Abu Sa'id Mubarak",
    'abdul-qadir-al-jaelani': 'Syekh Abdul Qodir Al-Jaelani',
    'abdul-aziz-bin-jaelani': 'Syekh Abdul Aziz bin Al-Jaelani',
    'muhammad-al-hattaq': 'Syekh Muhammad Al-Hattaq',
    'syamsuddin-2': 'Syekh Syamsuddin',
    'syaripuddin': 'Syekh Syaripuddin',
    'nurruddin': 'Syekh Nurruddin',
    'waliyuddin': 'Syekh Waliyuddin',
    'hisamuddin': 'Syekh Hisamuddin',
    'yahya': 'Syekh Yahya',
    'abu-bakar': 'Syekh Abu Bakar',
    'abdul-rohim': 'Syekh Abdul Rohim',
    'alim-utsman': 'Syekh Alim Utsman',
    'abdul-fattah': 'Syekh Abdul Fattah',
    'murod': 'Syekh Al-Alamah Murod',
    'syamsuddin-makkah': 'Syekh KH. Syamsuddin',
    'ahmad-khatib-sambas': 'Syekh KH. Maulana Ahmad Khotib Sambas',
    'abah-gana-karawang': 'Al Faqir KH. Syekh "Abah Gana Karawang"',
    'ahmad-sukanta-salmin': 'Syekh KH. Agung Ahmad Sukanta bin Salmin',
    'ahmad-kadzim-asnawi': 'TB. KH. Ahmad Kadzim Asnawi "Mama Kadzim"',
    'ahmad-suhari-cibeber': 'Syekh KH. Ahmad Suhari',
    'muhammad-asnawi-caringin': 'Syekh KH. Agung Muhammad Asnawi',
    'abdul-karim-tanara': 'Syekh KH. Agung Abdul Karim al-Bantani',
    'abah-anom': 'Syekh KH. A. Shohibulwafa Tajul Arifin "Abah Anom"',
    'abah-sepuh': 'Syaikh Abdullah Mubarok "Abah Sepuh"',
    'tholhah-talabudin': 'Syaikh Tholhah bin Talabudin',
}
def short(n):
    return SHORT.get(n['key'], n['name'])

by = lambda r: [n for n in flow if n['rank'] == r]
apex = [n for n in flow if n.get('kind') == 'APEX']          # #1, #2 (flow arus: 2 lalu 1)
rasul = [n for n in flow if n.get('kind') == 'RASUL']        # #3
q_early = [n for n in flow if not n.get('kind') and not n.get('founderOf') and 4 <= n['rank'] <= 17]
n18 = [n for n in flow if n['rank'] == 18][0]
n19 = [n for n in flow if n['rank'] == 19][0]
n20 = [n for n in flow if n['rank'] == 20][0]
naqsh = [n for n in flow if n['rank'] == 22 and n.get('founderOf') == 'NAQSABANDIYAH'][0]
tail = [n for n in flow if 21 <= n['rank'] <= 33 and not n.get('kind') and not n.get('founderOf')]
sambas = [n for n in flow if n['rank'] == 34][0]

# ---- palet ----
BG1, BG2 = '#06100d', '#0a1c15'
INK, INK2 = '#e9f5ef', '#9fc4b4'
GOLD, GOLD2, GOLD3 = '#f0cf8a', '#e6b866', '#8a6a2a'
EMER, EMER2, EMER3 = '#3ddc9a', '#2fbd8b', '#10b981'
LINE = '#1c3a2f'
CARD = '#0d241b'
NEWBG = '#143a2a'

W = 1200
parts = []

# ---------- helpers ----------
def rank_pill(x, y, rank, r=11, fill='#132e24', stroke=EMER2, text=INK):
    fs = 10 if len(str(rank)) < 3 else 8.5
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1.1"/>'
            f'<text x="{x}" y="{y + fs * 0.36}" text-anchor="middle" font-family="Verdana,Arial,sans-serif" '
            f'font-size="{fs}" font-weight="bold" fill="{text}">{rank}</text>')

def chip(x, y, w, h, node, tone='normal'):
    """chip simpul: rank pill + nama + arab (+tanggal)"""
    n = node
    tone_fill = {'normal': CARD, 'new': NEWBG, 'founder': '#132e24', 'pivot': '#0f3d2c', 'apex': '#122e26'}
    tone_stroke = {'normal': LINE, 'new': EMER, 'founder': GOLD2, 'pivot': GOLD, 'apex': GOLD3}
    fill = tone_fill[tone]
    stroke = tone_stroke[tone]
    glow = ''
    if tone == 'new':
        glow = (f'<circle cx="{x + 18}" cy="{y + 16}" r="14" fill="none" stroke="{EMER}" stroke-width="1" opacity="0.55">'
                f'<animate attributeName="r" values="12;20;12" dur="2.6s" repeatCount="indefinite"/>'
                f'<animate attributeName="opacity" values="0.55;0.08;0.55" dur="2.6s" repeatCount="indefinite"/>'
                f'</circle>')
    s = [f'<g>{glow}<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="11" fill="{fill}" stroke="{stroke}" stroke-width="{1.6 if tone != "normal" else 1.1}"/>']
    s.append(rank_pill(x + 18, y + 16, n['rank']))
    # nama latin (maks 2 baris)
    name = short(n)
    words = name.split(' ')
    line1, line2 = name, ''
    if len(name) > 24:
        line1, line2 = '', name
        while words and len(line1 + (' ' if line1 else '') + words[0]) <= 24:
            line1 = (line1 + ' ' if line1 else '') + words.pop(0)
        line2 = ' '.join(words)
    tx = x + 34
    s.append(f'<text x="{tx}" y="{y + 20}" font-family="Verdana,Georgia,sans-serif" font-size="11.5" font-weight="600" fill="{INK}">{esc(line1)}</text>')
    if line2:
        s.append(f'<text x="{tx}" y="{y + 32}" font-family="Verdana,Georgia,sans-serif" font-size="11.5" font-weight="600" fill="{INK}">{esc(line2)}</text>')
    # arab
    if n.get('nameAr'):
        ar_y = y + 32 if not line2 else y + 46
        s.append(f'<text x="{x + w - 10}" y="{ar_y}" text-anchor="end" direction="rtl" '
                 f'font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="12.5" fill="{GOLD if tone in ("founder","pivot","new") else INK2}">{esc(n["nameAr"])}</text>')
    # tanggal (satukan ke baris terakhir chip)
    if n.get('dates'):
        d_y = y + h - 7
        dates = n['dates']
        if len(dates) > 38:
            dates = dates[:35] + '…'
        s.append(f'<text x="{x + 10}" y="{d_y}" font-family="Verdana,Arial,sans-serif" font-size="8.8" fill="{EMER2}">{esc(dates)}</text>')
    s.append('</g>')
    return ''.join(s)

def vconn(cx, y1, y2, label='', label_ar='', stroke=EMER3):
    """konektor dash beranimasi + label bertumpuk di kanan garis"""
    dash = (f'<line x1="{cx}" y1="{y1}" x2="{cx}" y2="{y2}" stroke="{stroke}" stroke-width="1.3" '
            f'stroke-dasharray="5 6" opacity="0.8">'
            f'<animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.6s" repeatCount="indefinite"/></line>')
    head = f'<path d="M {cx - 5} {y2 - 6} L {cx} {y2} L {cx + 5} {y2 - 6}" fill="none" stroke="{stroke}" stroke-width="1.4"/>'
    mid = (y1 + y2) / 2
    lab = ''
    if label and label_ar:
        lab = (f'<text x="{cx + 14}" y="{mid - 1}" font-family="Verdana,Arial,sans-serif" font-size="10" fill="{INK2}" opacity="0.95">{esc(label)}</text>'
               f'<text x="{cx + 14}" y="{mid + 13}" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="12" fill="{GOLD2}">{esc(label_ar)}</text>')
    elif label:
        lab = f'<text x="{cx + 14}" y="{mid + 4}" font-family="Verdana,Arial,sans-serif" font-size="10" fill="{INK2}" opacity="0.95">{esc(label)}</text>'
    elif label_ar:
        lab = f'<text x="{cx + 14}" y="{mid + 4}" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="12" fill="{GOLD2}">{esc(label_ar)}</text>'
    return dash + head + lab

def phase_title(x, y, no, title, sub, color=GOLD2):
    return (f'<g><rect x="{x}" y="{y - 14}" width="46" height="20" rx="6" fill="{color}" opacity="0.16"/>'
            f'<text x="{x + 8}" y="{y}" font-family="Verdana,Arial,sans-serif" font-size="10.5" font-weight="bold" fill="{color}">FASE {no}</text>'
            f'<text x="{x + 58}" y="{y}" font-family="Georgia,serif" font-size="14.5" font-weight="bold" fill="{INK}">{esc(title)}</text>'
            f'<text x="{x + 58}" y="{y + 15}" font-family="Verdana,Arial,sans-serif" font-size="9.5" fill="{INK2}">{esc(sub)}</text></g>')

# ---------- build ----------
y = 0
# header
parts.append(f'''<rect x="0" y="0" width="{W}" height="132" fill="url(#bg)"/>
  <rect x="0" y="0" width="{W}" height="132" fill="url(#lattice)"/>
  <rect x="-300" y="0" width="300" height="132" fill="url(#sweep)">
    <animateTransform attributeName="transform" type="translate" values="-320,0;1240,0" dur="7s" repeatCount="indefinite"/>
  </rect>
  <text x="{W / 2}" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="27" font-weight="bold" fill="url(#gold)">BAGAN SANAD TQN — UTUH #1 → #39</text>
  <text x="{W / 2}" y="78" text-anchor="middle" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="20" fill="{GOLD}">الطَّرِيقَةُ القَادِرِيَّةُ النَّقْشَبَنْدِيَّةُ · السَّنَدُ المُتَّصِلُ إِلَى رَسُولِ اللهِ ﷺ</text>
  <text x="{W / 2}" y="102" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="10.5" fill="{INK2}">Rantai lengkap tanpa nomor kosong · 44 simpul terekam · dirender dari src/lib/sanad-data.ts (satu sumber kebenaran)</text>
  <text x="{W / 2}" y="118" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="10.5" fill="{EMER2}">Nomor 20 terisi: <tspan font-weight="bold" fill="{EMER}">Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani</tspan> — arahan Founder 25-12-2026 (S10) · angka 22 dipakai 2× apa adanya</text>''')
y = 158

# fase 1 — apex + rasul
parts.append(phase_title(60, y, 1, 'Sumber segala sumber — Apex sanad', '#1–#2 direkam apa adanya · Rasulullah ﷺ puncak sanad manusiawi'))
y += 18
ax = W / 2
parts.append(chip(ax - 330, y, 300, 54, apex[0], 'apex'))
parts.append(chip(ax + 30, y, 300, 54, apex[1], 'apex'))
parts.append(vconn(ax, y + 58, y + 84))
parts.append(chip(ax - 330, y + 86, 660, 58, rasul[0], 'pivot'))
y += 86 + 58

# fase 2 — qodiriah
parts.append(vconn(ax, y + 4, y + 30, 'sanad Qodiriah — via Sayyidina Ali', 'سَنَدُ القَادِرِيَّةِ'))
y += 42
parts.append(phase_title(60, y, 2, 'Punggung Qodiriah — Ali → Ahlul Bait → para syekh Baghdad', '#4 → #20 · tahun klasik dari riwayat biografi standar (S9)', EMER2))
y += 26
# grid 5 kolom (nama panjang aman) — q_early 14 chip = 5+5+4
cw, ch, gx = 220, 64, 12
per_row = 5
rows_q = [q_early[i:i + per_row] for i in range(0, len(q_early), per_row)]
total_w = per_row * cw + (per_row - 1) * gx
x0 = (W - total_w) / 2
for ri, row in enumerate(rows_q):
    for i, n in enumerate(row):
        parts.append(chip(x0 + i * (cw + gx), y + ri * (ch + 10), cw, ch, n))
y += len(rows_q) * (ch + 10) + 6
parts.append(vconn(ax, y, y + 24))
y += 28
# baris 18-19-20 (3 chip lebar; #19 founder, #20 baru direkam)
w3, h3 = 348, 74
xs = [W / 2 - w3 - 18, W / 2 - w3 / 2 - 18 + 0, 0]
x18, x19, x20 = W / 2 - w3 / 2 - w3 - 14, W / 2 - w3 / 2 - 7 + 0, W / 2 + w3 / 2 + 14
x18 = W / 2 - (w3 * 1.5) - 14
x19 = W / 2 - w3 / 2
x20 = W / 2 + w3 / 2 + 14
parts.append(chip(x18, y, w3, h3, n18, 'normal'))
parts.append(chip(x19, y, w3, h3, n19, 'founder'))
parts.append(chip(x20, y, w3, h3, n20, 'new'))
parts.append(f'<g><rect x="{x20 + w3 - 150}" y="{y - 12}" width="150" height="18" rx="9" fill="{EMER}" opacity="0.92"/>'
             f'<text x="{x20 + w3 - 75}" y="{y + 1}" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-size="9.5" font-weight="bold" fill="#06100d">TERISI 25-12-2026 · S10</text>'
             f'<animate attributeName="opacity" values="0.92;0.45;0.92" dur="3s" repeatCount="indefinite"/></g>')
for cx in (x18 + w3 / 2, x19 + w3 / 2):
    parts.append(f'<line x1="{cx}" y1="{y + h3}" x2="{cx}" y2="{y + h3 + 14}" stroke="{EMER3}" stroke-width="1.1" stroke-dasharray="4 5" opacity="0.7"/>')
parts.append(f'<line x1="{x20 + w3 / 2}" y1="{y + h3}" x2="{x20 + w3 / 2}" y2="{y + h3 + 14}" stroke="{EMER}" stroke-width="1.3" stroke-dasharray="4 5">'
             f'<animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.4s" repeatCount="indefinite"/></line>')
y += h3 + 18

# fase 3 — naqsyabandi
parts.append(vconn(ax, y, y + 30, 'penyisipan Naqsabandiah', 'إِدْرَاجُ النَّقْشَبَنْدِيَّةِ', GOLD3))
y += 40
parts.append(phase_title(60, y, 3, 'Penyisipan Naqsabandiah — Syekh Bahauddin an-Naqsyabandiyah', 'angka 22 dipakai ulang oleh daftar sumber — direkam apa adanya, tidak dinomori ulang', GOLD2))
y += 26
parts.append(f'<rect x="{W / 2 - 350}" y="{y}" width="700" height="66" rx="11" fill="none" stroke="{GOLD3}" stroke-width="1.2" stroke-dasharray="7 6" opacity="0.8">'
             f'<animate attributeName="stroke-dashoffset" from="26" to="0" dur="2.2s" repeatCount="indefinite"/></rect>')
parts.append(chip(W / 2 - 344, y + 6, 688, 54, naqsh, 'founder'))
y += 66 + 18

# fase 4 — punggung bersama + sambas
parts.append(vconn(ax, y, y + 30, 'punggung bersama menuju konvergensi', 'إِلَى مِلْتَقَى المَسَارِكَ'))
y += 40
parts.append(phase_title(60, y, 4, 'Punggung bersama — para syekh Baghdad & Makkah (#21 → #33)', 'tahun wafat #31–#32 terekam pada daftar S1 sendiri', EMER2))
y += 26
rows_t = [tail[i:i + per_row] for i in range(0, len(tail), per_row)]
for ri, row in enumerate(rows_t):
    for i, n in enumerate(row):
        parts.append(chip(x0 + i * (cw + gx), y + ri * (ch + 10), cw, ch, n))
y += len(rows_t) * (ch + 10) + 6
parts.append(vconn(ax, y, y + 24, 'titik temu ketiga jalur'))
y += 28
parts.append(f'<rect x="60" y="{y}" width="{W - 120}" height="74" rx="13" fill="url(#goldband)" stroke="{GOLD}" stroke-width="1.8"/>'
             f'<rect x="60" y="{y}" width="{W - 120}" height="74" rx="13" fill="url(#shimmer)"/>')
parts.append(rank_pill(96, y + 37, sambas['rank'], 14, '#1d3a2c', GOLD, GOLD))
parts.append(f'<text x="120" y="{y + 30}" font-family="Georgia,serif" font-size="16" font-weight="bold" fill="{GOLD}">{esc(sambas["name"])}</text>'
             f'<text x="120" y="{y + 48}" font-family="Verdana,Arial,sans-serif" font-size="10.5" fill="{INK}">Pendiri Tarekat Qodiriah wa Naqsabandiyah · titik temu ketiga jalur · {esc(sambas.get("dates", ""))}</text>'
             f'<text x="{W - 84}" y="{y + 40}" text-anchor="end" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="17" fill="{GOLD}">{esc(sambas.get("nameAr", ""))}</text>')
y += 74 + 18

# fase 5 — tiga jalur terminal
parts.append(vconn(ax, y, y + 30, 'tiga jalur terminal — murid-penerus tercatat', 'ثَلَاثَةُ مَسَارِكَ'))
y += 40
parts.append(phase_title(60, y, 5, 'Tiga jalur terminal — direkam dari sumber berbeda, dipertemukan di #34', 'Karawang & Al-Bantani dari jalur Banten/Asnawi S1 (#38 → #35) · Suryalaya dari penomoran resmi S2', GOLD2))
y += 26
col_w, gap = 344, 20
cols_x = [60, 60 + col_w + gap, 60 + 2 * (col_w + gap)]
cols = [
    ('Jalur Karawang', 'مَسْلَكُ كَارَاوَانْغ', 'S1 #39a · 165-SANAD-000001', 'Cikangkung, Rengasdengklok, Karawang', [termK, segB[0]]),
    ('Jalur Al-Bantani (Kaduparasi)', 'مَسْلَكُ البَنْتَانِيِّ الكَادُوبَرَاسِيِّ', 'S1 #39b · 165-SANAD-000002', 'Kaduparasi, Labuan, Pandeglang, Banten', [termA, segB[0]]),
    ('Jalur TQN Suryalaya', 'مَسْلَكُ سُورِيَلَايَا', 'S2 ke-37 · 165-SANAD-000003', 'Suryalaya, Pagerageung, Tasikmalaya', list(segS)),
]
col_h_max = 0
for ci, (title, tar, badge, region, nodes) in enumerate(cols):
    cx = cols_x[ci]
    n_nodes = len(nodes)
    chh = 96
    box_h = 76 + n_nodes * (chh + 14) + 12
    col_h_max = max(col_h_max, box_h)
    parts.append(f'<rect x="{cx}" y="{y}" width="{col_w}" height="{box_h}" rx="13" fill="{CARD}" stroke="{GOLD3}" stroke-width="1.1" opacity="0.95"/>')
    parts.append(f'<text x="{cx + 12}" y="{y + 22}" font-family="Georgia,serif" font-size="13.5" font-weight="bold" fill="{GOLD}">{esc(title)}</text>'
                 f'<text x="{cx + col_w - 12}" y="{y + 24}" text-anchor="end" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="13" fill="{GOLD2}">{esc(tar)}</text>'
                 f'<text x="{cx + 12}" y="{y + 40}" font-family="Verdana,Arial,sans-serif" font-size="9" fill="{EMER2}">{esc(badge)} · {esc(region)}</text>')
    ny = y + 52
    for ni, n in enumerate(nodes):
        if ni > 0:
            parts.append(f'<line x1="{cx + col_w / 2}" y1="{ny - 12}" x2="{cx + col_w / 2}" y2="{ny}" stroke="{EMER3}" stroke-width="1.1" stroke-dasharray="4 5">'
                         f'<animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.4s" repeatCount="indefinite"/></line>'
                         f'<path d="M {cx + col_w / 2 - 4} {ny - 4} L {cx + col_w / 2} {ny} L {cx + col_w / 2 + 4} {ny - 4}" fill="none" stroke="{EMER3}" stroke-width="1.2"/>')
        tone = 'pivot' if ni == 0 else 'normal'
        # chip kolom: rank + nama pendek + arab + tanggal (2 baris nama)
        n2 = dict(n)
        parts.append(f'<g><rect x="{cx + 10}" y="{ny}" width="{col_w - 20}" height="{chh}" rx="10" fill="{"#0f3d2c" if tone == "pivot" else "#0a1e17"}" stroke="{"#e6b866" if tone == "pivot" else LINE}" stroke-width="{"1.5" if tone == "pivot" else "1"}"/>')
        parts.append(rank_pill(cx + 28, ny + 17, n2['rank']))
        nm = short(n2)
        # bungkus nama jadi maks 2 baris utk kolom
        words = nm.split(' ')
        l1 = ''
        while words and len(l1 + (' ' if l1 else '') + words[0]) <= 30:
            l1 = (l1 + ' ' if l1 else '') + words.pop(0)
        l2 = ' '.join(words)
        parts.append(f'<text x="{cx + 44}" y="{ny + 21}" font-family="Verdana,Georgia,sans-serif" font-size="11" font-weight="600" fill="{INK}">{esc(l1)}</text>')
        if l2:
            parts.append(f'<text x="{cx + 44}" y="{ny + 34}" font-family="Verdana,Georgia,sans-serif" font-size="11" font-weight="600" fill="{INK}">{esc(l2)}</text>')
        if n2.get('nameAr'):
            parts.append(f'<text x="{cx + col_w - 22}" y="{ny + 52}" text-anchor="end" direction="rtl" font-family="Amiri,Scheherazade,Noto Naskh Arabic,serif" font-size="12" fill="{GOLD2 if tone == "pivot" else INK2}">{esc(n2["nameAr"])}</text>')
        if n2.get('place'):
            pl = n2['place']
            if len(pl) > 44:
                pl = pl[:41] + '…'
            parts.append(f'<text x="{cx + 16}" y="{ny + 70}" font-family="Verdana,Arial,sans-serif" font-size="8.8" fill="{INK2}">{esc(pl)}</text>')
        if n2.get('dates'):
            dd = n2['dates']
            if len(dd) > 44:
                dd = dd[:41].rsplit(' ', 1)[0] + '…'
            parts.append(f'<text x="{cx + 16}" y="{ny + 86}" font-family="Verdana,Arial,sans-serif" font-size="8.8" fill="{EMER2}">{esc(dd)}</text>')
        parts.append('</g>')
        ny += chh + 14
y += col_h_max + 18

# footer — legenda & sumber
parts.append(f'<rect x="60" y="{y}" width="{W - 120}" height="86" rx="12" fill="#08150f" stroke="{LINE}" stroke-width="1"/>')
parts.append(f'''<text x="80" y="{y + 24}" font-family="Verdana,Arial,sans-serif" font-size="10" font-weight="bold" fill="{GOLD2}">SUMBER</text>
  <text x="80" y="{y + 42}" font-family="Verdana,Arial,sans-serif" font-size="9.5" fill="{INK2}">S1 daftar silsilah bernomor Founder (KASKUS 13-12-2023) · S2 situs resmi Suryalaya · S9 referensi biografi publik (tanggal) · S10 arahan Founder 25-12-2026 (nomor 20) + silang-cek silsilah Qodiriah standar terpublikasi</text>
  <text x="80" y="{y + 62}" font-family="Verdana,Arial,sans-serif" font-size="9.5" fill="{INK2}">Sanad terekam ditampilkan APA ADANYA — catatan tradisi, bukan fakta sejarah terverifikasi, bukan sertifikat legitimasi ruhani.</text>
  <text x="80" y="{y + 78}" font-family="Verdana,Arial,sans-serif" font-size="9.5" fill="{EMER2}">Diagram web interaktif: 165.web.id/#trust · halaman per-jalur: 165.web.id/sanad</text>''')
y += 86 + 34

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {y}" width="{W}" height="{y}" role="img" '
       f'aria-label="Bagan sanad TQN utuh nomor 1 sampai 39 — nomor 20 Syekh Abdul Aziz bin Abdul Qodir Al-Jaelani">\n'
       '<defs>'
       f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{BG1}"/><stop offset="0.55" stop-color="{BG2}"/><stop offset="1" stop-color="{BG1}"/></linearGradient>'
       f'<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{GOLD3}"/><stop offset="0.5" stop-color="{GOLD}"/><stop offset="1" stop-color="{GOLD3}"/></linearGradient>'
       f'<linearGradient id="goldband" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d241b"/><stop offset="0.5" stop-color="#143428"/><stop offset="1" stop-color="#0d241b"/></linearGradient>'
       f'<linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{EMER}" stop-opacity="0"/><stop offset="0.5" stop-color="{EMER}" stop-opacity="0.13"/><stop offset="1" stop-color="{EMER}" stop-opacity="0"/></linearGradient>'
       f'<linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{GOLD}" stop-opacity="0"/><stop offset="0.5" stop-color="{GOLD}" stop-opacity="0.14"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/></linearGradient>'
       '<pattern id="lattice" width="76" height="76" patternUnits="userSpaceOnUse">'
       f'<g fill="none" stroke="{EMER2}" stroke-opacity="0.07" transform="translate(38,38)">'
       '<rect x="-15" y="-15" width="30" height="30"/><rect x="-15" y="-15" width="30" height="30" transform="rotate(45)"/></g></pattern>'
       '</defs>\n'
       f'<rect x="0" y="0" width="{W}" height="{y}" fill="url(#bg)"/>\n'
       + '\n'.join(parts) + '\n</svg>\n')

out = ROOT / 'assets' / 'readme' / 'sanad-full.svg'
out.write_text(svg)
print('SVG:', out, f'({out.stat().st_size // 1024}KB, tinggi {y}px)')
