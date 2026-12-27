{
  const css = document.createElement("style");
  css.textContent = `
    .font-hand { font-family: Inter, sans-serif !important; }
    .card { box-shadow: 6px 6px 0 #0002, 0 18px 35px #0002; }
    html.dark .card { border: 1px solid #3a3a3a; box-shadow: 6px 6px 0 #7f1d1d, 12px 12px 0 #070707, 0 24px 50px #000c; }

    #about > .card { font-size: 1.25rem; line-height: 1.9; padding: 2.5rem; box-shadow: 10px 10px 0 #b91c1c, 20px 20px 0 #171717; }
    html.dark #about > .card { box-shadow: 10px 10px 0 #b91c1c, 20px 20px 0 #050505, 0 35px 60px #000; }

    #projectList { counter-reset: file; row-gap: 3.5rem; margin-top: 2rem; }
    #projectList article { counter-increment: file; position: relative; border: 0; border-radius: 0 16px 16px 16px; background: #f2d58a; color: #171717; }
    #projectList article::before { content: "FILE " counter(file, decimal-leading-zero); position: absolute; left: 0; bottom: 100%; padding: 6px 22px; border-radius: 12px 12px 0 0; background: #f2d58a; font: 1rem Anton, sans-serif; letter-spacing: .1em; }
    #projectList article p { color: #3f3a2c; }
    html.dark #projectList article, html.dark #projectList article::before { background: #3b3220; color: #f5f3ee; }
    html.dark #projectList article p { color: #d8d2c2; }

    #certList { counter-reset: cert; }
    #certList li::before { counter-increment: cert; content: counter(cert, decimal-leading-zero); margin-right: 14px; font: 1.5rem Anton, sans-serif; color: #dc2626; }

    #form label { display: block; margin-bottom: 10px; font-size: 1.35rem; letter-spacing: .08em; }
    #form input, #form textarea { padding: 14px 12px; line-height: 1.6; }
    #form button[value], .filter { font: 600 1rem Inter, sans-serif !important; border: 2px solid #fff; border-radius: 999px; padding: 12px 22px; }

    dialog.pop { margin: auto; width: min(92vw, 420px); padding: 2rem; border: 0; background: #fffdf5; color: #171717; box-shadow: 10px 10px 0 #b91c1c, 20px 20px 0 #171717; }
    dialog.pop::backdrop { background: #000a; backdrop-filter: blur(4px); }
    dialog.pop button { cursor: pointer; margin: 1.5rem .5rem 0 0; padding: 10px 18px; border-radius: 999px; font-weight: 600; background: #b91c1c; color: #fff; }
  `;
  document.head.append(css);

  // Popup sticky note
  const info = [
    ["Web Dev", "Membangun website dengan HTML, Tailwind, JavaScript, dan Laravel. Contohnya Vellum dan CitraKara.", "#projects", "Web"],
    ["Mobile Dev", "Membuat aplikasi dengan Flutter dan Firebase. Contohnya NI-dou dan Janus.", "#projects", "Mobile"],
    ["UI/UX", "Merancang tampilan dan prototype di Figma sebelum diubah jadi kode.", "#about"],
    ["Status", "Siswi RPL yang siap mengikuti PKL mulai Juli 2027.", "#contact"],
  ];
  const pop = document.createElement("dialog");
  pop.className = "pop";
  document.body.append(pop);

  const openNote = ([title, text, target, filter]) => {
    pop.innerHTML = `<h3 class="font-display text-4xl uppercase">${title}</h3><p class="mt-3">${text}</p>
      <button id="go">Lihat selengkapnya</button><button id="close">Tutup</button>`;
    pop.showModal();
    pop.querySelector("#close").onclick = () => pop.close();
    pop.querySelector("#go").onclick = () => {
      pop.close();
      if (filter) document.querySelector(`.filter[data-filter="${filter}"]`).click();
      document.querySelector(target).scrollIntoView({ behavior: "smooth" });
    };
  };

  document.querySelectorAll("[data-drag]").forEach((note, i) => {
    let x, y;
    note.addEventListener("pointerdown", (e) => { x = e.clientX; y = e.clientY; });
    note.addEventListener("pointerup", (e) => {
      if (Math.hypot(e.clientX - x, e.clientY - y) < 6) openNote(info[i]);
    });
  });

  // Sorotan jumlah sertifikat
  const list = document.querySelector("#certList");
  const total = list.children.length;
  list.previousElementSibling.insertAdjacentHTML("beforebegin",
    `<p class="mb-8 flex items-end gap-4"><b class="font-display text-9xl leading-none text-red-700">${total}</b>
     <span class="text-xl font-semibold">sertifikat sudah<br>aku kumpulkan</span></p>`);
}