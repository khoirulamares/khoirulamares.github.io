/* ==========================================================================
   SHOP.JS · fitur Digital Training MBV (pendaftaran individu)
   Katalog > Detail kelas > [Daftar Sekarang] > Mayar (isi data & bayar)
   > redirect ke sukses.html?kelas=<id> > gabung grup WhatsApp kelas
   Link Mayar & grup WhatsApp tiap kelas diatur di data.js (MAYAR_LINKS, WA_GROUPS).
   Butuh: site.js, data.js
   ========================================================================== */

const getCourse = (id) => COURSES.find((c) => c.id === id);
const upcoming = () => COURSES.filter((c) => new Date(c.startISO) > new Date()).sort((a, b) => new Date(a.startISO) - new Date(b.startISO));
const seatsLeft = (c) => Math.max(0, c.quota - c.seatsTaken);
const savePct = (c) => Math.round((1 - c.sale / c.price) * 100);
const num = (n) => Number(n).toLocaleString("id-ID");

/* ---------- Pendaftaran via Mayar ----------
   Jika link Mayar kelas belum diisi (MAYAR_LINKS di data.js), pendaftaran
   sementara dibantu admin MBV lewat WhatsApp. */
const regLink = (c) => c.mayarUrl || waLink(`Halo MBV, saya ingin mendaftar kelas Digital Training ${c.code}: ${c.title} (${c.dateLong}, ${c.timeLabel} WIB).`);
const regAttrs = (c) => (c.mayarUrl ? `href="${esc(c.mayarUrl)}" rel="noopener"` : `href="${regLink(c)}" target="_blank" rel="noopener"`);
/* Link grup WhatsApp kelas. Jika belum diisi (WA_GROUPS di data.js), arahkan ke admin. */
const groupLink = (c) => c.waGroup || waLink(`Halo MBV, saya sudah membayar kelas ${c.code}: ${c.title} melalui Mayar. Mohon kirimkan link grup WhatsApp kelas.`);

/* ---------- Komponen visual ---------- */
function thumbHTML(c, { top = true } = {}) {
  return `
  <div class="thumb" style="--t1:${c.category.t1};--t2:${c.category.t2}">
    <span class="glyph">${icon(c.glyph)}</span>
    ${top ? `<div class="tt"><span class="badge badge-dark">${icon("video")} Live Zoom</span>${c.badge ? `<span class="badge badge-orange">${esc(c.badge)}</span>` : ""}</div>
    <div class="code">${c.code} · ${c.days} SESI</div>` : ""}
  </div>`;
}

function ratingHTML(c) {
  if (!c.participants) return `<li>${icon("users")} ${c.interested} orang tertarik</li>`;
  return `<li>${icon("star")} ${String(c.rating).replace(".", ",")} · ${num(c.participants)} alumni</li>`;
}

function courseCard(c) {
  const left = seatsLeft(c);
  const pct = Math.round((c.seatsTaken / c.quota) * 100);
  return `
  <a class="course-card" href="kelas.html?id=${c.id}">
    ${thumbHTML(c)}
    <div class="body">
      <div class="cat">${esc(c.category.name)}</div>
      <h3>${esc(c.title)}</h3>
      <ul class="meta">
        <li>${icon("calendar")} ${c.dateShort}</li>
        <li>${icon("clock")} ${c.timeLabel} WIB</li>
        ${ratingHTML(c)}
      </ul>
    </div>
    <div class="foot">
      <div class="price"><s>${rupiah(c.price)}</s><b>${rupiah(c.sale)}</b></div>
      <div class="seats">${left <= 10 ? `<b style="color:var(--orange-600)">Sisa ${left} kursi</b>` : `${left} kursi tersedia`}<div class="bar"><i style="width:${pct}%"></i></div></div>
    </div>
  </a>`;
}

function stepperHTML(active) {
  const steps = ["Pilih kelas", "Isi data & bayar di Mayar", "Gabung grup kelas"];
  return steps.map((s, i) => {
    const n = i + 1; const cls = n < active ? "done" : n === active ? "now" : "";
    return `<li class="${cls}"><span class="n">${n < active ? icon("check") : n}</span>${s}</li>`;
  }).join("");
}

/* ---------- Kalender ---------- */
function gcalLink(c) {
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const details = `Digital Training MBV (${c.code}). ${c.dateLong}, ${c.timeLabel} WIB. Info: ${SITE.email}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.title)}&dates=${fmt(new Date(c.startISO))}/${fmt(new Date(c.endISO))}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(c.location)}`;
}
/* ==========================================================================
   BERANDA · kelas terdekat
   ========================================================================== */
function renderUpcoming() {
  $$("[data-upcoming]").forEach((el) => {
    el.innerHTML = upcoming().slice(0, Number(el.dataset.upcoming) || 3).map(courseCard).join("");
  });
}

/* ==========================================================================
   KATALOG · public-training.html
   ========================================================================== */
function pageCatalog() {
  const state = { cat: params.get("kategori") || "all", q: params.get("q") || "", sort: "date" };
  const list = upcoming();
  const search = $("#ptSearch");
  search.value = state.q;

  const counts = (id) => list.filter((c) => id === "all" || c.cat === id).length;
  $("#filters").innerHTML = [{ id: "all", name: "Semua Kelas", icon: "layers" }, ...CATEGORIES].map((c) =>
    `<button class="chip" data-cat="${c.id}">${icon(c.icon)} ${c.name} <span class="count">${counts(c.id)}</span></button>`).join("");

  function render() {
    const q = state.q.trim().toLowerCase();
    let rows = list.filter((c) => (state.cat === "all" || c.cat === state.cat) &&
      (!q || `${c.title} ${c.subtitle} ${c.category.name} ${c.code}`.toLowerCase().includes(q)));
    if (state.sort === "popular") rows.sort((a, b) => (b.participants + b.interested) - (a.participants + a.interested));
    if (state.sort === "price-asc") rows.sort((a, b) => a.sale - b.sale || a.price - b.price);
    $$("#filters .chip").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === state.cat));
    $("#resultCount").textContent = `${rows.length} kelas ditemukan`;
    $("#courseGrid").innerHTML = rows.length ? rows.map(courseCard).join("") : `
      <div class="empty" style="grid-column:1/-1">${icon("search")}<h4>Kelas tidak ditemukan</h4>
      <p class="muted">Coba kata kunci lain atau hubungi kami untuk jadwal kelas berikutnya.</p>
      <button class="btn btn-outline" id="resetFilter">Reset filter</button></div>`;
    const reset = $("#resetFilter");
    if (reset) reset.addEventListener("click", () => { state.cat = "all"; state.q = ""; search.value = ""; render(); });
    const u = new URL(location.href);
    u.searchParams.delete("kategori"); u.searchParams.delete("q");
    if (state.cat !== "all") u.searchParams.set("kategori", state.cat);
    if (state.q) u.searchParams.set("q", state.q);
    history.replaceState(null, "", u);
  }

  $("#filters").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { state.cat = b.dataset.cat; render(); } });
  $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  search.addEventListener("input", () => { state.q = search.value; render(); });
  $("#ptSearchForm").addEventListener("submit", (e) => { e.preventDefault(); $("#katalog").scrollIntoView(); });
  $$("[data-q]").forEach((b) => b.addEventListener("click", () => { search.value = state.q = b.dataset.q; render(); $("#katalog").scrollIntoView(); }));
  render();
}

/* ==========================================================================
   DETAIL KELAS · kelas.html?id=
   ========================================================================== */
function pageDetail() {
  const c = getCourse(params.get("id"));
  const root = $("#detail");
  if (!c) {
    root.innerHTML = `<section class="section"><div class="container container-narrow"><div class="empty">${icon("search")}<h3>Kelas tidak ditemukan</h3><p class="muted">Tautan kelas tidak valid atau kelas sudah berakhir.</p><a class="btn btn-blue" href="public-training.html">Lihat jadwal kelas</a></div></div></section>`;
    return;
  }
  const left = seatsLeft(c);
  const faqs = [...c.faq, ...COMMON_FAQ];
  const related = upcoming().filter((x) => x.id !== c.id).sort((a, b) => (b.cat === c.cat) - (a.cat === c.cat)).slice(0, 3);
  const avatarColor = { p: "var(--blue)", t: "#0f6b6b", o: "var(--orange)" };

  root.innerHTML = `
  <section class="detail-hero">
    <div class="container">
      <ol class="crumbs"><li><a href="index.html">Home</a></li><li>${icon("chevronRight")}</li><li><a href="public-training.html">Digital Training</a></li><li>${icon("chevronRight")}</li><li><a href="public-training.html?kategori=${c.cat}">${esc(c.category.name)}</a></li></ol>
      <div class="badges"><span class="badge badge-blue">${icon(c.category.icon)} ${esc(c.category.name)}</span><span class="badge badge-blue">${c.code} · ${esc(c.batch)}</span>${c.badge ? `<span class="badge badge-orange">${esc(c.badge)}</span>` : ""}</div>
      <h1>${esc(c.title)}</h1>
      <p class="lead">${esc(c.subtitle)}</p>
      <div class="facts">
        <span>${icon("calendar")} ${c.dateLong}</span>
        <span>${icon("clock")} ${c.timeLabel} WIB</span>
        <span>${icon("video")} ${c.location}</span>
        <span>${icon("layers")} ${esc(c.level)}</span>
        ${typeof MBV_LANG !== "undefined" && MBV_LANG === "en" ? `<span>${icon("globe")} Delivered in Bahasa Indonesia</span>` : ""}
        ${c.participants ? `<span>${icon("star")} ${String(c.rating).replace(".", ",")} (${num(c.reviews)} ulasan) · ${num(c.participants)} alumni</span>` : ""}
      </div>
    </div>
  </section>
  <nav class="detail-nav" aria-label="Bagian halaman"><div class="container">
    <a href="#ringkasan" class="is-active">Ringkasan</a><a href="#materi">Materi & Jadwal</a><a href="#fasilitas">Fasilitas</a>${c.testimonials.length ? `<a href="#testimoni">Testimoni</a>` : ""}<a href="#faq">FAQ</a>
  </div></nav>
  <div class="container detail-layout">
    <div>
      <section class="d-section" id="ringkasan">
        <h2>Yang akan Anda kuasai</h2>
        <div class="outcomes">${c.outcomes.map((o, i) => `<div class="outcome"><span class="n">${i + 1}</span><div><b>${esc(o.t)}</b><p>${esc(o.d)}</p></div></div>`).join("")}</div>
      </section>
      <section class="d-section" id="materi">
        <h2>Materi & jadwal</h2>
        <div class="agenda">${c.schedule.map((s, i) => `
          <div class="agenda-item">
            <div class="when"><small>${s.mm}</small><b>${s.dd}</b><small>${s.day.slice(0, 3)}</small></div>
            <div><h4>Sesi ${i + 1}: ${esc(s.t)}</h4><div class="t">${s.day}, ${c.timeLabel} WIB · Live Zoom</div>
            <ul class="dot-list small">${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          </div>`).join("")}</div>
      </section>
      <section class="d-section" id="fasilitas">
        <h2>Fasilitas peserta</h2>
        <div class="grid grid-2" style="gap:12px">${c.benefits.map(([ic, txt]) => `<div class="topic">${icon(ic)}<span>${txt}</span></div>`).join("")}</div>
        <h3 class="mt-32" style="font-size:1.125rem">Persiapan perangkat</h3>
        <ul class="check-list mt-16">${c.tools.map((t) => `<li>${icon("checkCircle")}<span>${esc(t)}</span></li>`).join("")}</ul>
        <h3 class="mt-32" style="font-size:1.125rem">Ketentuan kelas</h3>
        <ul class="dot-list small mt-16">${COMMON_NOTES.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      </section>
      ${c.testimonials.length ? `
      <section class="d-section" id="testimoni">
        <h2>Kata alumni</h2>
        <div class="grid" style="gap:14px">${c.testimonials.map((t) => `
          <figure class="testi" style="margin:0;padding:24px">
            <blockquote style="margin-bottom:16px">“${esc(t.q)}”</blockquote>
            <figcaption class="who"><span class="avatar" style="background:${avatarColor[t.c] || "var(--blue)"};color:#fff">${esc(t.i)}</span><span><b>${esc(t.n)}</b><small>${esc(t.r)}</small></span></figcaption>
          </figure>`).join("")}</div>
      </section>` : ""}
      <section class="d-section" id="faq">
        <h2>Pertanyaan umum</h2>
        <div class="accordion" data-single>${faqs.map((f, i) => `
          <div class="acc-item ${i === 0 ? "is-open" : ""}"><button class="acc-q" aria-expanded="${i === 0}">${esc(f.q)}<span class="pm">${icon("plus")}</span></button>
          <div class="acc-a"><div><div class="inner">${esc(f.a)}</div></div></div></div>`).join("")}</div>
      </section>
    </div>
    <aside class="detail-aside">
      <div class="buy-card">
        ${thumbHTML(c, { top: false })}
        <div class="bc-body">
          <div class="price-big"><s>${rupiah(c.price)}</s><b>${rupiah(c.sale)}</b></div>
          <span class="badge badge-green save">Hemat ${savePct(c)}% · harga per peserta</span>
          <div class="xs muted mt-16">Kelas dimulai dalam</div>
          <div class="countdown" id="cd"></div>
          <ul class="bc-list">
            <li>${icon("calendar")}<span>${c.dateLong}<br><span class="muted">${c.durationLabel}</span></span></li>
            <li>${icon("video")}<span>${c.location}</span></li>
            <li>${icon("users")}<span>${left <= 10 ? `<b style="color:var(--orange-600)">Sisa ${left} kursi</b>` : `${left} dari ${c.quota} kursi tersedia`}</span></li>
            <li>${icon("award")}<span>E-Certificate</span></li>
          </ul>
          <a class="btn btn-primary btn-lg btn-block" ${regAttrs(c)}>Daftar Sekarang ${icon("arrowRight")}</a>
          <p class="pay-note">${icon("lock")} ${c.mayarUrl ? "Pembayaran aman via Mayar: QRIS, Virtual Account, dan e-wallet" : "Pendaftaran dibantu admin MBV via WhatsApp"}</p>
        </div>
        <div class="bc-foot">
          <b>Cara daftar</b>
          <ol class="reg-steps">${(c.mayarUrl
            ? ["Klik <b>Daftar Sekarang</b>", "Isi data diri dan bayar di halaman Mayar", "Gabung grup WhatsApp kelas lewat halaman konfirmasi MBV atau email dari Mayar"]
            : ["Klik <b>Daftar Sekarang</b>", "Admin MBV mengirimkan link pembayaran", "Setelah bayar, gabung grup WhatsApp kelas"]).map((x) => `<li>${x}</li>`).join("")}</ol>
        </div>
      </div>
    </aside>
  </div>
  <section class="section bg-soft">
    <div class="container">
      <div class="section-head-row"><div class="section-head"><span class="eyebrow">Kelas Lainnya</span><h2 class="mb-0">Mungkin Anda juga tertarik</h2></div><a class="link-arrow" href="public-training.html">Lihat semua kelas ${icon("arrowRight")}</a></div>
      <div class="course-grid">${related.map(courseCard).join("")}</div>
    </div>
  </section>
  <div class="mobile-buy"><div class="price"><s>${rupiah(c.price)}</s><b>${rupiah(c.sale)}</b></div><a class="btn btn-primary" ${regAttrs(c)}>Daftar Sekarang</a></div>`;
  document.body.classList.add("has-mobile-buy");
  document.body.style.paddingBottom = "76px";

  const cd = $("#cd");
  const tick = () => {
    const ms = new Date(c.startISO) - Date.now();
    if (ms <= 0) { cd.innerHTML = `<div><b>Sedang</b><small>berlangsung</small></div>`; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cd.innerHTML = [[d, "hari"], [h, "jam"], [m, "menit"]].map(([v, l]) => `<div><b>${String(v).padStart(2, "0")}</b><small>${l}</small></div>`).join("");
  };
  tick(); setInterval(tick, 30000);

  const links = $$(".detail-nav a");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-30% 0px -60% 0px" });
  $$(".d-section").forEach((s) => io.observe(s));
}

/* ==========================================================================
   SUKSES · sukses.html?kelas=<id>
   Dipakai sebagai redirect URL produk Mayar setelah pembayaran berhasil.
   ========================================================================== */
function pageSuccess() {
  const c = getCourse(params.get("kelas"));
  const root = $("#success");
  $("#stepper").innerHTML = stepperHTML(3);
  if (!c) {
    root.innerHTML = `
    <div class="success-hero">
      <div class="success-icon">${icon("check")}</div>
      <h1 style="font-size:clamp(1.75rem,1.3rem + 1.6vw,2.375rem)">Terima kasih, pembayaran Anda sudah diterima</h1>
      <p class="lead muted">Bukti pembayaran dikirim oleh Mayar ke email Anda. Untuk mendapatkan link grup WhatsApp kelas, buka halaman Bantuan Pendaftaran atau hubungi tim MBV.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="bantuan-pendaftaran.html">${icon("info")} Bantuan Pendaftaran</a><a class="btn btn-outline" href="public-training.html">Lihat kelas lain</a></div>
    </div>`;
    return;
  }
  root.innerHTML = `
  <div class="success-hero">
    <div class="success-icon">${icon("check")}</div>
    <h1 style="font-size:clamp(1.75rem,1.3rem + 1.6vw,2.375rem)">Pembayaran berhasil, selamat bergabung!</h1>
    <p class="lead muted">Terima kasih telah mendaftar kelas <b class="strong">${esc(c.title)}</b>. Bukti pembayaran dan link grup WhatsApp kelas juga dikirim oleh Mayar ke email Anda.</p>
  </div>
  <div class="pay-layout">
    <div>
      <div class="co-card wa-cta">
        <span class="wa-ic">${icon("whatsapp")}</span>
        <div>
          <h2>Langkah berikutnya: gabung grup WhatsApp kelas</h2>
          <p>Link Zoom, materi, rekaman, dan pengumuman kelas dibagikan di grup ini. Gabung sekarang agar tidak ketinggalan informasi.</p>
          <div class="btn-row mt-16">
            <a class="btn btn-primary" href="${groupLink(c)}" target="_blank" rel="noopener">${icon("whatsapp")} Gabung grup WhatsApp</a>
            <a class="btn btn-outline" href="${gcalLink(c)}" target="_blank" rel="noopener">${icon("calendar")} Tambah ke Kalender</a>
          </div>
        </div>
      </div>
      <div class="co-card">
        <h2 style="font-size:1.25rem;margin-bottom:24px">Persiapan sebelum kelas</h2>
        <ol class="next-steps">
          <li><b>Simpan email dari Mayar</b><p>Email tersebut berisi bukti pembayaran dan link grup WhatsApp kelas. Simpan untuk membuka link grup kembali bila diperlukan.</p></li>
          <li><b>Siapkan perangkat</b><p>${esc(c.tools.join(", "))}.</p></li>
          <li><b>Ikuti live class</b><p>${esc(COMMON_NOTES[1])}</p></li>
          <li><b>Terima E-Certificate</b><p>${esc(COMMON_NOTES[2])}</p></li>
        </ol>
      </div>
    </div>
    <aside>
      <div class="co-card">
        <div class="sum-class">${thumbHTML(c, { top: false })}
          <div><span class="badge badge-green">Terdaftar</span><h3>${esc(c.title)}</h3><div class="xs">${c.code} · ${esc(c.batch)}</div></div></div>
        <div class="kv mt-16">
          <div><span>Jadwal</span><b>${c.dateLong}</b></div>
          <div><span>Waktu</span><b>${c.timeLabel} WIB</b></div>
          <div><span>Jumlah sesi</span><b>${c.days} sesi</b></div>
          <div><span>Lokasi</span><b>${c.location}</b></div>
        </div>
      </div>
      <div class="co-card">
        <h3 style="font-size:1.0625rem">Butuh bantuan?</h3>
        <p class="small muted">Jika link grup tidak bisa dibuka atau email dari Mayar belum masuk, hubungi tim MBV.</p>
        <a class="btn btn-outline btn-block" href="${waLink(`Halo MBV, saya sudah membayar kelas ${c.code}: ${c.title} melalui Mayar dan butuh bantuan.`)}" target="_blank" rel="noopener">${icon("whatsapp")} Hubungi tim MBV</a>
      </div>
    </aside>
  </div>`;
}

/* ==========================================================================
   BANTUAN PENDAFTARAN · bantuan-pendaftaran.html?kelas=<id>
   Peserta yang sudah bayar tapi belum masuk grup: kirim data ke admin via WhatsApp.
   ========================================================================== */
function pageHelp() {
  const form = $("#helpForm");
  const sel = $("#hpClass"), nm = $("#hpName"), em = $("#hpEmail");
  const list = [...COURSES].sort((a, b) => new Date(a.startISO) - new Date(b.startISO));
  sel.innerHTML = `<option value="">Pilih kelas yang sudah Anda bayar</option>` +
    list.map((c) => `<option value="${c.id}">${c.code} · ${esc(c.title)} (${c.dateShort})</option>`).join("");
  if (getCourse(params.get("kelas"))) sel.value = params.get("kelas");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const c = getCourse(sel.value);
    const okC = !!c, okN = nm.value.trim().length >= 2, okE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
    sel.closest(".field").classList.toggle("has-error", !okC);
    nm.closest(".field").classList.toggle("has-error", !okN);
    em.closest(".field").classList.toggle("has-error", !okE);
    if (!okC || !okN || !okE) return;
    const msg = `Halo MBV, saya sudah membayar kelas Digital Training melalui Mayar, tetapi belum masuk grup WhatsApp kelas.\n\nKelas: ${c.code}, ${c.title} (${c.dateShort})\nNama: ${nm.value.trim()}\nEmail pendaftaran: ${em.value.trim()}\n\nMohon dibantu link grupnya. Terima kasih.`;
    window.open(waLink(msg), "_blank", "noopener");
  });
}

/* ---------- Router ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.shop;
  renderUpcoming();
  if (page === "catalog") pageCatalog();
  if (page === "detail") pageDetail();
  if (page === "success") pageSuccess();
  if (page === "help") pageHelp();
  initAccordions();
  initImgFallback();
});
