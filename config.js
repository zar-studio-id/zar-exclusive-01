/**
 * ZAR STUDIO — PAKET EXCLUSIVE (FLAGSHIP)
 * TEMA EXC-01: IMPERIAL PALACE CONSERVATORY
 * REPO: zar-exclusive-exc-01
 * ---------------------------------------------------
 * Cukup edit file ini untuk setiap pesanan baru.
 */
window.EXCLUSIVE_CONFIG = {
  brand: {
    name: "ZAR STUDIO",
    tier: "Paket Exclusive • EXC-01",
    instagram: "https://instagram.com/zar.studio.id",
    instagramHandle: "@zar.studio.id",
    whatsapp: "https://wa.me/6285709141350",
    email: "zakialfaridho7@gmail.com"
  },

  // MODE DEMO: true = ucapan hanya simulasi lokal di browser (tidak kirim ke SheetDB)
  // Ubah ke false saat membuat undangan asli untuk klien agar RSVP berjalan real-time
  demoMode: true,

  couple: {
    monogram: "A&C",
    shortTitle: "Ardian & Clara",
    dateDisplay: "18 . 07 . 2027",
    targetDateISO: "2027-07-18T09:00:00+07:00",
    coverPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    // 2 foto bergantian di dalam bingkai frame-ornate pada halaman sampul (cover)
    coverPhotos: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80"
    ],
    saveDatePhoto: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    closingPhoto: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=800&q=80",
    bride: {
      nick: "Clara",
      fullName: "Clara Aurelia Hartono",
      childOrder: "Putri Pertama dari Bapak Wijaya Hartono & Ibu Melissa",
      instagram: "@claraaurelia",
      photo: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=700&q=80"
    },
    groom: {
      nick: "Ardian",
      fullName: "Ardian Mahendra Kusuma",
      childOrder: "Putra Kedua dari Bapak Hendra Kusuma & Ibu Ratna",
      instagram: "@ardianmahendra",
      photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80"
    }
  },

  quote: {
    text: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    source: "QS. Ar-Rum (30) : 21"
  },

  audioUrl: "assets/music.mp3",

  // 6 ASET ILUSTRASI 2.5D (+ 3 LAYER EFEK CSS/SVG = TOTAL 9 LAYER ANIMASI)
  // bg.webp opaque; trees, mid, hanging, fg-left, fg-right berlatar transparan (PNG -> WebP)
  layers: {
    background: "assets/bg.webp",
    trees: "assets/trees.webp",
    midground: "assets/mid.webp",
    hanging: "assets/hanging.webp",
    fgLeft: "assets/fg-left.webp",
    fgRight: "assets/fg-right.webp",
    frameOrnate: "assets/frame-ornate.webp",
    seamGarland: "assets/seam-garland.webp",
    frameOval: "assets/frame-oval.webp",
    heroArch: "assets/hero-arch.webp",
    dove: "assets/dove.webp",
    butterfly: "assets/butterfly.webp"
  },

  events: [
    {
      title: "Akad Nikah",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "08:30 WIB - Selesai",
      venue: "The Grand Glasshouse Pavilion",
      address: "Jl. Senopati Raya No. 88, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Jakarta+Selatan"
    },
    {
      title: "Resepsi",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "11:30 WIB - 14:30 WIB",
      venue: "Imperial Conservatory Ballroom",
      address: "Jl. Senopati Raya No. 88, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Jakarta+Selatan"
    }
  ],

  // LIVE STREAMING PERMANEN (FITUR WAJIB PAKET EXCLUSIVE)
  liveStream: {
    date: "Minggu, 18 Juli 2027",
    time: "09:00 WIB - Selesai",
    platform: "YouTube Live & Instagram Live",
    platformLabel: "Tonton Live Streaming",
    url: "https://instagram.com/zar.studio.id"
  },

  loveStory: [
    { year: "2020", stage: "Pertemuan Pertama", text: "Di sebuah pameran arsitektur dan botani, obrolan tentang kaca rumah klasik mempertemukan kami untuk pertama kalinya." },
    { year: "2022", stage: "Menjalin Kisah", text: "Melewati berbagai kota dan musim, kami menemukan ketenangan dan tujuan yang sama dalam setiap langkah." },
    { year: "2026", stage: "Lamaran", text: "Di bawah hangatnya restu kedua keluarga besar, cincin disematkan sebagai janji menuju ikatan suci." },
    { year: "2027", stage: "Hari Pernikahan", text: "Atas izin Allah SWT, kami memulai lembaran baru bersama dalam keluarga yang sakinah, mawaddah, warahmah." }
  ],

  // 10 FOTO GALERI UTAMA (2 HIGHLIGHT LEBAR)
  gallery: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80", frame: "dome", caption: "Galeri I — The Vow" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Galeri II — Golden Light" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80", frame: "oval", caption: "Galeri III — Serenity" },
    { src: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Galeri IV — Forever" },
    { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80", frame: "dome wide", caption: "Galeri V — The Conservatory" },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Galeri VI — The Groom" },
    { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=700&q=80", frame: "oval", caption: "Galeri VII — The Bride" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Galeri VIII — Promises" },
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=700&q=80", frame: "dome", caption: "Galeri IX — Pure Grace" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80", frame: "rect wide", caption: "Galeri X — Together Always" }
  ],

  // 10 FOTO ALBUM KENANGAN (TOTAL 20 FOTO)
  album: [
    { src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=650&q=80", caption: "Album 01" },
    { src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=650&q=80", caption: "Album 02" },
    { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=650&q=80", caption: "Album 03" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=650&q=80", caption: "Album 04" },
    { src: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=650&q=80", caption: "Album 05" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=650&q=80", caption: "Album 06" },
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=650&q=80", caption: "Album 07" },
    { src: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=650&q=80", caption: "Album 08" },
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=650&q=80", caption: "Album 09" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=650&q=80", caption: "Album 10" }
  ],

  gifts: [
    { bank: "BCA", accountNumber: "1234567890", accountName: "Ardian Mahendra Kusuma" },
    { bank: "Mandiri", accountNumber: "1140012345678", accountName: "Clara Aurelia Hartono" }
  ],

  shippingGift: {
    recipient: "Ardian Mahendra Kusuma",
    phone: "085709141350",
    address: "Jl. Senopati Raya No. 88, Jakarta Selatan (Contoh Alamat Klien)"
  },

  rsvpEndpoint: "https://sheetdb.io/api/v1/7t3g53jyyqrte",

  initialWishes: [
    {
      name: "ZAR STUDIO",
      attendance: "Hadir",
      message: "Selamat menempuh hidup baru Ardian & Clara. Semoga cinta dan keberkahan senantiasa menyertai langkah kalian!",
      time: "Baru saja"
    }
  ]
};