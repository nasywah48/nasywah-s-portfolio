const style = document.createElement("style");
style.textContent = `
  body { transition: background-color .4s, color .4s; }
  html.dark { --color-white: #232323; --color-neutral-900: #f5f3ee; }
  html.dark body {
    color: #f5f3ee;
    background-color: #141414;
    background-image: linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px);
  }
  html.dark nav { background: #141414ee; }
  html.dark :is(.note, .bg-yellow-100, .bg-yellow-200, .bg-red-700, .bg-green-700) {
    --color-white: #fff;
    --color-neutral-900: #171717;
  }
  html.dark :is(.note, .bg-yellow-100, .bg-yellow-200) { color: #171717; }
`;
document.head.append(style);

const themeBtn = document.createElement("button");
themeBtn.type = "button";
themeBtn.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:100;cursor:pointer;padding:10px 18px;border:2px solid #fff;border-radius:999px;background:#b91c1c;color:#fff;font-weight:600";

function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "Mode Terang" : "Mode Gelap";
  localStorage.setItem("theme", dark ? "dark" : "light");
}

themeBtn.onclick = (e) => {
  e.stopPropagation();
  setTheme(!document.documentElement.classList.contains("dark"));
};

document.body.append(themeBtn);
setTheme(localStorage.getItem("theme") === "dark");