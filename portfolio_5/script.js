// ---------- Edit your content here. type: "tools" | "ml" | "hardware" ----------
const projects = [
  { title: "Operations dashboards", type: "tools", year: "2026", stack: "Dashboards · Best Kitchenette",
    links: [{ url: "https://script.google.com/macros/s/AKfycbxRZpFc5VkLf1upBFSnZxiYVbLEdbWT5DlSGUdsrqeuzFuMHhHh07iJJaY3e2MXBipT/exec", text: "Open the master dashboard" }],
    points: ["Dashboards built on the data from the purchase, inventory and quotation systems.", "Give teams one view of materials, costs and approvals across purchasing, inventory and quotation workflows."] },
  { title: "Purchase Request System", type: "tools", year: "2026", stack: "Python, SQL, JavaScript, HTML, CSS · Best Kitchenette",
    points: ["Web app that automates the full purchase flow: request, vendor management, GRN, quality check and final approval.", "Tracks material client by client."],
    links: [{ url: "https://script.google.com/macros/s/AKfycbw0VYi-BHWWPMsrHEpOjCKmPNoHIo-jkbm-dgdqavBcEHr7VXEkfkt778PAWO7I4nR8Sw/exec", text: "Open the system" }] },
  { title: "Inventory System", type: "tools", year: "2026", stack: "Python, SQL, JavaScript · Best Kitchenette",
    points: ["Stock updates automatically from approved GRNs.", "Tracks material by category: factory consumption, hardware, boards and surfaces."] },
  { title: "Advance Quotation System", type: "tools", year: "2026", stack: "JavaScript, HTML, CSS · Best Kitchenette",
    points: ["Modular quotation app for custom kitchens and wardrobes.", "Separate costing modules for finished goods, materials, labour and hardware."],
    links: [{ url: "https://script.google.com/macros/s/AKfycbyZq0VS6nyB03kxO0qZdnfYHKMWWlSvqCc9Pj2fag663K8NqZnuaWzvETR2krri48tE9g/exec", text: "Open the system" }] },
  { title: "Hand Gesture Detection", type: "ml", year: "2025–26", stack: "Python, machine learning, computer vision · IndoAI",
    badge: "Industry-sponsored",
    points: ["Real-time gesture recognition built for IndoAI.", "Collected and processed gesture data, trained classification models and integrated live camera input.", "Enables touchless interaction for automation, smart interfaces and accessibility."],
    links: [{ url: "https://github.com/TanmayeeGodbole/Hand_gesture_detection", text: "View on GitHub" }] },
  { title: "TSP Visualizer", type: "ml", year: "2025–26", stack: "Java",
    points: ["Interactive dashboard for the Traveling Salesman Problem using optimization algorithms and route analysis.", "Real-time map shows dynamic, optimized routes for logistics visualization."] },
  { title: "Cross Cultural Book Exchange Network", type: "ml", year: "2025–26", stack: "C++", badge: "Published in IJEEDC",
    points: ["Book exchange platform with a user database, web interface and exchange-tracking features."] },
  { title: "Vehicle Speed Detection System", type: "hardware", year: "2024–25", stack: "Ultrasonic sensors",
    points: ["Sensor-based system that monitors and calculates vehicle speed in real time."] },
  { title: "Adaptive Precision Magnetic Field Monitoring and Dynamic Calibration", type: "hardware", year: "2024–25", stack: "Sensors, calibration", badge: "Published by IFERP",
    points: ["Magnetic field monitoring system with dynamic calibration for precise measurement."] },
];
const skills = {
  "Data and BI": ["SQL", "MySQL", "Power BI", "Tableau", "Excel"],
  "Analytics": ["Data cleaning", "EDA", "Data visualization", "Business reporting"],
  "Programming": ["Python", "Java", "C++", "JavaScript", "HTML and CSS"],
  "Machine learning": ["Machine learning", "Computer vision", "GenAI"],
  "Foundations": ["Web development", "Data structures and algorithms"],
};

// ---------- Photos (embedded, so they show even if the images folder is missing) ----------
document.querySelectorAll("img[data-embed]").forEach(i => { if (window[i.dataset.embed]) i.src = window[i.dataset.embed]; });

// ---------- Theme (dark by default) ----------
const themeBtn = document.getElementById("theme");
function setTheme(t, save) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
  if (save) { try { localStorage.setItem("theme", t); } catch (e) {} }
  dispatchEvent(new Event("themechange"));
}
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));
themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "Light mode" : "Dark mode";

// ---------- Rendering ----------
const list = document.getElementById("list");
const tabs = document.querySelectorAll(".tabs button");
function render(f) {
  list.innerHTML = projects.filter(p => f === "all" || p.type === f).map(p => `
    <details><summary><h3>${p.title}</h3><span class="stack">${p.stack}</span><span class="year">${p.year}</span></summary>
    <div class="detail">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
    <ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>
    ${(p.links || []).map(l => `<a class="ext" href="${l.url}" target="_blank" rel="noopener">${l.text} →</a>`).join("")}</div></details>`).join("");
}
tabs.forEach(b => b.addEventListener("click", () => {
  tabs.forEach(t => t.setAttribute("aria-pressed", t === b));
  render(b.dataset.f);
}));
document.getElementById("skill-list").innerHTML = Object.entries(skills).map(([g, a]) =>
  `<div><h3>${g}</h3><ul class="chips">${a.map(s => `<li>${s}</li>`).join("")}</ul></div>`).join("");
document.getElementById("yr").textContent = new Date().getFullYear();
render("all");

// ---------- Portrait: raw data dots that clean up under the pointer ----------
(function () {
  const box = document.querySelector(".portrait"), cv = document.getElementById("dots"), note = document.getElementById("note");
  if (!cv || !window.HERO_SRC || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (cv) cv.remove(); if (note) note.remove(); return;
  }
  const src = new Image();
  src.onload = init; src.onerror = () => cv.remove();
  src.src = window.HERO_SRC;

  function init() {
    const COLS = 46, ROWS = Math.round(COLS * src.height / src.width);
    const s = document.createElement("canvas"); s.width = COLS; s.height = ROWS;
    const sx = s.getContext("2d"); sx.drawImage(src, 0, 0, COLS, ROWS);
    let px; try { px = sx.getImageData(0, 0, COLS, ROWS).data; } catch (e) { cv.remove(); return; }
    const cells = [];
    for (let i = 0; i < COLS * ROWS; i++) {
      const l = (0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2]) / 255, r = Math.random();
      cells.push({ l, c: 0, jx: Math.random() - .5, jy: Math.random() - .5, js: .6 + Math.random() * .8,
        col: r < .07 ? "g" : r < .2 ? "a" : "d", gap: Math.random() < .06 });
    }
    const ctx = cv.getContext("2d"); let dirty = true, w = 0, h = 0, pal = {};
    const getPal = () => { const s = getComputedStyle(document.documentElement), v = n => s.getPropertyValue(n).trim(); pal = { bg: v("--bg"), d: v("--dot"), a: v("--accent"), g: v("--gold") }; };
    getPal(); addEventListener("themechange", () => { getPal(); dirty = true; });
    function size() { w = box.clientWidth; h = box.clientHeight; const d = devicePixelRatio || 1; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); dirty = true; }
    function draw() {
      const cw = w / COLS, ch = h / ROWS; let sum = 0;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < cells.length; i++) {
        const k = cells[i]; sum += k.c; if (k.c > .98) continue;
        const a = 1 - k.c, x = (i % COLS) * cw, y = Math.floor(i / COLS) * ch;
        ctx.globalAlpha = a * .94; ctx.fillStyle = pal.bg; ctx.fillRect(x, y, cw + .5, ch + .5);
        if (k.gap) continue;
        const rad = cw * .5 * (.15 + .85 * (1 - k.l)) * k.js * (.5 + .5 * a);
        ctx.globalAlpha = a; ctx.fillStyle = pal[k.col]; ctx.beginPath();
        ctx.arc(x + cw / 2 + k.jx * cw * .7 * a, y + ch / 2 + k.jy * ch * .7 * a, Math.max(rad, .6), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      const pct = Math.round(sum / cells.length * 100);
      note.textContent = pct >= 97 ? "All clean. Same person, fewer outliers." : `Move over the photo to clean the raw data (${pct}% clean).`;
    }
    function clean(x, y, R) {
      const cw = w / COLS, ch = h / ROWS;
      for (let r = Math.max(0, Math.floor((y - R) / ch)); r <= Math.min(ROWS - 1, Math.ceil((y + R) / ch)); r++)
        for (let c = Math.max(0, Math.floor((x - R) / cw)); c <= Math.min(COLS - 1, Math.ceil((x + R) / cw)); c++) {
          const d = Math.hypot(c * cw + cw / 2 - x, r * ch + ch / 2 - y);
          if (d < R) { const k = cells[r * COLS + c]; k.c = Math.min(1, k.c + (1 - d / R) * .55); dirty = true; }
        }
    }
    (function loop() { if (dirty) { dirty = false; draw(); } requestAnimationFrame(loop); })();
    size(); addEventListener("resize", size);
    const at = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    box.addEventListener("pointermove", e => clean(...at(e), w * .17));
    box.addEventListener("pointerdown", e => clean(...at(e), w * .3));
    // One opening sweep so the effect is visible without a mouse (and on phones)
    const t0 = performance.now() + 500;
    (function sweep(now) {
      const t = (now - t0) / 2600; if (t < 0) return requestAnimationFrame(sweep);
      if (t > 1) return;
      clean(w * (.5 + .34 * Math.sin(t * 9.4)), h * (.1 + .78 * t), w * .2);
      requestAnimationFrame(sweep);
    })(performance.now());
  }
})();
