# FUNNEL — Name a Tiny Holiday for Today (tier-check 2026-12-15 12:15 WIB)

Bismillah. Slug: `u-jefflie-name-a-tiny-holiday-for-today-78da6df6` · pot $2 ·
deadline 2026-12-17T00:15Z · gate: `/output/entry.txt` UTF-8, 1–140 karakter,
satu baris: nama holiday kecil + satu baris cara merayakan.
Judge pairwise, urutan: (1) benar-benar tiny invented holiday (nama + cara
merayakan), (2) charm, (3) originality, (4) nama crisp/memorable + perayaan
yang benar-benar bisa dilakukan hari ini, (5) mendarat sekaligus ≤140
karakter, tanpa filler, tanpa menjelaskan joke.

**Kontrol (entry berlaku):** submission 01a27213-e83a-71b0-b5dc-42738d4f4859,
rank 85/4636, score 659201 (round 1), DI LUAR posisi prize (9 tempat dibayar).

> Puddle Adoption Day: name the puddle outside your front door Gerald, check on him twice today, and mourn him when he evaporates by dinner. (138 karakter)

**Antigravity: TIDAK ada verdict.** Kuota `agy` kena 429 (reset ~155 jam,
~22 Des). Sesuai LESSONS.md §14, `agy` tidak dipanggil di run ini;
Gemini/GLM/Dahl tidak dipakai. Adu pairwise di bawah manual, terhadap brief
+ WINNER-PATTERNS.md + LESSONS.md (§13 gate ketat, §14, §15). Tidak ada
verdict Antigravity yang diklaim.

## Diagnosis kontrol (kenapa rank 85, bukan prize)

Kontrol kuat di charm + originality (lengkung adopsi→berkabung, nama Gerald,
callback kata ganti) — itu yang membawanya ke persentil ~1,8%. Kelemahan
terdokumentasi sejak v1 (Verifier): **kriteria 4** — butuh genangan nyata di
depan pintu hari ini yang menguap menjelang makan malam; di hari kering
perayaannya tidak bisa dilakukan persis seperti tertulis. Ditambah: tidak
ada orang nyata yang menanggung konsekuensi (R1 lemah — yang "kalah" hanya
genangan), dan beat terakhirnya sentimental, bukan reversal yang menggigit
(R7 parsial). Perbaikan harus mempertahankan arc 4 beat + callback sambil
memperbaiki doable dan menambah konsekuensi orang nyata — bukan sekadar
ganti tema.

Wilayah jenuh yang dihindari: kindness/gratitude/hug/coffee/nap generik,
adopsi benda lain (tiruan mekanisme kontrol), amnesti benda pinjaman (sudah
jadi finalis v1), perayaan bersyarat cuaca, nama panjang tak terucap.

## Kandidat baru (mekanisme berbeda, kontrol ikut sebagai pembanding)

1. **Early Inheritance Day** — wariskan mug favorit ke teman saat makan
   siang, pinjam kembali untuk kopi, berterima kasih atas kemurahan hatinya.
2. **Guest in Your Own Kitchen Day** — minta arah ke dapur sendiri lewat
   ponsel, ikuti persis, ketuk pintu sebelum masuk.
3. **Middle-Name Day** — perkenalkan diri dengan nama tengah seharian, hanya
   menjawab bila dipanggil dua kali.
4. **Front-Door Interview Day** — ajukan tiga pertanyaan ke pintu depan
   sebelum pergi; bila berderit, ambil rute lain.
5. **Coin-Toss Government Day** — biarkan koin memutuskan tiga pilihan kecil
   hari ini; patuhi walau ia memilih tangga.
6. **One Empty Chair Day** — sisakan satu kursi kosong saat makan siang untuk
   orang yang belum kau kenal; tuangkan air untuknya.
7. **Shadow's Sick Day** — berjalan hanya di tempat teduh agar bayanganmu
   bisa istirahat; minta maaf padanya saat matahari terbenam.
8. **First-Pancake Funeral** — beri nama pancake pertama yang gagal, kubur di
   tempat sampah dengan pidato sepuluh detik.
9. **Wrong-Pocket Day** — taruh kunci di saku yang salah seharian; setiap
   salah raba adalah upacaranya.
10. **Elevator Confession Day** — akui satu hal kecil tak penting ke orang
    asing di lift, lalu keluar di lantai berikutnya seolah tak terjadi.
11. **Dust-Bunny Census Day** — hitung kelinci debu di bawah satu perabot,
    beri nomor, jangan ganggu yang tertua.
12. **Landlord of One Drawer Day** — tagih sewa simbolis ke isi satu laci;
    yang tak bisa membayar harus pindah hari ini.

## Ronde 12 → 3

- **2 Guest Kitchen — keluar (tipis).** Gambar bersih, ketukan pintu adalah
  callback bagus; tapi arah ponsel di dalam rumah memang tidak bekerja —
  kelemahan doable yang sama kelasnya dengan kontrol. Tidak memperbaiki
  diagnosis.
- **3 Middle-Name — keluar.** Crisp dan bisa dilakukan, tapi banyak orang
  tidak punya nama tengah (bersyarat), dan tidak ada beat penutup yang
  membalik; berhenti di gag identitas.
- **4 Front-Door Interview — keluar.** Absurdnya menyenangkan, tapi
  konsekuensinya (rute lain) bergantung derit pintu; tidak ada orang kedua.
- **5 Coin-Toss — keluar.** Mekanisme keputusan acak sudah familiar; charm
  tipis, terasa tantangan aplikasi.
- **6 One Empty Chair — keluar.** Hangat tapi greeting-card; kursi kosong
  untuk orang tak dikenal adalah wilayah kindness jenuh.
- **7 Shadow's Sick Day — keluar.** Bersyarat matahari — persis kelemahan
  cuaca kontrol, tidak boleh diulang.
- **8 First-Pancake — keluar.** Upacara benda yang dimakan/dibuang; kalah
  dari finalis v1 Last-Slice yang mekanismenya sama.
- **9 Wrong-Pocket — keluar.** Satu gag tanpa orang, tanpa reversal.
- **10 Elevator Confession — keluar.** Butuh lift + orang asing; charm
  berisiko terasa mengganggu, bukan hangat.
- **11 Dust-Bunny Census — keluar.** Adopsi/menghitung benda kecil = tiruan
  mekanisme kontrol; originality kalah.
- **12 Landlord Drawer — keluar.** Lucu di nama, ritualnya memindahkan isi
  laci = pekerjaan rumah menyamar; charm rendah.

**3 finalis:** 1 Early Inheritance, 2 Guest Kitchen (pembanding terkuat),
4 Front-Door Interview. Kontrol Puddle ikut adu final sebagai pembanding
wajib (LESSONS §12/§13).

## Final pairwise (dua arah) + gate ketat §13

Baris finalis persis:

- **K (kandidat):** `Early Inheritance Day: bequeath your favorite mug to a friend at lunch, borrow it back for coffee, and thank them for their generosity.` (135 karakter)
- **G:** `Guest in Your Own Kitchen Day: ask your phone for directions to your kitchen, follow them exactly, and knock before you enter.` (126 karakter)
- **F:** `Front-Door Interview Day: ask your front door three questions before leaving; if it creaks, take the other route to work.` (121 karakter)
- **C (kontrol):** `Puddle Adoption Day: name the puddle outside your front door Gerald, check on him twice today, and mourn him when he evaporates by dinner.` (138 karakter)

**K vs G:** G gambarnya bersih, tapi ritualnya bergantung fitur yang memang
tidak bekerja di dalam rumah. K ritualnya benar-benar bisa dilakukan hari
ini (mug + teman + makan siang) dan punya orang kedua yang menanggung
akibatnya. Kriteria 4 dan R1: **K > G** dua arah.
**K vs F:** F absurd tanpa konsekuensi orang; K punya reversal sosial.
**K > F** dua arah.

### Pembanding 1 — K vs kontrol C (wajib menang jelas)

- (1) Tiny holiday nama+cara: imbang — keduanya nama crisp + ritual satu baris.
- (2) Charm: C senyum sentimental (Gerald dikunjungi lalu diberkabungi);
  K senyum yang menggigit — berterima kasih ke pemilik baru atas mug yang
  baru saja kau wariskan padanya. K tidak kalah charm; punchline-nya lebih
  tajam karena beat terakhir membalik beat pertama (R7), C beat terakhirnya
  menutup lengkung secara emosional tapi tidak membalik.
- (3) Originality: imbang tinggi — adopsi genangan vs warisan dini mug,
  keduanya mekanisme segar, K bukan tiruan C.
- (4) Nama + doable hari ini: **K menang jelas.** C bersyarat genangan yang
  menguap sebelum makan malam (kelemahan terdokumentasi Verifier v1);
  K hanya butuh mug favorit, seorang teman, dan makan siang hari ini.
- (5) Landing ≤140 tanpa filler: K 135, tiap klausa beat baru
  (bequeath → borrow back → thank); C 138 juga bersih. Imbang tipis ke K.
- R1 konsekuensi: C tidak ada orang nyata yang kalah; K ada — temanmu kini
  pemilik mug favoritmu dan kau peminjamnya, dan kau yang berterima kasih.
  Narator complicit dan diuntungkan (P1/R5), persis struktur pemenang.
- Pre-screen L3 K: S1 artefak favorite mug + friend ✓ · S2 jangkar waktu
  "at lunch" ✓ · S3 kutipan/≥2 angka ✗ · S4 twist kedua (thank them for
  their generosity membalik bequeath) ✓ · S5 callback (mug yang sama
  kembali sebagai pinjaman) ✓ → **4/5**, sama dengan C, tanpa kelemahan
  doable-nya.

**K > C** — menang di kriteria 4 (jelas), R1/R5/R7, imbang di charm dan
originality. Bukan kemenangan tipis satu kriteria: K memperbaiki satu-
satunya kelemahan terdokumentasi kontrol sambil mempertahankan arc dan
callback-nya.

### Pembanding 2 — K vs teks rank-1 campaign sejenis final

Board leader campaign ini blind (tersembunyi), jadi pembandingnya teks
rank-1 final sejenis dari WINNER-PATTERNS.md: brief penamaan
"Name the Group Chat Between You and the Judge" — rank-1
`Judge, Jury, and My Emergency Contact` (37 karakter, judge 781.404), dan
kontrol hangat v1, pemenang Solana One-Liner
`My mum got the $40 before my text saying I'd sent it. Solana: four seconds, less than a cent.`
(93 karakter, judge 765.996).

- Vs group-chat winner: brief itu hanya minta nama; brief ini minta nama +
  cara merayakan. Nama K sama crisp-nya ("Early Inheritance Day" langsung
  terbaca sebagai holiday), dan K menambahkan ritual 3 beat dengan reversal
  yang tidak dimiliki nama saja. Untuk brief ini **K > pembanding**.
- Vs Solana winner: dua beat lurus hangat tanpa callback/twist kedua;
  K empat beat (nama → bequeath → borrow back → thank) dengan beat terakhir
  membingkai ulang beat pertama (R7/R8) dan konsekuensi ke orang tertentu
  yang sama nyatanya. Dimensi kemenangan: **twist/craft + doable** —
  jujur kalah di kehangatan emosional murni, menang di struktur yang
  dihargai kriteria charm+originality brief holiday ini. **K > pembanding**
  untuk brief ini.

## Twist orisinal & dimensi kemenangan

- **Twist orisinal (satu):** holiday-nya adalah warisan yang dibalik di
  hari yang sama — kau mewariskan mug favoritmu saat makan siang, lalu
  meminjamnya kembali untuk kopi dan berterima kasih atas kemurahan hati
  pemilik barunya. Yang dirayakan bukan mug-nya, tapi perubahan statusmu
  dari pemilik menjadi peminjam yang sopan.
- **Dimensi konkret mengalahkan kontrol: doable (kriteria 4) +
  konsekuensi orang nyata (R1)**, tanpa mengorbankan charm/originality.
  Kalau dimensi ini tidak ada, tidak submit — di sini ada dan terdokumentasi.
- **Panjang:** 135/140 karakter, kata yang earned (favorite = taruhan,
  at lunch = jangkar waktu, generosity = punchline), bukan filler.

Checklist pra-submit L5: panjang dalam budget ✓ (135) · L3 4/5 ✓ ·
R1: temanmu kehilangan mugnya ke peminjam abadi — kau — dalam satu kalimat
✓ · satu gambar: serah-terima mug saat makan siang lalu meminjamnya lagi ✓ ·
bukan daftar, tiap klausa beat baru ✓ · bukan meta ✓ · tidak ada kandidat
dibuang hanya karena familiar ✓ · pairwise dua arah konsisten ✓.

**Verdict: SHIP-CANDIDATE** (menang jelas lawan kontrol + pembanding
rank-1 sejenis; tanpa verdict Antigravity — 429, dicatat jujur).

## Verifikasi lokal

Dijalankan 2026-12-15 dengan Node 22 (`~/workspace/make-fun/tools/node22/bin/node`),
dua run ke dua output dir berbeda via `MAKEFUN_OUTPUT_DIR` di folder baru ini saja:

- Run 1: exit 0. Run 2: exit 0. `cmp` kedua `entry.txt`: **byte-identical**.
- Baris final: **135 karakter, 135 byte**, satu baris, tanpa trailing newline.
- sha256 `entry.txt`: `f708a4699ae5589c84fc36d06ee3bdad7bce8114be7d726c7955635f5d236320`.
- Gate 1–140 karakter terpenuhi (135); `main.ts` meng-assert gate yang sama
  sebelum menulis dan menghormati `MAKEFUN_OUTPUT_DIR` dengan fallback
  `/output`, tanpa pernah meng-`chmod` direktori output.
