(() => {
  const cfg = window.EXCLUSIVE_CONFIG;
  if (!cfg) return;
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function copyText(val, label) {
    navigator.clipboard?.writeText(val).then(
      () => showToast(`${label} disalin`),
      () => showToast(val)
    );
  }

  const toParam = new URLSearchParams(window.location.search).get("to");
  $("guestName").textContent = toParam || "Nama Tamu";

  document.title = `${cfg.couple.shortTitle} — ${cfg.brand.tier} | ${cfg.brand.name}`;
  $("coverMonogram").textContent = cfg.couple.monogram;
  $("heroMonogram").textContent = cfg.couple.monogram;
  $("coverTitle").textContent = cfg.couple.shortTitle;
  $("heroNames").textContent = cfg.couple.shortTitle;
  $("closingTitle").textContent = cfg.couple.shortTitle;
  $("heroDate").textContent = cfg.couple.dateDisplay;

  // 2 foto bergantian otomatis di dalam bingkai frame-ornate sampul
  const coverPhotos = Array.isArray(cfg.couple.coverPhotos) && cfg.couple.coverPhotos.length >= 2
    ? cfg.couple.coverPhotos
    : [cfg.couple.coverPhoto, cfg.couple.saveDatePhoto || cfg.couple.coverPhoto].filter(Boolean);
  const cSlideA = $("coverSlideA");
  const cSlideB = $("coverSlideB");
  if (cSlideA && cSlideB && coverPhotos.length) {
    let cIdx = 0;
    let cShowA = true;
    cSlideA.src = coverPhotos[0];
    cSlideA.classList.add("active");
    if (coverPhotos.length > 1) {
      cSlideB.src = coverPhotos[1];
      setInterval(() => {
        if ($("cover").classList.contains("opened")) return;
        cIdx = (cIdx + 1) % coverPhotos.length;
        const incoming = cShowA ? cSlideB : cSlideA;
        const outgoing = cShowA ? cSlideA : cSlideB;
        incoming.src = coverPhotos[cIdx];
        incoming.classList.add("active");
        outgoing.classList.remove("active");
        cShowA = !cShowA;
      }, 3800);
    }
  }
  $("closingPhoto").src = cfg.couple.closingPhoto;
  $("saveDateSection").style.backgroundImage = `url('${cfg.couple.saveDatePhoto}')`;

  $("quoteText").textContent = cfg.quote.text;
  $("quoteSource").textContent = cfg.quote.source;

  $("bridePhoto").src = cfg.couple.bride.photo;
  $("brideNick").textContent = cfg.couple.bride.nick;
  $("brideName").textContent = cfg.couple.bride.fullName;
  $("brideParent").textContent = cfg.couple.bride.childOrder;
  $("brideIg").textContent = cfg.couple.bride.instagram;

  $("groomPhoto").src = cfg.couple.groom.photo;
  $("groomNick").textContent = cfg.couple.groom.nick;
  $("groomName").textContent = cfg.couple.groom.fullName;
  $("groomParent").textContent = cfg.couple.groom.childOrder;
  $("groomIg").textContent = cfg.couple.groom.instagram;

  // Terapkan 6 aset layer 2.5D di Opening Hero
  const L = cfg.layers || {};
  if (L.background) $("bgLayer").style.backgroundImage = `url('${L.background}')`;
  if (L.trees) $("treesLayer").style.backgroundImage = `url('${L.trees}')`;
  if (L.midground) $("midLayer").style.backgroundImage = `url('${L.midground}')`;
  if (L.hanging) $("hangingLayer").style.backgroundImage = `url('${L.hanging}')`;
  if (L.fgLeft) $("fgLeftLayer").style.backgroundImage = `url('${L.fgLeft}')`;
  if (L.fgRight) $("fgRightLayer").style.backgroundImage = `url('${L.fgRight}')`;
  if (L.heroArch && $("heroArchImg")) $("heroArchImg").src = L.heroArch;
  // Preload aset animasi hero agar langsung mulus tanpa jeda saat gerbang dibuka
  [L.heroArch, L.dove, L.butterfly].filter(Boolean).forEach((u) => { const im = new Image(); im.src = u; });

  // Recycle layer animasi & bingkai ukir ke semua halaman (termasuk kartu dinamis)
  function applyLayers() {
    document.querySelectorAll("[data-layer]").forEach((el) => {
      const url = L[el.dataset.layer];
      if (url) el.style.backgroundImage = `url('${url}')`;
    });
  }
  applyLayers();

  // Branding
  $("brandHome").textContent = cfg.brand.name;
  $("brandHome").href = cfg.brand.instagram;
  $("brandIg").textContent = cfg.brand.instagramHandle;
  $("brandIg").href = cfg.brand.instagram;
  $("brandWa").href = cfg.brand.whatsapp;

  // Acara
  $("eventsStack").innerHTML = cfg.events
    .map(
      (ev, i) => `
      <div class="ev-card cons-frame border-anim anim reveal-arch" style="transition-delay:${i * 120}ms">
        <span class="ornate-overlay" data-layer="frameOrnate" aria-hidden="true"></span>
        <span class="border-shimmer" aria-hidden="true"></span>
        <h3>${ev.title}</h3>
        <p class="ev-day">${ev.day}</p>
        <p class="ev-num">${ev.dateNum}</p>
        <p class="ev-my">${ev.monthYear}</p>
        <p class="ev-time">${ev.time}</p>
        <p class="ev-venue"><strong>${ev.venue}</strong></p>
        <p class="ev-addr">${ev.address}</p>
        <a class="btn-main btn-shimmer" href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
      </div>`
    )
    .join("");

  applyLayers();

  // Live Streaming Permanen
  if (cfg.liveStream) {
    $("lsDate").textContent = cfg.liveStream.date;
    $("lsTime").textContent = cfg.liveStream.time;
    $("lsPlat").textContent = cfg.liveStream.platform;
    $("lsBtn").textContent = cfg.liveStream.platformLabel;
    $("lsBtn").href = cfg.liveStream.url;
  }

  // Love Story (4 tahap)
  $("storyWrap").innerHTML = cfg.loveStory
    .map(
      (s, i) => `
      <div class="s-item cons-mini-anim anim ${i % 2 === 0 ? "reveal-right" : "reveal-rise"}" style="transition-delay:${i * 90}ms">
        <span>${s.year}</span>
        <h4>${s.stage}</h4>
        <p>${s.text}</p>
      </div>`
    )
    .join("");

  // Galeri 10 Foto Utama + Album 10 Foto (Total 20 Foto) -> Lightbox
  $("galleryGrid").innerHTML = cfg.gallery
    .map(
      (g, idx) => `
      <div class="g-frame cons-photo-anim ${g.frame || "rect"} anim ${idx % 2 === 0 ? "reveal-left" : "reveal-right"}" data-group="gallery" data-idx="${idx}" style="transition-delay:${(idx % 2) * 80}ms">
        <img src="${g.src}" alt="${g.caption || `Galeri ${idx + 1}`}" loading="lazy" />
      </div>`
    )
    .join("");

  const lb = $("lb");
  function openLB(idx) {
    const item = cfg.gallery[Number(idx)];
    if (!item) return;
    $("lbImg").src = item.src;
    $("lbCap").textContent = item.caption || "";
    lb.classList.add("open");
  }
  $("galleryGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".g-frame");
    if (card) openLB(card.dataset.idx);
  });
  $("lbX").addEventListener("click", () => lb.classList.remove("open"));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

  // Sampul Photo Album Koleksi (auto berganti foto) + Lightbox blur kiri/kanan
  const albumList = Array.isArray(cfg.album) ? cfg.album : [];
  if (albumList.length) {
    $("albumCoverCount").textContent = `${albumList.length} FOTO`;
    const imgA = $("albumCoverImgA");
    const imgB = $("albumCoverImgB");
    let coverIdx = 0;
    let showA = true;
    imgA.src = albumList[0].src;
    imgA.classList.add("active");

    setInterval(() => {
      if (!$("gallerySection").classList.contains("is-visible")) return;
      coverIdx = (coverIdx + 1) % albumList.length;
      const incoming = showA ? imgB : imgA;
      const outgoing = showA ? imgA : imgB;
      incoming.src = albumList[coverIdx].src;
      incoming.classList.add("active");
      outgoing.classList.remove("active");
      showA = !showA;
    }, 3200);

    const albumLb = $("albumLb");
    let albIdx = 0;
    function showAlbumPhoto(i) {
      albIdx = (i + albumList.length) % albumList.length;
      const item = albumList[albIdx];
      $("albImg").src = item.src;
      $("albCap").textContent = item.caption || `Album ${albIdx + 1}`;
      $("albCounter").textContent = `${albIdx + 1} / ${albumList.length}`;
    }
    function openAlbum() {
      showAlbumPhoto(coverIdx);
      albumLb.classList.add("open");
      albumLb.setAttribute("aria-hidden", "false");
    }
    function closeAlbum() {
      albumLb.classList.remove("open");
      albumLb.setAttribute("aria-hidden", "true");
    }

    $("albumCoverBtn").addEventListener("click", openAlbum);
    $("albumCoverBtn").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAlbum(); }
    });
    $("albClose").addEventListener("click", closeAlbum);
    $("albPrev").addEventListener("click", (e) => { e.stopPropagation(); showAlbumPhoto(albIdx - 1); });
    $("albNext").addEventListener("click", (e) => { e.stopPropagation(); showAlbumPhoto(albIdx + 1); });
    albumLb.addEventListener("click", (e) => { if (e.target === albumLb) closeAlbum(); });

    // Dukungan geser layar (swipe) kiri/kanan di HP
    let touchStartX = 0;
    albumLb.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    albumLb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) showAlbumPhoto(albIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  // Wedding Gift
  $("giftList").innerHTML = cfg.gifts
    .map(
      (g) => `
      <div class="gift-card cons-mini-anim">
        <div class="gc-top">
          <strong>${g.bank}</strong>
          <button class="copy-btn" type="button" data-copy="${g.accountNumber}" data-label="${g.bank}">Copy</button>
        </div>
        <div style="font-size:15px;font-weight:700;letter-spacing:0.06em;">${g.accountNumber}</div>
        <div style="font-size:12px;color:#5c6d65;">a.n. ${g.accountName}</div>
      </div>`
    )
    .join("");

  $("shipCard").innerHTML = `
    <div class="gc-top">
      <strong>Kirim Hadiah</strong>
      <button class="copy-btn" type="button" data-copy="${cfg.shippingGift.address}" data-label="Alamat">Copy</button>
    </div>
    <div style="font-size:12.5px;"><strong>${cfg.shippingGift.recipient}</strong> (${cfg.shippingGift.phone})</div>
    <div style="font-size:12px;color:#5c6d65;margin-top:4px;">${cfg.shippingGift.address}</div>
  `;

  $("giftBtn").addEventListener("click", () => $("giftDrawer").classList.toggle("open"));
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".copy-btn");
    if (b) copyText(b.dataset.copy, b.dataset.label);
  });

  $("heroSaveBtn").addEventListener("click", () => $("saveDateSection").scrollIntoView({ behavior: "smooth" }));

  // Menu Navigasi Halaman
  const bottomNav = $("bottomNav");
  const menuBtn = $("menuBtn");
  const navOverlay = $("navOverlay");
  menuBtn.addEventListener("click", () => navOverlay.classList.add("open"));
  $("navClose").addEventListener("click", () => navOverlay.classList.remove("open"));
  navOverlay.addEventListener("click", (e) => { if (e.target === navOverlay) navOverlay.classList.remove("open"); });
  $("navGrid").addEventListener("click", (e) => {
    if (e.target.closest("a")) navOverlay.classList.remove("open");
  });

  // Audio & Opening Trigger
  const audio = $("bgAudio");
  const musicBtn = $("musicBtn");
  if (cfg.audioUrl) audio.src = cfg.audioUrl;
  let playing = false;

  function playMusic() {
    if (!cfg.audioUrl) return;
    audio.play().then(() => {
      playing = true;
      musicBtn.classList.add("playing");
      musicBtn.textContent = "♪";
    }).catch(() => {});
  }

  musicBtn.addEventListener("click", () => {
    if (!cfg.audioUrl) return;
    if (playing) {
      audio.pause();
      playing = false;
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "✕";
    } else {
      playMusic();
    }
  });

  $("openBtn").addEventListener("click", () => {
    $("cover").classList.add("opened");
    document.body.classList.remove("locked");
    // Double rAF memastikan animasi ular hero-arch & objek 3D mulai mulus di Chrome Android
    requestAnimationFrame(() => requestAnimationFrame(() => $("heroStage").classList.add("play")));
    musicBtn.classList.add("visible");
    if (bottomNav) bottomNav.classList.add("visible");
    window.scrollTo({ top: 0, behavior: "instant" });
    playMusic();
  });

  // Parallax Scroll ringan (cache depth & tinggi layar supaya 0 layout thrashing di HP)
  const heroWraps = Array.from(document.querySelectorAll("#heroStage .parallax-wrap")).map((el) => ({
    el,
    d: parseFloat(el.dataset.depth || "0.2")
  }));
  let heroH = window.innerHeight;
  window.addEventListener("resize", () => { heroH = window.innerHeight; }, { passive: true });
  let tick = false;
  let lastY = -1;
  window.addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y !== lastY && y <= heroH * 1.1) {
        lastY = y;
        for (let i = 0; i < heroWraps.length; i++) {
          const item = heroWraps[i];
          item.el.style.transform = `translate3d(0, ${(y * item.d).toFixed(1)}px, 0)`;
        }
      }
      tick = false;
    });
  }, { passive: true });


  // Sorot tab aktif otomatis di navigasi bawah panjang
  const bnLinks = Array.from(document.querySelectorAll(".bottom-nav .bn-item[data-sec]"));
  if (bnLinks.length) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.id;
            bnLinks.forEach((a) => a.classList.toggle("active", a.dataset.sec === id));
          }
        });
      },
      { threshold: 0.25 }
    );
    bnLinks.forEach((a) => {
      const target = document.getElementById(a.dataset.sec);
      if (target) navIO.observe(target);
    });
  }

  // Strict Offscreen Animation Pause (60fps Android)
  const bandIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.target.classList.toggle("is-visible", en.isIntersecting)),
    { threshold: 0.01, rootMargin: "0px" }
  );
  document.querySelectorAll(".band").forEach((b) => bandIO.observe(b));

  const heroIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.target.classList.toggle("offscreen", !en.isIntersecting)),
    { threshold: 0.01 }
  );
  heroIO.observe($("heroStage"));

  // Scroll Reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  document.querySelectorAll(".anim").forEach((el) => io.observe(el));

  // Countdown
  const targetMs = new Date(cfg.couple.targetDateISO).getTime();
  function cdTick() {
    const diff = Math.max(0, targetMs - Date.now());
    $("cdD").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("cdH").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("cdM").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("cdS").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  cdTick();
  setInterval(cdTick, 1000);

  // RSVP & Ucapan (demoMode: true = lokal, false = SheetDB real-time)
  const STORE = "zar_exclusive_exc01_wishes_v2";
  const isDemo = Boolean(cfg.demoMode);
  let wishes = [];
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "null");
    wishes = Array.isArray(s) && s.length ? s : [...cfg.initialWishes];
  } catch {
    wishes = [...cfg.initialWishes];
  }

  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderWishes() {
    $("cHadir").textContent = wishes.filter((w) => w.attendance === "Hadir").length;
    $("cTidak").textContent = wishes.filter((w) => w.attendance === "Tidak Hadir").length;
    $("wList").innerHTML = wishes
      .map(
        (w) => `
        <div class="w-item">
          <div class="w-top"><strong>${esc(w.name)}</strong><span class="w-badge">${esc(w.attendance)}</span></div>
          <p>${esc(w.message)}</p>
          <small>${esc(w.time || "Baru saja")}</small>
        </div>`
      )
      .join("");
  }
  renderWishes();

  if (!isDemo && cfg.rsvpEndpoint) {
    fetch(cfg.rsvpEndpoint)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          wishes = [...data].reverse().map((row) => ({
            name: row.Nama || row.name || "Tamu",
            attendance: row.Kehadiran || row.attendance || "Hadir",
            message: row.Ucapan || row.message || "",
            time: row.Timestamp || row.time || "Baru saja"
          })).filter((w) => w.message);
          if (wishes.length) renderWishes();
        }
      })
      .catch(() => {});
  }

  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entry = {
      name: $("rName").value.trim(),
      message: $("rMsg").value.trim(),
      attendance: $("rAtt").value,
      time: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    };
    if (!entry.name || !entry.message) return;

    wishes.unshift(entry);
    try { localStorage.setItem(STORE, JSON.stringify(wishes)); } catch {}
    renderWishes();
    e.target.reset();
    showToast(isDemo ? "Ucapan tersimpan (mode demo)" : "Ucapan terkirim");

    if (!isDemo && cfg.rsvpEndpoint) {
      try {
        await fetch(cfg.rsvpEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            data: [{ Timestamp: entry.time, Nama: entry.name, Kehadiran: entry.attendance, Ucapan: entry.message }]
          })
        });
      } catch {}
    }
  });
})();