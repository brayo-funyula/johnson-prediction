/* =====================================================
   JOHNSON PREDICTION – SITE SETTINGS
   Change your WhatsApp group invitation link HERE.
   Every JOIN button on the site reads from this one line.
   ===================================================== */
const CONFIG = {
  WHATSAPP_LINK: "https://chat.whatsapp.com/Ij3N6eEFL7C21zgBmZy3GP?s=cl&p=a&iam=2"
};

/* =====================================================
   TODAY'S PREDICTIONS – edit this list each day.
   Add, remove or change matches below.
   ===================================================== */
const TODAYS_MATCHES = [
  { league: "Scottish Championship", home: "Arbroath FC", away: "Partick Thistle FC", time: "Today" },
  { league: "Austrian Football", home: "FC Admira Wacker Mödling", away: "FAC Wien", time: "Today" },
  { league: "Top European Leagues", home: "Featured Match 3", away: "Updated Daily", time: "Check group" },
  { league: "Premium Pick", home: "VIP Match", away: "Members Only", time: "Check group" }
];

/* ---------- Make every join button point to the WhatsApp group ---------- */
document.querySelectorAll("[data-wa]").forEach(function (el) {
  el.setAttribute("href", CONFIG.WHATSAPP_LINK);
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

/* ---------- Build the predictions grid ---------- */
(function buildPredictions() {
  const grid = document.getElementById("predGrid");
  if (!grid) return;
  TODAYS_MATCHES.forEach(function (m) {
    const card = document.createElement("article");
    card.className = "pred reveal";
    card.innerHTML =
      '<div class="pred-top"><span class="tag">' + escapeHtml(m.league) + "</span><span>" + escapeHtml(m.time) + "</span></div>" +
      '<div class="pred-teams"><strong>' + escapeHtml(m.home) + '</strong><span class="pred-vs">VS</span><strong>' + escapeHtml(m.away) + "</strong></div>" +
      '<div class="pred-note">🔒 Tip, odds &amp; analysis posted in the WhatsApp group</div>' +
      '<a class="pred-link" data-wa href="' + CONFIG.WHATSAPP_LINK + '" target="_blank" rel="noopener">Get this tip ➜</a>';
    grid.appendChild(card);
  });
})();

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- Mobile menu ---------- */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Scroll reveal animations ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("show"); });
}

/* ---------- Animated counters ---------- */
document.querySelectorAll("[data-count]").forEach(function (el) {
  const target = parseInt(el.getAttribute("data-count"), 10);
  const suffix = el.getAttribute("data-suffix") || "";
  let started = false;
  function run() {
    if (started) return;
    started = true;
    const duration = 1600;
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / duration, 1);
      el.textContent = Math.floor(p * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en, ob) {
      if (en[0].isIntersecting) { run(); ob.disconnect(); }
    }, { threshold: 0.4 }).observe(el);
  } else { run(); }
});

/* ---------- Footer year ---------- */
const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();
