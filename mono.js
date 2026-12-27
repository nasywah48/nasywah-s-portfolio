{
  const P = "html:root body";
  const css = document.createElement("style");
  css.textContent = `
    :root { --bg:#0c0d0e; --line:#1f2124; --panel:#1b1d1f; --panel2:#2b2e31; --edge:#5d6267; --ink:#e8e8e6; --muted:#9a9da0; }
    html:not(.dark) { --bg:#e9e9e6; --line:#d8d8d4; --panel:#ffffff; --panel2:#d3d4d0; --edge:#9a9da0; --ink:#141516; --muted:#55585b; }
    ${P} { background-color:var(--bg); background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px); background-size:56px 56px; color:var(--ink); }

    ${P} nav { background:color-mix(in srgb,var(--bg) 85%,transparent); backdrop-filter:blur(8px); text-decoration:none; }
    ${P} nav a { font-size:1rem; padding:6px 16px; border:1px solid transparent; border-radius:8px; color:var(--muted); }
    ${P} nav a:hover, ${P} nav a.text-red-700 { color:var(--ink); border-color:var(--edge); background:var(--panel); }

    ${P} .title { background:none; color:var(--ink); box-shadow:none; rotate:none; transform:none; padding:0; font-family:Inter,sans-serif; font-weight:700; text-transform:none; letter-spacing:-.03em; }
    ${P} .card, ${P} .note, ${P} dialog.pop { background:var(--panel); color:var(--ink); border:1px solid var(--edge); border-radius:14px; box-shadow:0 20px 40px #0006; }
    ${P} .pin { background:linear-gradient(135deg,#f4f4f4,#6b7075); }

    ${P} #hero > p:first-of-type { background:var(--panel); color:var(--ink); border:1px solid var(--edge); border-radius:10px; font-size:1.5rem; }
    ${P} #logo { position:relative; margin-top:3rem; padding:4.5rem 6vw 4rem 3rem; font:700 clamp(3.5rem,11vw,9rem)/1 Inter,sans-serif; text-transform:none; letter-spacing:-.05em; text-align:left; background:linear-gradient(160deg,var(--panel2),var(--panel) 40%); border:1px solid var(--edge); border-radius:0 18px 18px 18px; box-shadow:0 -22px 0 -6px var(--panel2),0 40px 70px #000a; }
    ${P} #logo::before { content:""; position:absolute; left:-1px; bottom:100%; width:42%; height:30px; background:var(--panel2); border:1px solid var(--edge); border-bottom:0; border-radius:14px 14px 0 0; }
    ${P} #logo::after { content:"2026"; position:absolute; right:20px; bottom:14px; font:400 1rem Inter,sans-serif; letter-spacing:0; color:var(--muted); }

    ${P} #projectList { margin-top:4.5rem; row-gap:4.5rem; }
    ${P} #projectList article { background:linear-gradient(160deg,var(--panel2),var(--panel) 45%); color:var(--ink); border:1px solid var(--edge); box-shadow:0 -12px 0 -4px var(--panel2),0 25px 40px #0008; }
    ${P} #projectList article::before { background:var(--panel2); color:var(--ink); border:1px solid var(--edge); border-bottom:0; }
    ${P} #projectList article p { color:var(--muted); }

    ${P} .filter { background:var(--panel); color:var(--ink); border:1px solid var(--edge); box-shadow:none; }
    ${P} .filter.active { background:var(--ink); color:var(--bg); }

    ${P} #form > div:first-child { background:var(--panel); }
    ${P} #form > div:last-child { background:var(--panel2); color:var(--ink); }
    ${P} #form input, ${P} #form textarea { color:var(--ink); border-color:var(--edge); background:transparent; }
    ${P} #form button[value] { background:var(--panel); color:var(--ink); border:1px solid var(--edge); box-shadow:none; }
    ${P} #form button[value="wa"] { background:var(--ink); color:var(--bg); }

    ${P} footer { background:#060708; color:#e8e8e6; }
    ${P} #marquee { color:var(--ink); }
    ${P} div:has(> #marquee) { background:var(--panel); border-block:1px solid var(--edge); }
    ${P} #certList li::before, ${P} #certificates b.text-red-700 { color:var(--ink); }
    ${P} #ring { border-color:var(--ink); box-shadow:0 0 35px 10px color-mix(in srgb,var(--ink) 25%,transparent); }
    ${P} #progress { background:var(--ink); }
    ${P} > button:last-of-type { background:var(--panel2) !important; color:var(--ink) !important; border-color:var(--edge) !important; }
  `;
  document.head.append(css);

  const logo = document.querySelector("#logo");
  logo.textContent = "Portfolio";
  logo.insertAdjacentHTML("afterbegin",
    `<span style="display:block;margin-bottom:12px;font-size:1rem;font-weight:400;letter-spacing:0;color:var(--muted)">Web Developer | Mobile Developer | UI/UX</span>`);

  // Buka pertama kali langsung mode gelap
  if (!localStorage.getItem("mono")) {
    localStorage.setItem("mono", "1");
    setTheme(true);
  }
}

// ===== Aksen merah =====
{
  const P = "html:root body";
  const red = document.createElement("style");
  red.textContent = `
    /* Judul section */
    ${P} :is(#projects, #certificates) .title { border-left:8px solid #dc2626; padding-left:16px; }

    /* Projects */
    ${P} #projectList article { border-color:#b91c1c; box-shadow:0 -12px 0 -4px #7f1d1d, 0 25px 40px #0008; }
    ${P} #projectList article::before { background:#b91c1c; border-color:#b91c1c; color:#fff; }
    ${P} #projectList article a { color:#ef4444; font-weight:600; }
    ${P} .filter.active { background:#b91c1c; border-color:#ef4444; color:#fff; }

    /* Certificates */
    ${P} #certList li { border-left:5px solid #dc2626; }
    ${P} #certList li::before, ${P} #certificates b.text-red-700 { color:#ef4444; }

    /* Competitions */
    ${P} #certificates > ul:last-of-type li { border-top:5px solid #dc2626; box-shadow:0 14px 30px #dc262633; }

    /* Contact */
    ${P} #form > div:last-child { background:linear-gradient(150deg,#b91c1c,#450a0a); color:#fff; }
    ${P} #form label { color:#ef4444; }
    ${P} #form input:focus, ${P} #form textarea:focus { border-color:#ef4444; }
    ${P} #form button[value="wa"] { background:#fff; color:#171717; }
    ${P} #form button[value="gmail"] { background:#171717; color:#fff; border-color:#fff; }
  `;
  document.head.append(red);
}