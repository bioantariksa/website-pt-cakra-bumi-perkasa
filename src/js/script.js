/* ==========================================================================
   PT Cakra Bumi Perkasa — Interaksi Halaman (Tailwind CSS)
   ========================================================================== */

const PRODUK = [
  {
    nama: "Excavator Komatsu PC200-8",
    kategori: "alat-berat",
    label: "Alat Berat",
    spec: "Kapasitas 0,8 m³ · Berat 20 Ton",
    harga: 2800000,
    populer: 95,
    img: "./src/img/excavator-komatsu-pc200.jpg"
  },
  {
    nama: "Mini Excavator 5 Ton",
    kategori: "alat-berat",
    label: "Alat Berat",
    spec: "Kapasitas 0,2 m³ · Berat 5 Ton",
    harga: 1450000,
    populer: 88,
    img: "./src/img/mini-excavator-5ton.jpg"
  },
  {
    nama: "Vibro Roller Sakai 10 Ton",
    kategori: "pemadatan",
    label: "Pemadatan",
    spec: "Lebar Drum 2,1 m · Berat 10 Ton",
    harga: 1950000,
    populer: 80,
    img: "./src/img/vibro-roller-sakai-10ton.jpg"
  },
  {
    nama: "Concrete Mixer & Towel Set",
    kategori: "konstruksi",
    label: "Alat Konstruksi",
    spec: "Kapasitas 350 L · Diesel",
    harga: 450000,
    populer: 70,
    img: "./src/img/concrete-mixer-350l.jpg"
  },
  {
    nama: "Mobile Crane 25 Ton",
    kategori: "angkat",
    label: "Angkat &amp; Mobilisasi",
    spec: "Boom 33 m · Kapasitas 25 Ton",
    harga: 4200000,
    populer: 75,
    img: "./src/img/mobile-crane-25ton.jpg"
  },
  {
    nama: "Genset Silent 100 kVA",
    kategori: "support",
    label: "Support &amp; Genset",
    spec: "Silent Type · Daya 100 kVA",
    harga: 1250000,
    populer: 68,
    img: "./src/img/genset-silent-100kva.jpg"
  }
];

const WA_NUMBER = "6287814110611";

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

/* ---------- Render katalog ---------- */
const grid = document.getElementById("catalogGrid");
let filterAktif = "semua";
let urutAktif = "populer";

function renderKatalog() {
  if (!grid) return;

  let items = PRODUK.filter(
    (p) => filterAktif === "semua" || p.kategori === filterAktif
  );

  if (urutAktif === "murah") items = [...items].sort((a, b) => a.harga - b.harga);
  else if (urutAktif === "mahal") items = [...items].sort((a, b) => b.harga - a.harga);
  else items = [...items].sort((a, b) => b.populer - a.populer);

  if (items.length === 0) {
    grid.innerHTML = `<p class="text-muted col-span-full">Tidak ada alat pada kategori ini.</p>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (p) => `
    <article class="reveal bg-white border border-line rounded-2xl overflow-hidden flex flex-col transition duration-200 hover:-translate-y-1 hover:shadow-card-md">
      <div class="relative aspect-[16/11] overflow-hidden">
        <span class="absolute top-3 left-3 bg-navy-900/85 text-white text-[0.68rem] font-bold tracking-[0.04em] px-2.5 py-[5px] rounded-full uppercase">${p.label}</span>
        <img src="${p.img}" alt="${p.nama}" loading="lazy" class="w-full h-full object-cover block" />
      </div>
      <div class="p-[18px] flex flex-col flex-1">
        <div class="flex justify-between items-center mb-2">
          <span class="text-[0.72rem] font-bold text-brand-yellow-dark uppercase tracking-[0.05em]">${p.label}</span>
          <span class="text-[0.7rem] font-semibold text-[#15803d] bg-[#e7f6ec] px-[9px] py-[3px] rounded-full">Ready Stock</span>
        </div>
        <h3 class="text-[1.08rem] m-0 mb-1 font-extrabold">${p.nama}</h3>
        <p class="text-[0.8rem] text-muted m-0 mb-3.5">${p.spec}</p>
        <div class="mt-auto mb-3.5">
          <strong class="text-[1.28rem] font-extrabold text-navy-900">${rupiah(p.harga)}</strong>
          <span class="text-[0.8rem] text-muted">/ hari</span>
        </div>
        <a class="inline-flex items-center justify-center gap-2 w-full px-[22px] py-[13px] rounded-full font-bold text-[0.95rem] border-[1.5px] border-transparent bg-brand-yellow text-navy-900 shadow-wa-btn transition duration-150 hover:-translate-y-0.5 hover:bg-brand-yellow-dark whitespace-nowrap"
           href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        "Halo PT Cakra Bumi Perkasa, saya ingin mengajukan sewa: " + p.nama
      )}"
           target="_blank" rel="noopener">
          Ajukan Sewa Sekarang
        </a>
      </div>
    </article>`
    )
    .join("");

  setObserveReveal();
}

/* ---------- Filter ---------- */
const filtersEl = document.getElementById("filters");
if (filtersEl) {
  filtersEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    filtersEl.querySelectorAll(".chip").forEach((c) => {
      c.dataset.active = "false";
      c.setAttribute("aria-selected", "false");
    });
    chip.dataset.active = "true";
    chip.setAttribute("aria-selected", "true");
    filterAktif = chip.dataset.filter;
    renderKatalog();
  });
}

/* ---------- Sort ---------- */
const sortSelect = document.getElementById("sortSelect");
if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    urutAktif = e.target.value;
    renderKatalog();
  });
}

/* ---------- Menu mobile ---------- */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.dataset.open !== "true";
    nav.dataset.open = String(open);
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.dataset.open = "false";
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Scroll spy (navigasi aktif) ---------- */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll("#nav > a[data-nav-link]")];

function updateActiveLink() {
  const pos = window.scrollY + 120;
  let currentId = "beranda";
  sections.forEach((sec) => {
    if (pos >= sec.offsetTop) currentId = sec.id;
  });
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + currentId;
    link.dataset.active = String(isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

/* ---------- FAQ accordion ---------- */
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const q = item.querySelector(".faq-q");
  q.addEventListener("click", () => {
    const isOpen = item.dataset.open === "true";
    faqItems.forEach((i) => {
      i.dataset.open = "false";
      i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.dataset.open = "true";
      q.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- Animasi muncul saat di-scroll ---------- */
let observer;
function setObserveReveal() {
  document
    .querySelectorAll(
      "#tentang-kami > div, .catalog-section > div > div:first-child, .inspection-section > div > div, .services-section article, .section-heading, .advantage-card, .faq-item, .contact-copy, .contact-details"
    )
    .forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
}

/* ---------- Header shadow saat scroll ---------- */
const header = document.getElementById("header");
const backToTop = document.querySelector(".back-to-top");

function updateScrollUI() {
  const isScrolled = window.scrollY > 10;
  if (header) header.classList.toggle("is-scrolled", isScrolled);
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 480);
}

window.addEventListener("scroll", () => {
  updateScrollUI();
  updateActiveLink();
}, { passive: true });

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav && navToggle) {
    nav.dataset.open = "false";
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Inisialisasi ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderKatalog();
  setObserveReveal();
  updateActiveLink();
  updateScrollUI();
});
