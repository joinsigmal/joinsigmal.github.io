/* ==========================================================
   SiGMaL landing page script
   >>> Paste your existing EVENTS and TEAM data into the two
   >>> arrays below. The entries shown are placeholders.
   ========================================================== */

// date: "YYYY-MM-DD" | type: Talk / Workshop / Contest / Paper circle | url: optional
const EVENTS = [
  { date: "2025-12-01", title: "Article Contest for EPOCHS", type: "Contest", url: "https://joinsigmal.github.io/epochs/" },
  { date: "2025-10-18", title: "Pi-square seminar", type: "Workshop", url: "https://sites.google.com/ds.study.iitm.ac.in/pisq-seminar-mls" },
  { date: "2025-06-27", title: "LogicLooM 4.0 Finale", type: "Competition", url: "https://joinsigmal.github.io/logicloom4/" }
];

// photo: optional image path | links: optional { linkedin, github, x, web }
const TEAM = [
  { name: "Somsubhra",  role: "steering",        photo: "", links: [{ label: "linkedin", url: "https://www.linkedin.com/in/somsubhrad/" }] },
  { name: "Soumedhik",  role: "steering",        photo: "", links: [{ label: "linkedin", url: "https://ae.linkedin.com/in/soumedhik-bharati" }] },
   { name: "Pranshu",  role: "",        photo: "", links: [{ label: "linkedin", url: "https://in.linkedin.com/in/pransh-jais" }] },
   { name: "Chirantan",  role: "",        photo: "", links: [{ label: "", url: "" }] },
];

/* ---------- ROT13 ---------- */
function decodeEmail(encoded) {
  return encoded.replace(/[a-zA-Z]/g, function(c) {
    return String.fromCharCode(
      c.charCodeAt(0) + (c.toLowerCase() <= 'm' ? 13 : -13)
    );
  });
}
const emails = [
  "fvtznypbzzhavgl@tbbtyrtebhcf.pbz",
  "fvtzny-bjare@clguba.bet".replace(" ", "")
];
emails.forEach((encoded, index) => {
  const email = decodeEmail(encoded);
  const link = document.getElementById("email" + (index + 1));

  link.href = "mailto:" + email;
  link.textContent = email;
});
/* ---------------------------------------------------------- */

(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- menu ---------- */
  const menu = $("#menu"), openBtn = $("#menu-open"), closeBtn = $("#menu-close");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    open ? menu.removeAttribute("inert") : menu.setAttribute("inert", "");
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    (open ? closeBtn : openBtn).focus({ preventScroll: true });
  }
  openBtn.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });

  /* ---------- rotating greeting ---------- */
  const greet = $("#welcome-text");
  const hellos = ["Welcome!",
    "स्वागत है!",
    "স্বাগতম!",
    "స్వాగతం!",
    "நல்வரவு!",
    "ಸ್ವಾಗತ!",
    "സ്വാഗതം!",
    "સ્વાગત છે!",
    "ਸੁਆਗਤ ਹੈ!",
    "ସ୍ୱାଗତ!"];
  if (greet && !reduced) {
    let i = 0;
    setInterval(() => {
      greet.classList.add("out");
      setTimeout(() => { i = (i + 1) % hellos.length; greet.textContent = hellos[i]; greet.classList.remove("out"); }, 350);
    }, 2600);
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- count-up stats ---------- */
  const counters = document.querySelectorAll("[data-count]");
  function countUp(el) {
    const end = +el.dataset.count, dur = 1400, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if ("IntersectionObserver" in window && !reduced) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { countUp(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => { c.textContent = "0"; co.observe(c); });
  }

  /* ---------- events ---------- */
  const evList = $("#past-events");
  if (evList) {
    const items = EVENTS.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
    if (!items.length) {
      const li = document.createElement("li"); li.className = "empty"; li.textContent = "Past events will show up here."; evList.appendChild(li);
    }
    items.forEach((ev) => {
      const li = document.createElement("li");
      const time = document.createElement("time");
      time.dateTime = ev.date;
      const d = new Date(ev.date + "T00:00:00");
      time.textContent = isNaN(d) ? ev.date : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      const title = document.createElement(ev.url ? "a" : "span");
      title.className = "ev-title"; title.textContent = ev.title;
      if (ev.url) { title.href = ev.url; title.target = "_blank"; title.rel = "noopener"; }
      const type = document.createElement("span");
      type.className = "ev-type"; type.textContent = ev.type || "Event";
      li.append(time, title, type);
      evList.appendChild(li);
    });
  }

  /* ---------- team ---------- */
  const grid = $("#team-grid");
  if (grid) {
    const tints = ["#ffd447", "#f9b6a6", "#c9c3ff", "#b7e8cf"];
    const icons = { linkedin: "fa-brands fa-linkedin", github: "fa-brands fa-github", x: "fa-brands fa-x-twitter", web: "fa-solid fa-globe" };
    TEAM.forEach((m, i) => {
      const card = document.createElement("article"); card.className = "member";
      const av = document.createElement("div"); av.className = "avatar";
      if (m.photo) {
        const img = document.createElement("img"); img.src = m.photo; img.alt = m.name; img.loading = "lazy"; av.appendChild(img);
      } else {
        av.style.background = tints[i % tints.length];
        av.textContent = (m.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
      }
      const h = document.createElement("h3"); h.textContent = m.name;
      const p = document.createElement("p"); p.textContent = m.role || "";
      card.append(av, h, p);
      const links = Object.entries(m.links || {}).filter(([, v]) => v);
      if (links.length) {
        const row = document.createElement("div"); row.className = "links";
        links.forEach(([k, v]) => {
          const a = document.createElement("a"); a.href = v; a.target = "_blank"; a.rel = "noopener";
          a.setAttribute("aria-label", `${m.name} on ${k}`);
          a.innerHTML = `<i class="${icons[k] || icons.web}"></i>`;
          row.appendChild(a);
        });
        card.appendChild(row);
      }
      grid.appendChild(card);
    });
    if (!TEAM.length) { grid.innerHTML = '<p class="empty">Team coming soon.</p>'; }
  }

  /* ---------- footer bits ---------- */
  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- hero network (a tiny community graph) ---------- */
  const cv = $("#net");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    const hero = cv.parentElement;
    let W = 0, H = 0, dpr = 1, nodes = [], mouse = { x: -999, y: -999 }, running = false, raf;
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    let cInk, cBlue, cCoral, cSun;
    const palette = () => { cInk = css("--ink"); cBlue = css("--blue"); cCoral = css("--coral"); cSun = css("--sun"); };

    function size() {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(22, Math.min(58, Math.round((W * H) / 16000)));
      nodes = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: 2 + Math.random() * 3.2,
        c: i % 7 === 0 ? 2 : i % 5 === 0 ? 3 : 1
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      const link = Math.min(150, W / 6);
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
          const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
          if (d < 160 && d > 1) { n.x += (dx / d) * .35; n.y += (dy / d) * .35; }
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.globalAlpha = (1 - d / link) * .28;
            ctx.strokeStyle = cInk;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const m = nodes[i], md = Math.hypot(m.x - mouse.x, m.y - mouse.y);
        if (md < 170) {
          ctx.globalAlpha = (1 - md / 170) * .7; ctx.strokeStyle = cCoral; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); ctx.lineWidth = 1;
        }
      }
      ctx.globalAlpha = 1;
      for (const n of nodes) {
        ctx.fillStyle = n.c === 1 ? cBlue : n.c === 2 ? cCoral : cSun;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
        if (n.c === 3) { ctx.strokeStyle = cInk; ctx.lineWidth = 1.2; ctx.stroke(); }
      }
      if (running) raf = requestAnimationFrame(frame);
    }

    function start() { if (!running && !reduced) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    palette(); size(); frame();
    window.addEventListener("resize", () => { size(); frame(); });
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { palette(); frame(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => (en[0].isIntersecting ? start() : stop()), { threshold: 0 }).observe(hero);
    } else start();
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }
})();
