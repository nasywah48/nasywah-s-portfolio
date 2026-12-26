const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const gh = "https://github.com/nasywah48/";

const projects = [
  ["NI-dou", "Mobile", "Peminjaman fasilitas olahraga sekolah (tim).", gh + "NI-dou-app"],
  ["PuspaRa", "Mobile", "Aplikasi e-commerce jual mobil.", gh + "flowee-app"],
  ["Janus", "Mobile", "Aplikasi absensi.", gh + "janus-app"],
  ["Klock", "Mobile", "Fitur absensi pulang, dark/light mode."],
  ["Hermes News", "Mobile", "Aplikasi berita dari starter kelas.", gh + "warta_App"],
  ["MindMaze", "Mobile", "Vibe coding: to-do list, mind map, Kanban."],
  ["Tisela", "Web", "Vibe coding (Google AI Studio) untuk membantu disabilitas, tim 2 orang.", gh + "ruang-app"],
  ["Vellum", "Web", "Aplikasi catatan berbasis Laravel (tim).", "https://github.com/queenshafa/vellum"],
  ["CitraKara", "Web", "Budaya dan destinasi Indonesia.", "https://nasywah48.github.io/webDes_citraKara/"],
  ["Cinta Cains", "Web", "Proyek freelance, masih berlangsung."],
  ["PayBite", "Awal", "Web payroll, proyek pertama dengan Laravel + PHP."],
  ["Wawasan.id", "Awal", "Web perpustakaan, proyek pertama Laravel + PHP (tidak dilanjutkan)."],
  ["AdvoIndo", "Awal", "E-report, pertama kali pakai JavaScript.", gh + "advoIndo"],
  ["Kopi Kenangan Remake", "Awal", "Latihan membuat ulang website Kopi Kenangan.", gh + "kop-ken-remake"],
  ["Company Profile", "Awal", "Proyek ke-2, kelas 10 semester 1 (2025).", gh + "company-profile"],
];
const certs = [
  "Dicoding: Cloud dan Gen AI di AWS", "Dicoding: Back-End Pemula dengan JavaScript",
  "Dicoding: Dasar AI", "Dicoding: Data Science dengan Microsoft Fabric",
  "Dicoding: Gen AI dengan Microsoft Azure", "Dicoding: Pemrograman Python",
  "Dicoding: Spec-Driven Development dengan Kiro", "Claude 101", "Claude Cowork",
  "Human-Agent Teams", "AI Fluency Framework", "AI Fluency for Builders", "AI Capabilities and Limitations",
];

$("#certList").innerHTML = certs.map((c) => `<li class="card tilt">${c}</li>`).join("");
$("#stats").innerHTML = [[projects.length, "Proyek"], [certs.length, "Sertifikat"], [3, "Lomba"]]
  .map(([n, t]) => `<div class="card tilt"><b class="count font-display text-5xl" data-n="${n}">0</b><p>${t}</p></div>`).join("");
$("#marquee").innerHTML = "<span class='pr-8'>Laravel ★ Flutter ★ JavaScript ★ Tailwind ★ Firebase ★ Figma ★ </span>".repeat(4);

// Muncul saat scroll + angka naik
const seen = new IntersectionObserver((items) => items.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  target.animate([{ opacity: 0, translate: "0 60px" }, { opacity: 1, translate: "0 0" }], { duration: 700, easing: "cubic-bezier(.2,1.4,.4,1)" });
  target.querySelectorAll(".count").forEach((el) => {
    let v = 0;
    const t = setInterval(() => { el.textContent = ++v; if (v >= el.dataset.n) clearInterval(t); }, 60);
  });
}), { threshold: 0.1 });
$$(".reveal").forEach((el) => seen.observe(el));

// Kartu miring 3D dengan bayangan bergerak
function tilt(el) {
  el.onpointermove = (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.04)`;
    el.style.boxShadow = `${-x * 40}px ${-y * 40}px 35px #0005`;
  };
  el.onpointerleave = () => { el.style.transform = el.style.boxShadow = ""; };
}
$$(".tilt").forEach(tilt);

function show(filter) {
  $("#projectList").innerHTML = projects.filter((p) => filter === "all" || p[1] === filter)
    .map(([name, type, desc, url]) => `<article class="card tilt border-t-8 border-red-700">
      <h3 class="font-hand text-3xl font-bold">${name}</h3><p>${desc}</p>
      <p class="mt-2 text-sm text-neutral-500">${type}</p>
      ${url ? `<a class="mt-3 inline-block underline" href="${url}" target="_blank">Lihat →</a>` : ""}
    </article>`).join("");
  $$("#projectList .card").forEach((el, i) => {
    tilt(el);
    el.animate([{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }], { duration: 400, delay: i * 60, fill: "backwards" });
  });
}
show("all");
$$(".filter").forEach((b) => b.onclick = () => {
  $$(".filter").forEach((x) => x.classList.toggle("active", x === b));
  show(b.dataset.filter);
});

// Huruf PORTFOLIO jatuh satu per satu
$("#logo").innerHTML = ["PORT", "FOLIO"].map((w) =>
  [...w].map((c) => `<span class="inline-block transition hover:-translate-y-6 hover:rotate-12 hover:text-red-700">${c}</span>`).join("")
).join("<br>");
$$("#logo span").forEach((s, i) => s.animate(
  [{ translate: "0 -100vh", rotate: "90deg" }, { translate: "0 0", rotate: "0deg" }],
  { duration: 900, delay: i * 90, fill: "backwards", easing: "cubic-bezier(.2,1.4,.4,1)" }
));

// Kursor bercahaya di semua section
let mx = innerWidth / 2, my = 200, rx = mx, ry = my;
addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
(function loop() {
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  $("#ring").style.translate = `${rx}px ${ry}px`;
  $("#glow").style.background = `radial-gradient(400px at ${mx}px ${my}px, #fff, transparent)`;
  requestAnimationFrame(loop);
})();

addEventListener("scroll", () => {
  $("#progress").style.width = `${(scrollY / (document.body.scrollHeight - innerHeight)) * 100}%`;
});

// Klik = ledakan emoji
addEventListener("click", (e) => {
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.textContent = ["✨", "⚡", "★", "💥"][i % 4];
    s.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:80`;
    document.body.append(s);
    const a = (i / 10) * Math.PI * 2;
    s.animate([{ opacity: 1 }, { opacity: 0, translate: `${Math.cos(a) * 80}px ${Math.sin(a) * 80}px` }], 600).onfinish = () => s.remove();
  }
});

// Efek mengetik
const roles = ["Web Developer", "Mobile Developer", "UI/UX Enthusiast"];
let r = 0, i = 0, step = 1;
setInterval(() => {
  i += step;
  $("#typing").textContent = roles[r].slice(0, Math.max(i, 0));
  if (i > roles[r].length + 10) step = -1;
  if (i <= 0 && step < 0) { step = 1; r = (r + 1) % roles.length; }
}, 90);

// Sticky note bisa digeser
$$("[data-drag]").forEach((n) => {
  let x = 0, y = 0, sx, sy;
  n.onpointerdown = (e) => { sx = e.clientX - x; sy = e.clientY - y; n.setPointerCapture(e.pointerId); };
  n.onpointermove = (e) => {
    if (!n.hasPointerCapture(e.pointerId)) return;
    x = e.clientX - sx; y = e.clientY - sy;
    n.style.translate = `${x}px ${y}px`;
  };
});

const rules = {
  nama: [3, "Eh, namamu siapa? Minimal 3 huruf ya 👀"],
  profesi: [2, "Profesimu apa nih? Isi dulu dong 💼"],
  pesan: [10, "Pesannya kependekan, minimal 10 huruf ✍️"],
};

function check(input) {
  const [min, message] = rules[input.name];
  const bad = input.value.trim().length < min;
  const error = input.parentElement.nextElementSibling;
  input.classList.toggle("invalid", bad);
  error.textContent = message;
  error.style.display = bad ? "block" : "none";
  if (bad) {
    input.parentElement.animate(
      [{ translate: "0" }, { translate: "-10px" }, { translate: "10px" }, { translate: "-6px" }, { translate: "0" }],
      { duration: 400 }
    );
  }
  return !bad;
}

const fields = [...$$("#form .field")];
fields.forEach((el) => el.oninput = () => el.classList.contains("invalid") && check(el));

$("#form").onsubmit = (e) => {
  e.preventDefault();
  const invalid = fields.filter((el) => !check(el));
  if (invalid.length) return invalid[0].focus();

  const [nama, profesi, pesan] = fields.map((el) => el.value.trim());
  const text = encodeURIComponent(`Halo Nasywah, saya ${nama} (${profesi}).\n\n${pesan}`);
  const url = e.submitter.value === "wa"
    ? `https://wa.me/6281316614522?text=${text}`
    : `https://mail.google.com/mail/?view=cm&to=nasywahnnh08@gmail.com&su=Pesan%20dari%20portofolio&body=${text}`;
  window.open(url, "_blank");
};

// ===== Hilangkan semua emoji =====
{
  const clean = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n = root.nodeType === 3 ? root : walker.nextNode();
    while (n) {
      n.nodeValue = n.nodeValue.replace(/[\p{Extended_Pictographic}\u200D\uFE0F]/gu, (c) => (c === "©" ? c : ""));
      n = walker.nextNode();
    }
  };
  clean(document.body);
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(clean)))
    .observe(document.body, { childList: true, subtree: true });
}

// ===== Interaktif di semua section =====
// Judul section teracak saat disentuh
$$(".title").forEach((title) => {
  const text = title.textContent;
  let timer;
  title.onpointerenter = () => {
    clearInterval(timer);
    let step = 0;
    timer = setInterval(() => {
      title.textContent = [...text].map((c, i) => (i < step ? c : "ABCDEFGHJKLMNPRSTUVXZ"[Math.floor(Math.random() * 21)])).join("");
      if (step++ >= text.length) clearInterval(timer);
    }, 45);
  };
});

// Menu menyala sesuai section yang dilihat
const spy = new IntersectionObserver((items) => items.forEach((item) => {
  if (!item.isIntersecting) return;
  $$("nav a").forEach((a) => a.classList.toggle("text-red-700", a.hash === "#" + item.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("section[id]").forEach((s) => spy.observe(s));

// Tombol dan link "magnet"
$$("nav a, footer a, .filter, #form button[value]").forEach((el) => {
  el.style.display = "inline-block";
  el.onpointermove = (e) => {
    const r = el.getBoundingClientRect();
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.4}px`;
  };
  el.onpointerleave = () => (el.style.translate = "");
});

// Cari sertifikat
{
  const search = document.createElement("input");
  search.placeholder = "Cari sertifikat...";
  search.className = "mb-6 w-full border-b-4 border-neutral-900 bg-transparent py-2 text-xl outline-none";
  search.oninput = () => $$("#certList li").forEach((li) => {
    li.hidden = !li.textContent.toLowerCase().includes(search.value.toLowerCase());
  });
  $("#certList").before(search);
}

// Klik di mana saja: riak lingkaran
addEventListener("click", (e) => {
  const dot = document.createElement("span");
  dot.className = "pointer-events-none fixed z-[80] -ml-4 -mt-4 size-8 rounded-full border-4 border-red-600";
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
  document.body.append(dot);
  dot.animate([{ scale: 0.3, opacity: 1 }, { scale: 4, opacity: 0 }], 500).onfinish = () => dot.remove();
});

// Marquee berhenti saat disentuh
$("#marquee").onpointerenter = (e) => (e.target.style.animationPlayState = "paused");
$("#marquee").onpointerleave = (e) => (e.target.style.animationPlayState = "running");