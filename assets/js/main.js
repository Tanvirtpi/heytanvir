/* HeyTanvir portfolio - all page scripts. Needs gsap, ScrollTrigger and Matter loaded first (assets/vendor). */

/* ===== Rotating hello word ===== */
try {
(function () {
  var el = document.getElementById("hiw"); if (!el) return;
  var w = ["Hello", "\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB", "\u0928\u092E\u0938\u094D\u0924\u0947", "\u09A8\u09AE\u09B8\u09CD\u0995\u09BE\u09B0"], i = 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(function () {
    el.classList.add("out");
    setTimeout(function () { i = (i + 1) % w.length; el.textContent = w[i]; el.classList.remove("out"); }, 360);
  }, 2400);
})();
} catch (err) { console.error('Rotating hello word', err); }

/* ===== Footer water effect ===== */
try {
(function () {
  var ft = document.getElementById("footer"), cv = document.getElementById("ftwater");
  if (!ft || !cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, rip = [], raf = 0;
  var tx = 0, ty = 0, px = 0, py = 0, sx = 0, sy = 0, inside = false, glow = 0, lastT = 0;
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = ft.offsetWidth; H = ft.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function kick() { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } }
  function add(x, y, big) {
    rip.push({ x: x, y: y, t: performance.now(), max: big ? 260 : 95 + Math.random() * 45, life: big ? 3200 : 2600, a: big ? .8 : .42 });
    if (rip.length > 70) rip.shift();
  }
  function ring(r, rad, amp, fade) {
    cx.beginPath(); cx.arc(r.x, r.y, rad, 0, 6.2832);
    cx.strokeStyle = "rgba(121,179,76," + (fade * amp * .16).toFixed(3) + ")"; cx.lineWidth = 9; cx.stroke();
    cx.strokeStyle = "rgba(79,143,42," + (fade * amp * .5).toFixed(3) + ")"; cx.lineWidth = 1.2; cx.stroke();
  }
  function frame(now) {
    var dt = Math.min(48, now - lastT) / 16.67; lastT = now;
    /* the pointer is followed with easing, and ripples are dropped along that smooth path */
    if (inside) {
      var k = 1 - Math.pow(.78, dt); px += (tx - px) * k; py += (ty - py) * k;
      var d = Math.hypot(px - sx, py - sy);
      if (d > 15) { add(px, py, false); sx = px; sy = py; }
    }
    glow += ((inside ? 1 : 0) - glow) * (1 - Math.pow(.9, dt));
    cx.clearRect(0, 0, W, H);
    if (glow > .01) {
      var g0 = cx.createRadialGradient(px, py, 0, px, py, 90);
      g0.addColorStop(0, "rgba(168,222,58," + (glow * .2).toFixed(3) + ")"); g0.addColorStop(1, "rgba(168,222,58,0)");
      cx.fillStyle = g0; cx.beginPath(); cx.arc(px, py, 90, 0, 6.2832); cx.fill();
    }
    rip = rip.filter(function (r) { return now - r.t < r.life; });
    rip.forEach(function (r) {
      var p = Math.min(1, Math.max(0, (now - r.t) / r.life)), e = 1 - (1 - p) * (1 - p) * (1 - p) * (1 - p) * (1 - p) * .6 - .4 * (1 - p) * (1 - p);
      var rad = r.max * (1 - Math.pow(1 - p, 2.2)), fade = Math.pow(1 - p, 1.7) * Math.min(1, p * 14) * r.a;
      var g = cx.createRadialGradient(r.x, r.y, 0, r.x, r.y, Math.max(1, rad));
      g.addColorStop(0, "rgba(168,222,58,0)"); g.addColorStop(.8, "rgba(168,222,58," + (fade * .09).toFixed(3) + ")"); g.addColorStop(1, "rgba(168,222,58,0)");
      cx.fillStyle = g; cx.beginPath(); cx.arc(r.x, r.y, Math.max(1, rad), 0, 6.2832); cx.fill();
      var amps = [1, .6, .34, .16];
      for (var i = 0; i < 4; i++) { var rr = rad * (1 - i * .19); if (rr > 3) ring(r, rr, amps[i], fade); }
    });
    if (rip.length || inside || glow > .01) raf = requestAnimationFrame(frame); else { raf = 0; cx.clearRect(0, 0, W, H); }
  }
  function pos(e) { var b = ft.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
  ft.addEventListener("pointerenter", function (e) { var q = pos(e); px = tx = sx = q[0]; py = ty = sy = q[1]; inside = true; kick(); });
  ft.addEventListener("pointermove", function (e) { var q = pos(e); tx = q[0]; ty = q[1]; if (!inside) { px = sx = tx; py = sy = ty; inside = true; } kick(); });
  ft.addEventListener("pointerdown", function (e) { var q = pos(e); tx = px = q[0]; ty = py = q[1]; add(q[0], q[1], true); inside = true; kick(); });
  ft.addEventListener("pointerleave", function () { inside = false; });
  ft.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") inside = false; });
  size(); window.addEventListener("resize", size);
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(ft);
})();
} catch (err) { console.error('Footer water effect', err); }

/* ===== Clients: reveal on scroll ===== */
try {
(function () {
  var cl = document.getElementById("clients"); if (!cl || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(function (es) {
    var sp = document.getElementById("sp"); if (sp) sp.classList.toggle("sp-off", es[0].isIntersecting);
  }, { threshold: 0.05 }).observe(cl);
})();
} catch (err) { console.error('Clients: reveal on scroll', err); }

/* ===== Why me: cards ===== */
try {
(function () {
  var sec = document.getElementById("why"); if (!sec) return;
  var cs = sec.querySelectorAll(".wy-c");
  if (!("IntersectionObserver" in window)) return;
  sec.classList.add("wy-ready");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .15 });
  cs.forEach(function (c) { io.observe(c); });
})();
} catch (err) { console.error('Why me: cards', err); }

/* ===== About: count-up numbers ===== */
try {
(function () {
    var sec = document.getElementById("about"); if (!sec) return;
  var done = false;
  function run() {
    if (done) return; done = true; sec.classList.add("in");
    var c = sec.querySelector("[data-count]"); if (!c) return;
    var to = +c.dataset.count, t0 = performance.now();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (function tick(n) { var p = Math.min(1, (n - t0) / 1400), e = 1 - Math.pow(1 - p, 3); c.textContent = Math.round(to * e) + (p === 1 ? "+" : ""); if (p < 1) requestAnimationFrame(tick); })(t0);
  }
  if ("IntersectionObserver" in window) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.25 }).observe(sec); } else { run(); }
})();
} catch (err) { console.error('About: count-up numbers', err); }

/* ===== Bottom dock navigation ===== */
try {
(function () {
  var links = [].slice.call(document.querySelectorAll("#dock a")); if (!links.length) return;
  var ids = links.map(function (a) { return a.getAttribute("data-s"); });
  function tick() {
    var y = window.innerHeight * 0.5, cur = ids[0];
    ids.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= y) cur = id; });
    links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-s") === cur); });
    rest();
  }
  var dock = document.getElementById("dock"), pill = dock.querySelector(".dock-pill"), hov = null;
  var lastL = -1;
  function place(a, instant) {
    if (!a || !a.offsetWidth) { dock.classList.remove("dk-ready"); return; }
    var L = a.offsetLeft, R = dock.clientWidth - L - a.offsetWidth, right = L > lastL;
    if (instant) dock.classList.add("dk-nt");
    /* liquid stretch: the leading edge runs ahead, the trailing edge follows */
    var ease = "cubic-bezier(.22,1,.36,1)", lead = ".5s", trail = ".78s";
    pill.style.transition = "left " + (right ? trail : lead) + " " + ease + " " + (right ? ".04s" : "0s") + ", right " + (right ? lead : trail) + " " + ease + " " + (right ? "0s" : ".04s") + ", opacity .3s";
    pill.style.left = L + "px"; pill.style.right = R + "px";
    pill.style.top = a.offsetTop + "px"; pill.style.height = a.offsetHeight + "px";
    lastL = L;
    links.forEach(function (l) { l.classList.toggle("hot", l === a); });
    dock.classList.add("dk-ready");
    if (instant) { void pill.offsetWidth; dock.classList.remove("dk-nt"); }
  }
  function rest(instant) { place(hov || dock.querySelector("a.on"), instant); }
  links.forEach(function (a) {
    a.addEventListener("mouseenter", function () { hov = a; place(a); });
    a.addEventListener("focus", function () { hov = a; place(a); });
  });
  dock.addEventListener("mouseleave", function () { hov = null; rest(); });
  dock.addEventListener("focusout", function () { hov = null; rest(); });
  window.addEventListener("scroll", tick, { passive: true }); window.addEventListener("resize", function () { tick(); rest(true); }); tick(); rest(true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { rest(true); });
})();
} catch (err) { console.error('Bottom dock navigation', err); }

/* ===== Hero: entrance animation (GSAP) ===== */
try {
(function () {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var $ = function (s) { return document.querySelector(s); };

  /* entrance */
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from("#copy > *", { x: -36, opacity: 0, duration: 1.3, stagger: 0.12 })
    .from("#side > div", { x: 36, opacity: 0, duration: 1.3, stagger: 0.14 }, 0.1)
    .from("#fig", { opacity: 0, duration: 1.6 }, 0.1)
    .from("#herobig span", { y: 40, opacity: 0, duration: 1.4, stagger: 0.15 }, 0.05)
    .from(".halo", { scale: 0.75, opacity: 0, duration: 1.8 }, 0.1);

  /* idle motion */
  gsap.to("#ring1", { rotation: 360, svgOrigin: "200 200", duration: 90, ease: "none", repeat: -1 });
  gsap.to("#ring2", { rotation: -360, svgOrigin: "200 200", duration: 60, ease: "none", repeat: -1 });
})();
} catch (err) { console.error('Hero: entrance animation (GSAP)', err); }

/* ===== Hero: head-turn avatar ===== */
try {
(function () {
  var fig = document.getElementById("fig"), stage = document.getElementById("stage");
  if (!fig || !stage || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var imgs = [].slice.call(fig.querySelectorAll("img")).map(function (i) { return { el: i, y: +i.dataset.y, p: +i.dataset.p, o: -1, z: -1 }; });
  var tx = 0, ty = 0, cx = 0, cy = 0, lastMove = 0, last = 0, cur = null, cd = 0;
  function clamp(v) { return v < -1 ? -1 : v > 1 ? 1 : v; }
  function target(x, y) {
    var r = stage.getBoundingClientRect();
    tx = clamp((x - (r.left + r.width / 2)) / (window.innerWidth * 0.3));
    ty = clamp((y - (r.top + r.height * 0.4)) / (window.innerHeight * 0.26));
  }
  window.addEventListener("pointermove", function (e) { target(e.clientX, e.clientY); lastMove = performance.now(); });
  window.addEventListener("pointerleave", function () { tx = 0; ty = 0; });
  function put(it, o, z) {
    if (it.o !== o) { it.o = o; it.el.style.opacity = o; }
    if (it.z !== z) { it.z = z; it.el.style.zIndex = z; }
  }
  function frame(t) {
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    if (t - lastMove > 4000) { tx = Math.sin(t / 1000 * 0.45) * 0.55; ty = Math.sin(t / 1000 * 0.33) * 0.3; }
    var k = 1 - Math.exp(-dt * 12);
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    var y = cx * 0.97, p = cy * 0.9, a = null, b = null, da = 1e9, db = 1e9, n;
    for (n = 0; n < imgs.length; n++) {
      var it = imgs[n], d = Math.sqrt((it.y - y) * (it.y - y) + (it.p - p) * (it.p - p));
      if (d < da) { b = a; db = da; a = it; da = d; } else if (d < db) { b = it; db = d; }
    }
    if (cur && a !== cur) { var dc = Math.sqrt((cur.y - y) * (cur.y - y) + (cur.p - p) * (cur.p - p)); if (da > dc - 0.03) a = cur; }   /* hold the current pose until another is clearly closer: no flicker */
    cur = a;
    for (n = 0; n < imgs.length; n++) { var m = imgs[n]; if (m !== a) put(m, 0, 0); }
    put(a, 1, 1);
    fig.style.transformOrigin = "50% 80%";
    fig.style.transform = "translate(" + (cx * 12).toFixed(2) + "px," + (cy * 6).toFixed(2) + "px) rotate(" + (cx * 1.2).toFixed(2) + "deg)";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
} catch (err) { console.error('Hero: head-turn avatar', err); }

/* ===== Reveal text: words light up on scroll ===== */
try {
(function () {
  var box = document.getElementById("reveal"), words = box ? [].slice.call(box.querySelectorAll(".rv-text .w")) : [];
  if (!box || !words.length || !window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  /* the sentence starts blurred and faint; each word sharpens as you scroll */
  gsap.set(words, { filter: "blur(2.5px)", opacity: 0.45 });
  var tl = gsap.timeline({ scrollTrigger: { trigger: box, start: "top 72%", end: "bottom 42%", scrub: 0.6, invalidateOnRefresh: true } });
  tl.to(words, { filter: "blur(0px)", opacity: 1, ease: "none", stagger: 0.12, duration: 0.5 });
})();
} catch (err) { console.error('Reveal text: words light up on scroll', err); }

/* ===== Projects: pinned arc and industry doodles ===== */
try {
(function () {
  var work = document.getElementById("projects"), ring = document.getElementById("ring"), stage = document.getElementById("ringstage");
  if (!window.gsap || !window.ScrollTrigger || !ring) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  work.classList.add("slide-on");
  var projs = [].slice.call(ring.children), infosBox = document.getElementById("infos");
  var now = document.getElementById("rc-now"), bar = document.getElementById("rc-bar");

  /* placeholder page mockups until real screenshots are added (data-shots="a.jpg,b.jpg,..." on the card replaces them) */
  var PATHS = ["/about", "/schedule", "", "/gallery", "/contact"], KINDS = [1, 2, 0, 3, 4];
  function art(kind) {
    var s = '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="overflow:visible"><rect x="-300" y="-200" width="1400" height="900" fill="#111411"/><g fill="none" stroke="#79B34C" stroke-opacity=".4" stroke-width="2">',
        nav = '<rect x="60" y="30" width="70" height="14" rx="7" fill="#79B34C" stroke="none"/><path d="M520 37h60M610 37h60" stroke-width="5" stroke-linecap="round"/><rect x="700" y="22" width="46" height="30" rx="15"/>', i;
    s += nav;
    if (kind === 1) {
      s += '<circle cx="230" cy="270" r="130"/><circle cx="230" cy="270" r="96" fill="#79B34C" fill-opacity=".85" stroke="none"/><circle cx="230" cy="250" r="30" fill="#111411" stroke="none"/><path d="M180 330a50 40 0 0 1 100 0" fill="#111411" stroke="none"/>';
      s += '<rect x="440" y="170" width="260" height="22" rx="11" fill="#efe6cf" stroke="none"/><rect x="440" y="204" width="190" height="22" rx="11" fill="#efe6cf" stroke="none"/>';
      for (i = 0; i < 5; i++) s += '<rect x="440" y="' + (262 + i * 26) + '" width="' + (i % 2 ? 250 : 290) + '" height="9" rx="4.5" fill="#79B34C" fill-opacity=".35" stroke="none"/>';
      s += '<rect x="440" y="410" width="120" height="36" rx="18" fill="#79B34C" stroke="none"/>';
    } else if (kind === 2) {
      s += '<rect x="60" y="110" width="680" height="44" rx="10" fill="#79B34C" fill-opacity=".18"/>';
      for (i = 0; i < 5; i++) s += '<rect x="60" y="' + (170 + i * 58) + '" width="680" height="46" rx="10"/><rect x="82" y="' + (186 + i * 58) + '" width="90" height="14" rx="7" fill="#efe6cf" stroke="none"/><rect x="300" y="' + (186 + i * 58) + '" width="180" height="14" rx="7" fill="#79B34C" fill-opacity=".4" stroke="none"/><rect x="640" y="' + (180 + i * 58) + '" width="80" height="26" rx="13" fill="#79B34C" fill-opacity="' + (i % 2 ? .9 : .35) + '" stroke="none"/>';
    } else if (kind === 3) {
      var tiles = [[60, 100, 250, 190, .8], [326, 100, 200, 90, .3], [326, 202, 200, 88, .55], [542, 100, 198, 190, .25], [60, 306, 160, 150, .35], [236, 306, 250, 150, .7], [502, 306, 238, 150, .3]];
      tiles.forEach(function (r) { s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="12" fill="#79B34C" fill-opacity="' + r[4] + '"/>'; });
      s += '<circle cx="185" cy="195" r="34" fill="#111411" stroke="none"/>';
    } else if (kind === 4) {
      s += '<rect x="60" y="120" width="320" height="22" rx="11" fill="#efe6cf" stroke="none"/>';
      for (i = 0; i < 3; i++) s += '<rect x="60" y="' + (170 + i * 70) + '" width="320" height="50" rx="10"/>';
      s += '<rect x="60" y="390" width="150" height="42" rx="21" fill="#79B34C" stroke="none"/><rect x="430" y="120" width="310" height="320" rx="16"/><path d="M430 320c60-50 110 20 170-20s90-50 140-10M430 220c70 30 120-30 190-10s80 40 120 10" stroke-opacity=".3"/><circle cx="590" cy="270" r="14" fill="#79B34C" stroke="none"/>';
    }
    return s + '</g></svg>';
  }

  /* build the arc: every project gets several page shots */
  var slides = [], groups = [], shotsCount = [5, 5, 5, 5, 5, 5, 5, 5];
  projs.forEach(function (p, pi) {
    var m = p.querySelector(".c-meta"), url = p.getAttribute("data-url"), frame = p.querySelector(".frame"), custom = (p.getAttribute("data-shots") || "").split("|").filter(Boolean);
    if (url) { var u = document.createElement("div"); u.className = "url"; u.textContent = url.replace(/^https?:\/\//, ""); var d = m.querySelector(".c-desc"); d.parentNode.insertBefore(u, d); }
    infosBox.appendChild(m);
    var count = custom.length || shotsCount[pi] || 1, first = slides.length, host = url ? url.replace(/^https?:\/\//, "") : "";
    for (var k = 0; k < count; k++) {
      var sk = count === 5 ? [1, 2, 0, 3, 4][k] : k; /* page 0 (hero) sits in the centre frame */
      var el = document.createElement("div"); el.className = "card"; el.innerHTML = '<div class="inner"><div class="veil"></div></div>';
      var fr = frame.cloneNode(true); el.firstChild.appendChild(fr);
      if (custom.length) { fr.querySelector(".shot-in").innerHTML = '<img src="' + custom[sk] + '" alt="">'; }
      else if (count > 1 && KINDS[sk]) { fr.querySelector(".shot-in").innerHTML = art(KINDS[sk]); }
      if (count > 1 && !custom.length) fr.querySelector(".bar span").textContent = host + PATHS[sk % 5];
      slides.push({ el: el, p: pi, j: k, c: count }); ring.appendChild(el);
    }
    groups.push({ first: first, last: slides.length - 1 });
    ring.removeChild(p);
  });
  var cards = slides.map(function (s) { return s.el; }), N = cards.length, infos = [].slice.call(infosBox.children);

  var R = 800, step = 20, W = 300, H = 200;
  function layout() {
    W = cards[0].offsetWidth; H = cards[0].offsetHeight;
    R = Math.max(430, Math.min(900, window.innerWidth * 0.7));
    step = (W * 1.14 / R) * 180 / Math.PI;
    ring.style.height = H + "px";
    gsap.set(cards, { transformOrigin: "50% " + (H / 2 + R) + "px" });
  }
  /* industry doodles: one set per project, faded in and out with the arc */
  var ICONS = {
    spray: "M9 10h6v11H9z M10 10V6h4v4 M14 6h3l2-2 M18 8h2 M5 5v.01 M3 9v.01 M5 12v.01",
    bubble: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M8.5 9.5a4 4 0 0 1 3-2",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
    mop: "M14 3L9 14 M5 14h10l2 7H3z M7 17v4 M11 17v4",
    broom: "M15 3l-4 9 M7 12h8l3 9H5z M9 12l-1 9 M13 12l1 9",
    cap: "M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5 M22 9v6",
    book: "M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3z M21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z",
    pencil: "M4 20l1-4L16 5l3 3L8 19z M14 7l3 3",
    bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z",
    atom: "M12 12m-1.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0 M12 12m-10 0a10 4 0 1 0 20 0 10 4 0 1 0-20 0 M12 12m-10 0a10 4 60 1 0 20 0 10 4 60 1 0-20 0",
    cabinet: "M4 4h16v16H4z M12 4v16 M9 11v2 M15 11v2 M4 20v2 M20 20v2",
    tap: "M5 9h9a3 3 0 0 1 3 3v2 M5 9V6 M13 9V6 M3 6h4 M11 6h4 M17 17v.01 M17 20v.01",
    knife: "M4 20L18 6c1.5-1.5 3 0 2 1.5L9 20z M4 20l-1 1",
    pan: "M3 11a7 7 0 0 0 14 0z M17 11h5 M7 7c0-1.5 1-1.5 1-3 M11 7c0-1.5 1-1.5 1-3",
    ruler: "M3 15L15 3l6 6L9 21z M7 11l2 2 M10 8l2 2 M13 5l2 2",
    burger: "M4 10a8 5 0 0 1 16 0z M3 14h18 M4 17h16 M5 20h14a1 1 0 0 0 1-1v-2 M8 7v.01 M12 6v.01 M16 7v.01",
    fork: "M6 3v6a2 2 0 0 0 4 0V3 M8 3v18 M17 3c-2 2-2 6 0 8v10",
    chef: "M7 14v6h10v-6 M7 14a4 4 0 1 1 1.5-7.7 4 4 0 0 1 7 0A4 4 0 1 1 17 14 M7 17h10",
    cup: "M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z M17 10h2a2 2 0 0 1 0 4h-2 M8 3v2 M12 3v2",
    pizza: "M3 6c6-3 12-3 18 0l-9 15z M9 9v.01 M14 10v.01 M11 14v.01",
    dumbbell: "M6 7v10 M3 9v6 M18 7v10 M21 9v6 M6 12h12",
    glove: "M7 21V10a3 3 0 0 1 6 0v2h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3z M7 17h9",
    stopwatch: "M12 13m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M12 9v4l2.5 2 M10 2h4 M19 5l1.5 1.5",
    kettle: "M9 6a3 3 0 0 1 6 0 M12 6v2 M6 21a6.5 6.5 0 1 1 12 0z",
    pulse: "M3 12h4l2-6 4 12 2-6h6",
    tooth: "M7 3c-3 0-4.5 3-4 6 .5 3 2 4 2 8 0 3 1 4.5 2 4.5s1.5-4 3-4 2 4 3 4 2-1.5 2-4.5c0-4 1.5-5 2-8 .5-3-1-6-4-6-2 0-3 1-5 1S9 3 7 3z",
    brush: "M3 21L14 10 M14 10l3-3 3 3-3 3z M17 7l2-2",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
    paddle: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M15 15l6 6 M7 8v.01 M11 7v.01 M13 11v.01 M8 12v.01 M10 10v.01",
    ball: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M9 8v.01 M14 9v.01 M12 13v.01 M8 14v.01 M16 14v.01",
    trophy: "M8 4h8v5a4 4 0 0 1-8 0z M8 6H5v2a3 3 0 0 0 3 3 M16 6h3v2a3 3 0 0 1-3 3 M12 13v4 M9 20h6",
    cart: "M3 4h3l2 11h10l2-8H7 M9 20v.01 M17 20v.01",
    leaf: "M5 19C5 9 11 4 20 4c0 9-5 15-15 15z M5 19c3-5 6-8 10-10",
    tag: "M3 12V4h8l10 10-8 8z M7.5 8v.01",
    bag: "M5 8h14l-1 12H6z M9 8a3 3 0 0 1 6 0"
  };
  /* same order as the projects: Fight Lab, West Coast, Shian Pi, LT, Scrubs, Big Booleys, Radiant, Smile */
  var DECO = [
    ["dumbbell", "glove", "stopwatch", "kettle", "pulse", "dumbbell", "stopwatch", "glove", "kettle", "pulse", "dumbbell"],
    ["paddle", "ball", "trophy", "paddle", "ball", "trophy", "paddle", "ball", "trophy", "paddle", "ball"],
    ["cart", "cup", "leaf", "tag", "bag", "leaf", "cup", "cart", "tag", "bag", "leaf"],
    ["cabinet", "tap", "knife", "pan", "ruler", "cabinet", "tap", "knife", "pan", "ruler", "cabinet"],
    ["spray", "bubble", "sparkle", "mop", "broom", "bubble", "spray", "sparkle", "mop", "broom", "bubble"],
    ["burger", "fork", "chef", "cup", "pizza", "burger", "fork", "chef", "cup", "pizza", "burger"],
    ["cap", "book", "pencil", "bulb", "atom", "book", "cap", "pencil", "bulb", "atom", "book"],
    ["tooth", "brush", "shield", "sparkle", "tooth", "brush", "shield", "sparkle", "tooth", "brush", "shield"]
  ];
  var POS = [[6, 14, 58, -12], [19, 26, 40, 10], [9, 46, 48, 8], [5, 68, 38, -8], [20, 82, 54, 14], [35, 10, 34, -6], [66, 9, 40, 8], [82, 24, 54, -10], [93, 47, 40, 12], [88, 71, 58, -6], [76, 85, 40, 10]];
  var decoBox = document.getElementById("pdeco"), decos = [];
  if (decoBox) {
    var NS = "http://www.w3.org/2000/svg";
    DECO.forEach(function (list) {
      var set = document.createElement("div"); set.className = "dset";
      list.forEach(function (name, k) {
        var P = POS[k], sv = document.createElementNS(NS, "svg");
        sv.setAttribute("viewBox", "0 0 24 24");
        sv.style.cssText = "--x:" + P[0] + "%;--y:" + P[1] + "%;--s:" + P[2] + ";--r:" + P[3] + "deg";
        (ICONS[name] || "").split(" M").forEach(function (d, q) { var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", (q ? "M" : "") + d); sv.appendChild(pa); });
        set.appendChild(sv);
      });
      decoBox.appendChild(set); decos.push(set);
    });
    var kk = Math.max(0.55, Math.min(1.1, window.innerWidth / 1440)); decoBox.style.setProperty("--k", kk.toFixed(2));
    window.addEventListener("resize", function () { decoBox.style.setProperty("--k", Math.max(0.55, Math.min(1.1, window.innerWidth / 1440)).toFixed(2)); });
  }
  function render(pos) {
    decos.forEach(function (d, q) { var off = pos - q, o = Math.max(0, 1 - Math.abs(off) * 1.7); gsap.set(d, { opacity: o, y: off * -36, visibility: o > 0.01 ? "visible" : "hidden" }); });
    cards.forEach(function (c, i) {
      var s = slides[i], goff = pos - s.p, ga = Math.abs(goff), loc = s.j - (s.c - 1) / 2, la = Math.abs(loc), mid = Math.max(0, 1 - la / 2.2);
      gsap.set(c.firstChild, { scale: la <= 1 ? 1.3 - 0.48 * la : 0.82 - 0.12 * (la - 1) });
      gsap.set(c, { rotation: loc * step + goff * 88, opacity: Math.max(0, Math.min(1, 1.15 - ga * 1.6)) * 1, zIndex: 10 - Math.round(la * 2) });
      gsap.set(c.querySelector(".veil"), { opacity: 0 });
    });
    var act = 0;
    infos.forEach(function (m, q) {
      var off = pos - q, a = Math.abs(off), o = Math.max(0, 1 - a * 2.2);
      if (o > 0.5) act = q;
      gsap.set(m, { opacity: o, y: off * 26, pointerEvents: o > 0.6 ? "auto" : "none", visibility: o > 0.01 ? "visible" : "hidden" });
    });
    if (now) now.textContent = "0" + (act + 1);
    if (bar) gsap.set(bar, { scaleX: groups.length > 1 ? pos / (groups.length - 1) : 1 });
  }
  layout(); render(0);
  ScrollTrigger.addEventListener("refreshInit", function () { layout(); });
  var state = { p: 0 };
  gsap.to(state, {
    p: groups.length - 1, ease: "none", onUpdate: function () { render(state.p); },
    scrollTrigger: {
      trigger: stage, start: "top top", end: function () { return "+=" + Math.round((groups.length - 1) * window.innerHeight * 1.1); },
      pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      snap: { snapTo: 1 / (groups.length - 1), duration: { min: 0.35, max: 0.9 }, ease: "power2.inOut" }
    }
  });

  gsap.from(".work-title .ln span", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.14, scrollTrigger: { trigger: ".work-head", start: "top 82%", once: true } });
  gsap.from(".work-note", { y: 24, opacity: 0, duration: 1, delay: .3, ease: "power3.out", scrollTrigger: { trigger: ".work-head", start: "top 82%", once: true } });
  gsap.fromTo(".work-ghost", { xPercent: 4 }, { xPercent: -42, ease: "none", scrollTrigger: { trigger: ".work", start: "top bottom", end: "bottom top", scrub: 0.6 } });


  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
} catch (err) { console.error('Projects: pinned arc and industry doodles', err); }

/* ===== Clients: reviews wheel ===== */
try {
(function () {
  var sec = document.getElementById("clients"), pin = document.getElementById("clpin"), ring = document.getElementById("rvring"); if (!sec || !pin || !ring) return;
  var G = window.gsap, ST = window.ScrollTrigger, stage = document.getElementById("rvstage"), me = document.getElementById("rvme");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!G || !ST || reduce) { sec.classList.add("static"); return; }
  var base = [].slice.call(ring.querySelectorAll(".rv-card")), n = base.length, M = n * 2, STEP = 30, PER = M * STEP, TRAVEL = (n - 1) * STEP;
  var C = 2 * Math.PI * 26, items = [];
  var cap = document.createElement("div"); cap.className = "rvcap"; cap.innerHTML = "<b>Tanvir Ahmed</b><span>Senior WordPress developer at Techcilo. 50+ sites built, mostly for Australian businesses.</span>"; stage.appendChild(cap);
  /* two wheels, one each side: every slot is a review, the second half of each wheel repeats the first */
  [0, 1].forEach(function (w) {
    for (var k = 0; k < M; k++) {
      var r = (k + (w ? Math.ceil(n / 2) : 0)) % n, el;
      if (w === 0 && k < n) el = base[k];
      else { el = base[r].cloneNode(true); el.setAttribute("aria-hidden", "true"); ring.appendChild(el); }
      items.push({ el: el, w: w, k: k });
    }
  });
  var pg = document.createElement("div"); pg.className = "rvpg"; pg.setAttribute("aria-hidden", "true");
  pg.innerHTML = '<div class="rvpg-ring"><svg viewBox="0 0 64 64"><defs><linearGradient id="spg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8de3a"/><stop offset=".55" stop-color="#4aa02b"/><stop offset="1" stop-color="#2db384"/></linearGradient></defs><circle class="pg-bg" cx="32" cy="32" r="26"/><circle class="pg-fg" cx="32" cy="32" r="26" transform="rotate(-90 32 32)"/></svg><b class="pg-n">0</b></div><span class="pg-l">Scroll to turn</span>';
  stage.appendChild(pg);
  var fg = pg.querySelector(".pg-fg"), num = pg.querySelector(".pg-n");
  fg.style.strokeDasharray = C.toFixed(2);
  var W = 0, H = 0, cw = 0, Rw = 0, xcL = 0, xcR = 0, yc = 0, rot = 0, p = 0;
  function layout() {
    W = stage.clientWidth; H = stage.clientHeight;
    var nar = W < 700; cw = Math.max(88, Math.min(W * (nar ? .3 : W < 1000 ? .2 : .15), H * .235, 210));
    stage.style.setProperty("--cw", cw + "px");
    Rw = H * .72; yc = H * .42;
    var chh = base[0].offsetHeight || cw * 1.4;
    STEP = Math.max(32, Math.min(56, chh * 1.4 / Rw * 180 / Math.PI)); PER = M * STEP; TRAVEL = (n - 1) * STEP;
    var short = window.innerHeight < 480; stage.classList.toggle("short", short);
    var ph = Math.max(short ? 110 : 150, Math.min(H * (short ? .8 : nar ? .58 : .92), H * .955 - (short ? 46 : nar ? 138 : 122))), pw = ph * 700 / 1254, d = Math.max(pw / 2 + cw / 2 + Math.max(nar ? 2 : 16, W * .018), nar ? 0 : W * .2);
    if (nar) d = Math.min(d, W / 2 - cw / 2 - 4); xcL = W / 2 - d - Rw; xcR = W / 2 + d + Rw; yc = Math.min(yc, H * .03 + ph / 2);
    me.style.cssText = "position:absolute;left:" + (W / 2) + "px;top:" + yc + "px;width:" + pw + "px;height:" + ph + "px;transform:translate(-50%,-50%);";
    cap.style.top = (yc + ph / 2 + 2) + "px"; pg.style.top = (yc + ph / 2 + 2 + (nar ? 76 : 66)) + "px";
    render();
  }
  function render() {
    rot = p * TRAVEL;
    items.forEach(function (it) {
      var a = it.k * STEP - rot; a = ((a + PER / 2) % PER + PER) % PER - PER / 2;
      var rad = a * Math.PI / 180, aa = Math.abs(a), o = aa <= 40 ? 1 : Math.max(0, 1 - (aa - 40) / 36);
      var x = it.w ? xcR - Rw * Math.cos(rad) : xcL + Rw * Math.cos(rad), y = yc + Rw * Math.sin(rad), t = (it.w ? -a : a) * .5, sc = 1 - aa / 700;
      var s = it.el.style;
      s.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + t.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ") translate(-50%,-50%)";
      s.opacity = o.toFixed(3); var bl = Math.min(4.5, Math.max(0, (aa - 3) / STEP * 3.4)); s.filter = bl < .15 ? "none" : "blur(" + bl.toFixed(2) + "px)"; s.visibility = o < .01 ? "hidden" : "visible"; s.zIndex = 100 - Math.round(aa);
    });
    fg.style.strokeDashoffset = (C * (1 - p)).toFixed(2); num.textContent = Math.round(p * 100);
  }
  layout();
  ST.addEventListener("refreshInit", layout);
  window.addEventListener("resize", layout);
  var proxy = { p: 0 };
  G.timeline({ scrollTrigger: { trigger: pin, start: "top top", end: function () { return "+=" + Math.round(n * window.innerHeight * .75); }, pin: true, scrub: 1.4, anticipatePin: 1, invalidateOnRefresh: true } })
    .to(proxy, { p: 1, ease: "none", onUpdate: function () { p = proxy.p; render(); } });
  G.from(".cl-top", { y: 36, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sec, start: "top 80%", once: true } });
})();
} catch (err) { console.error('Clients: reviews wheel', err); }

/* ===== Lets talk: contact form ===== */
try {
(function () {
  var sec = document.getElementById("talk"); if (!sec) return;
  var btn = document.getElementById("tsend");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G = window.gsap, ST = window.ScrollTrigger, fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var anim = !!(G && ST && !reduce);
  if (!anim) { var pp = document.getElementById("pop"); if (pp) { pp.style.transform = "none"; } return; }
  G.registerPlugin(ST);
  /* --- title letters --- */
  var chars = [];
  [].forEach.call(sec.querySelectorAll(".talk-title .tw"), function (w) {
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var fr = document.createDocumentFragment();
          c.textContent.split("").forEach(function (ch) { var s = document.createElement("span"); s.className = "ch"; s.setAttribute("aria-hidden", "true"); s.textContent = ch; fr.appendChild(s); chars.push(s); });
          n.replaceChild(fr, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(w);
  });
  G.set(chars, { yPercent: 110, opacity: 0, rotationX: -85, transformOrigin: "50% 100%" });
  ST.create({ trigger: ".talk-title", start: "top 85%", once: true, onEnter: function () {
    G.to(chars, { yPercent: 0, opacity: 1, rotationX: 0, duration: 1.1, ease: "expo.out", stagger: .06 });
  } });
  if (fine) {
    var qy = chars.map(function (c) { return G.quickTo(c, "y", { duration: .6, ease: "power3" }); });
    var qr = chars.map(function (c) { return G.quickTo(c, "rotation", { duration: .6, ease: "power3" }); });
    var qs = chars.map(function (c) { return G.quickTo(c, "scale", { duration: .6, ease: "power3" }); });
    var title = sec.querySelector(".talk-title");
    title.addEventListener("pointermove", function (e) {
      chars.forEach(function (c, i) {
        var r = c.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), k = Math.max(0, 1 - Math.hypot(dx, dy) / 200);
        qy[i](-k * 26); qr[i](k * (dx < 0 ? 7 : -7)); qs[i](1 + k * .16);
      });
    });
    title.addEventListener("pointerleave", function () { chars.forEach(function (c, i) { qy[i](0); qr[i](0); qs[i](1); }); });
    /* magnetic email button */
    if (btn) {
      var bx = G.quickTo(btn, "x", { duration: .5, ease: "power3" }), by = G.quickTo(btn, "y", { duration: .5, ease: "power3" });
      sec.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
        if (d < 110) { bx(dx * .3); by(dy * .4); } else { bx(0); by(0); }
      });
      sec.addEventListener("pointerleave", function () { bx(0); by(0); });
    }
  }
  /* --- 3D desk scene + popup --- */
  var scene = document.getElementById("scene"), pop = document.getElementById("pop"), ping = document.getElementById("ping");
  var msgs = [].slice.call(pop.querySelectorAll(".sm")), av = null, vis = false, dv = document.getElementById("deskv");
  pop.classList.add("live");
  function monXY() { return { x: scene.clientWidth * .72, y: scene.clientHeight * (parseFloat(getComputedStyle(scene).getPropertyValue("--py")) || .61) }; }
  function place() { var m = monXY(); G.set(ping, { x: m.x, y: m.y }); return m; }
  window.addEventListener("resize", place);
  G.to(pop.querySelectorAll(".dots i"), { y: "-35%", duration: .36, stagger: .12, repeat: -1, yoyo: true, ease: "sine.inOut" });
  G.set(pop, { scale: 0, opacity: 0 });
  /* --- sound (Web Audio, plays automatically once the visitor has interacted with the page) --- */
  var AC = window.AudioContext || window.webkitAudioContext;
  var actx = null, master = null, wantOn = true, typeT = 0, nbuf = null;
  function playing() { return wantOn && !!actx && actx.state === "running"; }
  function sndInit() {
    if (actx || !AC) return !!actx;
    try {
      actx = new AC(); master = actx.createGain(); master.gain.value = .55; master.connect(actx.destination);
      nbuf = actx.createBuffer(1, Math.floor(actx.sampleRate * .08), actx.sampleRate);
      var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      actx.addEventListener("statechange", function () { ui(); if (playing()) typeLoop(); });
    } catch (e) { actx = null; }
    return !!actx;
  }
  function ui() {}
  /* browsers only allow audio after the visitor has interacted with the page once; any tap, click or key press counts */
  function unlock() {
    if (!wantOn || !sndInit()) return;
    if (actx.state === "suspended") { var r = actx.resume(); if (r && r.catch) r.catch(function () {}); }
    ui(); if (playing() && vis) typeLoop();
  }
  ["pointerdown", "touchend", "keydown", "click"].forEach(function (ev) { window.addEventListener(ev, function () { if (wantOn) unlock(); }, { passive: true }); });
  function tone(f, t0, dur, vol, type) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .02);
  }
  function key(big) {
    if (!playing()) return;
    var t = actx.currentTime, n = actx.createBufferSource(), bp = actx.createBiquadFilter(), g = actx.createGain();
    n.buffer = nbuf; bp.type = "bandpass"; bp.frequency.value = 1800 + Math.random() * 2600; bp.Q.value = 1.1;
    var v = (big ? .5 : .3) * (.7 + Math.random() * .5);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .035);
    n.connect(bp); bp.connect(g); g.connect(master); n.start(t, Math.random() * .03, .05);
    var o = actx.createOscillator(), og = actx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(190 + Math.random() * 60, t); o.frequency.exponentialRampToValueAtTime(90, t + .04);
    og.gain.setValueAtTime(big ? .22 : .12, t); og.gain.exponentialRampToValueAtTime(0.0001, t + .05);
    o.connect(og); og.connect(master); o.start(t); o.stop(t + .06);
  }
  function typeLoop() {
    clearTimeout(typeT);
    if (!playing() || !vis || !dv || dv.paused) return;
    key(Math.random() < .12);
    var r = Math.random(), wait = r < .08 ? 260 + Math.random() * 300 : 70 + Math.random() * 90;
    typeT = setTimeout(typeLoop, wait);
  }
  function chime(mine) {
    if (!playing()) return;
    var t = actx.currentTime;
    if (mine) { tone(520, t, .12, .12, "triangle"); tone(780, t + .06, .14, .09, "triangle"); }
    else { tone(880, t, .5, .2, "sine"); tone(1318.5, t + .13, .7, .17, "sine"); tone(1760, t + .13, .5, .05, "sine"); }
  }
  if (dv) { dv.addEventListener("play", typeLoop); dv.addEventListener("pause", function () { clearTimeout(typeT); }); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) { clearTimeout(typeT); if (actx && actx.state === "running") actx.suspend(); } else if (wantOn && actx) { actx.resume(); typeLoop(); } });
  var ctl = G.timeline({ paused: true, repeat: -1, repeatDelay: 1 });
  ctl.set(msgs, { display: "none", opacity: 0 }, 0).add(function () { var pv = document.getElementById("psprev"); if (pv) pv.textContent = "Typing\u2026"; msgs.forEach(function (m) { m.classList.remove("typing"); }); var m = place(); G.set(pop, { transformOrigin: (m.x - pop.offsetLeft) + "px " + (m.y - pop.offsetTop) + "px" }); }, 0);
  ctl.to({}, { duration: .8 });
  ctl.add(function () { chime(false); }, ">-.2");
  ctl.fromTo(ping.children, { scale: .3, opacity: .9 }, { scale: 2.4, opacity: 0, duration: 1.1, ease: "power2.out", stagger: .35 }, ">");
  ctl.fromTo(pop, { scale: .08, opacity: 0, y: 24 }, { scale: 1, opacity: 1, y: 0, duration: .75, ease: "back.out(1.5)" }, "<+.55");
  msgs.forEach(function (m, i) {
    var mine = m.classList.contains("me");
    ctl.set(m, { display: "block" }, i ? ">+.5" : ">+.5").add(function () { m.classList.add("typing"); })
       .fromTo(m, { opacity: 0, y: 12, scale: .85, transformOrigin: mine ? "100% 100%" : "0% 100%" }, { opacity: 1, y: 0, scale: 1, duration: .45, ease: "back.out(2)" })
       .add(function () { chime(mine); m.classList.remove("typing"); var pv = document.getElementById("psprev"); if (pv) pv.textContent = m.querySelector(".tx").textContent; }, ">+" + (mine ? .55 : .85))
       .fromTo(m, { scale: .95 }, { scale: 1, duration: .4, ease: "back.out(3)" });
  });
  ctl.to({}, { duration: 2.4 });
  ctl.to(pop, { scale: .08, opacity: 0, y: 24, duration: .55, ease: "power2.in" });
  ST.create({ trigger: scene, start: "top 85%", end: "bottom 5%", onToggle: function (s) { vis = s.isActive; if (s.isActive) { ctl.play(); if (dv && dv.paused) { var pr = dv.play(); if (pr && pr.catch) pr.catch(function () {}); } } else { ctl.pause(); if (dv) dv.pause(); clearTimeout(typeT); } } });
})();
} catch (err) { console.error('Lets talk: contact form', err); }

/* ===== Skills: bubble physics (Matter.js) ===== */
try {
(function () {
  var box = document.getElementById("bubbles");
  if (!box || !window.gsap || !window.Matter) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var M = Matter, Engine = M.Engine, Bodies = M.Bodies, Body = M.Body, Composite = M.Composite;
  var els = [].slice.call(box.querySelectorAll(".bub")), items = [], walls = [], W = 0, H = 0, sc = 1;
  var mx = -999, my = -999, pmx = 0, pmy = 0, mvx = 0, mvy = 0, active = false, visible = false, started = false;
  var engine = Engine.create(); engine.gravity.y = 1.1;
  box.classList.add("phys");
  W = box.clientWidth; H = box.clientHeight; sc = Math.max(0.55, Math.min(1, W / 1100));

  var SIDES = { hex: 6, tri: 3, dia: 4, pent: 5, oct: 8 };
  function poly(n) {
    var th = Math.PI * 2 / n, off = th / 2, pts = [], i;
    for (i = 0; i < n; i++) pts.push((50 + 50 * Math.cos(off + i * th)).toFixed(2) + "% " + (50 + 50 * Math.sin(off + i * th)).toFixed(2) + "%");
    return "polygon(" + pts.join(",") + ")";
  }
  els.forEach(function (el) {
    var shape = el.getAttribute("data-shape"), s = (parseFloat(el.getAttribute("data-d")) || 110) * sc, w, h, body, m, tx = 0;
    var opt = { restitution: 0.38, friction: 0.12, frictionStatic: 0.4, frictionAir: 0.012, density: 0.0015 };
    el.style.setProperty("--br", "0"); 
    if (shape === "circle") { w = h = s; body = Bodies.circle(0, 0, s / 2, opt); el.style.setProperty("--br", "50%"); }
    else if (shape === "rsq") { w = h = s * 0.92; body = Bodies.rectangle(0, 0, w, h, Object.assign({ chamfer: { radius: w * 0.28 } }, opt)); el.style.setProperty("--br", (w * 0.28) + "px"); }
    else if (shape === "pill") { w = s * 1.3; h = s * 0.66; body = Bodies.rectangle(0, 0, w, h, Object.assign({ chamfer: { radius: h / 2 - 1 } }, opt)); el.style.setProperty("--br", (h / 2) + "px"); }
    else { var n = SIDES[shape] || 6, r = s * (n === 3 ? 0.68 : n === 4 ? 0.64 : 0.58); w = h = r * 2; body = Bodies.polygon(0, 0, n, r, opt); el.style.setProperty("--cp", poly(n)); tx = n === 3 ? 11 : 0; m = n === 3 ? r * 1.15 : r * 1.5; }
    if (!m) m = Math.min(w, h);
    el.style.setProperty("--w", w.toFixed(1)); el.style.setProperty("--h", h.toFixed(1)); el.style.setProperty("--m", m.toFixed(1)); el.style.setProperty("--tx", tx);
    el.innerHTML = '<i class="in"></i><div class="tx">' + el.innerHTML + "</div>";
    items.push({ el: el, body: body, w: w, h: h,
      sx: gsap.quickSetter(el, "x", "px"), sy: gsap.quickSetter(el, "y", "px"), sr: gsap.quickSetter(el, "rotation", "deg") });
  });

  function buildWalls() {
    walls.forEach(function (b) { Composite.remove(engine.world, b); });
    var t = 400;
    walls = [
      Bodies.rectangle(W / 2, H + t / 2, W + t * 2, t, { isStatic: true, friction: 0.3 }),
      Bodies.rectangle(-t / 2, H / 2 - 600, t, H + 1400, { isStatic: true }),
      Bodies.rectangle(W + t / 2, H / 2 - 600, t, H + 1400, { isStatic: true }),
      Bodies.rectangle(W / 2, -900, W + t * 2, t, { isStatic: true })
    ];
    Composite.add(engine.world, walls);
  }
  buildWalls();

  function render() {
    items.forEach(function (it) {
      var p = it.body.position;
      it.sx(p.x - it.w / 2); it.sy(p.y - it.h / 2); it.sr(it.body.angle * 180 / Math.PI);
    });
  }
  function start() {
    if (started) return; started = true;
    items.forEach(function (it, i) {
      Body.setPosition(it.body, { x: it.w / 2 + Math.random() * Math.max(1, W - it.w), y: -200 - i * 90 });
      Body.setAngle(it.body, Math.random() * 6.28);
      Body.setVelocity(it.body, { x: (Math.random() - .5) * 4, y: 2 });
      Body.setAngularVelocity(it.body, (Math.random() - .5) * 0.2);
      Composite.add(engine.world, it.body);
      it.el.style.opacity = 1;
    });
    render();
  }

  function pos(e) { var r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  box.addEventListener("pointermove", function (e) { var p = pos(e); mx = p[0]; my = p[1]; active = true; });
  box.addEventListener("pointerleave", function () { active = false; mx = my = -999; });
  box.addEventListener("pointerdown", function (e) {
    var p = pos(e);
    items.forEach(function (it) {
      var dx = it.body.position.x - p[0], dy = it.body.position.y - p[1], d = Math.hypot(dx, dy) || 1;
      if (d < 260) { var k = (1 - d / 260) * 0.09 * it.body.mass; Body.applyForce(it.body, it.body.position, { x: dx / d * k, y: dy / d * k - k * 0.6 }); }
    });
  });
  function onResize() {
    W = box.clientWidth; H = box.clientHeight; buildWalls();
    items.forEach(function (it) { var p = it.body.position; if (started && (p.x > W - 4 || p.x < 4)) Body.setPosition(it.body, { x: Math.min(W - it.w / 2, Math.max(it.w / 2, p.x)), y: Math.min(p.y, H - it.h) }); });
  }
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(box); else window.addEventListener("resize", onResize);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }, { threshold: 0.3 }).observe(box); else { visible = true; start(); }

  gsap.ticker.add(function (time, dtms) {
    if (!visible || !started) return;
    if (active) {
      mvx = mx - pmx; mvy = my - pmy;
      items.forEach(function (it) {
        var b = it.body, dx = b.position.x - mx, dy = b.position.y - my, d = Math.hypot(dx, dy) || 1, R = Math.max(it.w, it.h) / 2 + 130;
        if (d < R) {
          var k = Math.pow(1 - d / R, 2), f = b.mass;
          Body.applyForce(b, b.position, { x: dx / d * k * 0.0065 * f + mvx * k * 0.00045 * f, y: dy / d * k * 0.0065 * f + mvy * k * 0.00045 * f - k * 0.002 * f });
        }
      });
    } else { mvx = mvy = 0; }
    pmx = mx; pmy = my;
    Engine.update(engine, Math.min(dtms || 16.667, 33.4));
    render();
  });

  if (window.ScrollTrigger) {
    gsap.from(".stack-title .ln span", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.14, scrollTrigger: { trigger: ".stack-head", start: "top 85%", once: true } });
    gsap.from(".stack-note", { y: 24, opacity: 0, duration: 1, delay: .3, ease: "power3.out", scrollTrigger: { trigger: ".stack-head", start: "top 85%", once: true } });
  }
})();
} catch (err) { console.error('Skills: bubble physics (Matter.js)', err); }

/* ===== Clients: logo globe ===== */
try {
(function () {
  var wrap = document.getElementById("ccwrap"), world = document.getElementById("ccworld");
  if (!wrap || !world) return;
  var TILT = 0, R0 = 560, R = 560, LATS = [17, 0, -17], PER = 34, AUTO = 0.025, K = 1;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* one row per industry; every client logo appears once, all cards are the same size */
  var CW = 150, CH = 100;
  var ROWS = [[["AJAX Cleaning","assets/images/logos/ajax-cleaning.webp",0,""],["All2All","assets/images/logos/all2all.webp",0,""],["Big Boater","assets/images/logos/big-boater.webp",0,""],["CMC Janitorial","assets/images/logos/cmc-janitorial.webp",1,""],["Cleaning Leads Point","assets/images/logos/cleaning-leads-point.webp",0,""],["Clear Site","assets/images/logos/clear-site.webp",1,""],["EP Solar Clean","assets/images/logos/ep-solar-clean.webp",0,""],["GYM Cleaning","assets/images/logos/gym-cleaning.webp",0,""],["Harmony Clean","assets/images/logos/harmony-clean.webp",0,""],["Magic Touch logo","assets/images/logos/magic-touch-logo.webp",0,""],["Melbclean","assets/images/logos/melbclean.webp",1,""],["Office Clean","assets/images/logos/office-clean.webp",0,""],["Scrubs Commercial Cleaning","assets/images/logos/scrubs-commercial-cleaning.webp",0,"https://scrubscommercialcleaning.com.au/"],["Shine up","assets/images/logos/shine-up.webp",0,""],["Shiny & Crystal","assets/images/logos/shiny-crystal.webp",0,""],["Sportless Cleaning Services","assets/images/logos/sportless-cleaning-services.webp",0,""],["WDC","assets/images/logos/wdc.webp",0,""]],[["Across The Board woodworking","assets/images/logos/across-the-board-woodworking.webp",0,""],["Adelaide Kitchen","assets/images/logos/adelaide-kitchen.webp",0,""],["Bella Marble","assets/images/logos/bella-marble.webp",0,""],["Image Interiors","assets/images/logos/image-interiors.webp",0,""],["Kitchen Cabinet Specialist","assets/images/logos/kitchen-cabinet-specialist.webp",0,""],["LT Installations","assets/images/logos/lt-installations.webp",0,"https://ltinstallations.com.au/"],["Melbroune Rooring","assets/images/logos/melbroune-rooring.webp",0,""],["Onspaces","assets/images/logos/onspaces.webp",0,""],["Panache Kitchens","assets/images/logos/panache-kitchens.webp",1,""],["Premier Office Design","assets/images/logos/premier-office-design.webp",1,""],["TrandStyleKitchen","assets/images/logos/trandstylekitchen.webp",1,""],["VIZI Design","assets/images/logos/vizi-design.webp",0,""]],[["The Fight Lab","assets/images/logos/the-fight-lab.webp",0,"https://thefightlab.com.au/"],["Boom Fitness","assets/images/logos/boom-fitness.webp",1,""],["Cherokeemtnfit","assets/images/logos/cherokeemtnfit.webp",0,""],["Fit4All","assets/images/logos/fit4all.webp",0,""],["Mandi Fitness","assets/images/logos/mandi-fitness.webp",1,""],["Relentless","assets/images/logos/relentless.webp",1,""],["Spectrum","assets/images/logos/spectrum.webp",1,""],["The Fit Stop","assets/images/logos/the-fit-stop.webp",0,""],["XFC","assets/images/logos/xfc.webp",0,""],["Central Pick","assets/images/logos/central-pick.webp",0,""],["ClubAuburn Logocolour 1 3","assets/images/logos/clubauburn-logocolour-1-3.webp",0,""],["Melbroune Pickle Club","assets/images/logos/melbroune-pickle-club.webp",0,""],["Perth Pickle Ball","assets/images/logos/perth-pickle-ball.webp",0,""],["West Coast Pickleball Club","assets/images/logos/west-coast-pickleball-club.webp",0,"https://westcoastpickleballclub.com.au/"]],[["Big Booley's","assets/images/logos/big-booley-s.webp",0,"https://bigbooleys.com.au/"],["Executive Bites","assets/images/logos/executive-bites.webp",0,""],["Kanishabakes","assets/images/logos/kanishabakes.webp",0,""],["Mostyn Honey","assets/images/logos/mostyn-honey.webp",0,""],["Shian Pin Tea","assets/images/logos/shian-pin-tea.webp",0,"https://shianpiintea.com.au/"],["English Lessons Online","assets/images/logos/english-lessons-online.webp",0,""],["Radiant Heights","assets/images/logos/radiant-heights.webp",0,"https://radiantheights.com.au/"],["Melaninangels","assets/images/logos/melaninangels.webp",0,""],["Mediumblue FAFM","assets/images/logos/mediumblue-fafm.webp",0,""],["Business","assets/images/logos/business.webp",0,""],["Heal Smart","assets/images/logos/heal-smart.webp",1,""],["Heli Fly","assets/images/logos/heli-fly.webp",0,""],["Instafit Clothing","assets/images/logos/instafit-clothing.webp",0,""],["The Quiet Shift","assets/images/logos/the-quiet-shift.webp",0,""],["Traces","assets/images/logos/traces.webp",0,""],["Meurer","assets/images/logos/meurer.webp",0,""]],[["Smile Dental Lab","assets/images/logos/smile-dental-lab.webp",0,"https://smiledentallab.net/"],["2s Dental Laboratory","assets/images/logos/2s-dental-laboratory.webp",0,""],["Belladente Dental Laboratory","assets/images/logos/belladente-dental-laboratory.webp",0,""],["ELK Dental Lab","assets/images/logos/elk-dental-lab.webp",0,""],["Studiyo 32 optimized","assets/images/logos/studiyo-32-optimized.webp",1,""],["ABS Solar","assets/images/logos/abs-solar.webp",1,""],["Solar Leads","assets/images/logos/solar-leads.webp",0,""],["Color logo no background 1 2048x1114","assets/images/logos/color-logo-no-background-1-2048x1114.webp",0,""],["JA Electrical","assets/images/logos/ja-electrical.webp",0,""],["TSSC","assets/images/logos/tssc.webp",0,""],["Tick Right","assets/images/logos/tick-right.webp",0,""],["ChrisaKenny","assets/images/logos/chrisakenny.webp",0,""],["vendsmart logo jacksonville vending","assets/images/logos/vendsmart-logo-jacksonville-vending.webp",0,""]]];
  ROWS = (function (a) { var f = [].concat.apply([], a), o = [[], [], []]; f.forEach(function (x, k) { o[Math.min(2, Math.floor(k / 24))].push(x); }); return o; })(ROWS);
  var items = [];
  function build() {
  world.innerHTML = ""; items.length = 0;
  LATS.forEach(function (lat, r) {
    var row = ROWS[r] || [], n = row.length;
    for (var i = 0; i < n; i++) {
      var d = row[i], lon = i * (360 / n) + (r % 2 ? 180 / n : 0);
      var a = document.createElement("a"); a.className = "cc-item";
      a.setAttribute("aria-label", d[0] + " logo");
      if (d[3]) { a.href = d[3]; a.target = "_blank"; a.rel = "noopener"; } else { a.href = "#"; a.setAttribute("data-ph", "1"); }
      a.innerHTML = '<span class="cc-card lg' + (d[2] ? ' dk' : '') + '"><img src="' + d[1] + '" alt="' + d[0] + ' logo" draggable="false"></span>';
      a._lon = lon; a._lat = lat;
      a._d = [d[0], CW, CH];
      a.style.width = Math.round(CW * K) + "px"; a.style.height = Math.round(CH * K) + "px";
      world.appendChild(a); items.push({ el: a, lon: lon, lat: lat, push: false, sh: 0 });
    }
  });
  }
  build();
  var sc = 1;
  var stageEl = document.getElementById("ccstage");
  function fit() {
    sc = Math.max(.6, Math.min(wrap.clientWidth * 1.45 / 1000, (window.innerHeight * 0.66) / 650, 1.8));
    R = Math.max(R0 * sc, wrap.clientWidth * 0.5); wrap.style.setProperty("--sc", sc.toFixed(3)); wrap.style.setProperty("--cz", (sc * 1.3).toFixed(3)); stageEl.style.perspective = (R * 1.04) + "px";
    /* same-size cards; row spacing follows the card height so all 5 rows fit inside the globe */
    var cw = Math.min(CW * sc * 1.3, 2 * Math.PI * R / 24 * 0.94), ch = cw * CH / CW;
    var gap = ch * 1.85, rowDeg = Math.asin(Math.min(0.9, gap / R)) * 180 / Math.PI;
    var H = Math.round((LATS.length - 1) * gap + ch + 190);
    wrap.style.setProperty("height", H + "px", "important");
    stageEl.style.setProperty("top", Math.round((H - 620 * sc) / 2) + "px", "important");
    for (var q = 0; q < items.length; q++) {
      var e = items[q].el;
      e.style.width = Math.round(cw) + "px"; e.style.height = Math.round(ch) + "px";
      e.style.transform = "translate(-50%,-50%) rotateY(" + e._lon + "deg) rotateX(" + (-(e._lat / 17) * rowDeg) + "deg) translateZ(" + (-R) + "px)";
    }
    if (typeof paint === "function") paint();
  }
  fit(); window.addEventListener("resize", fit);

  var yaw = 0, auto = reduce ? 0 : AUTO, vel = auto, dragging = false, down = false, sx = 0, lx = 0, visible = true, suppress = false;
  function paint() {
    world.style.transform = "translateY(" + (-R * Math.sin(TILT * Math.PI / 180)).toFixed(1) + "px) translateZ(" + R + "px) rotateX(" + TILT + "deg) rotateY(" + yaw + "deg)";
    for (var k = 0; k < items.length; k++) {
      var it = items[k], c = Math.cos((it.lon + yaw) * Math.PI / 180), hide = c < 0.22;
      if (hide !== it.h) { it.h = hide; it.el.style.visibility = hide ? "hidden" : "visible"; }
    }
  }
  function tick() {
    if (visible) { if (!dragging) { yaw += vel; vel += (auto - vel) * 0.04; } paint(); }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { rootMargin: "200px" }).observe(wrap);
  wrap.addEventListener("pointerdown", function (e) { down = true; sx = lx = e.clientX; });
  wrap.addEventListener("pointermove", function (e) {
    if (!down) return;
    if (!dragging && Math.abs(e.clientX - sx) > 5) { dragging = true; wrap.classList.add("drag"); try { wrap.setPointerCapture(e.pointerId); } catch (x) {} }
    if (dragging) { var d = (e.clientX - lx) * 0.22 / sc; lx = e.clientX; yaw += d; vel = d; }
  });
  function end(e) {
    if (!down) return; down = false;
    if (dragging) { suppress = true; setTimeout(function () { suppress = false; }, 0); try { wrap.releasePointerCapture(e.pointerId); } catch (x) {} }
    dragging = false; wrap.classList.remove("drag");
  }
  wrap.addEventListener("pointerup", end); wrap.addEventListener("pointercancel", end);
  wrap.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".cc-item");
    if (suppress) { e.preventDefault(); e.stopPropagation(); return; }
    if (a && a.getAttribute("data-ph")) e.preventDefault();
  }, true);
  paint(); requestAnimationFrame(tick);
})();
} catch (err) { console.error('Clients: logo globe', err); }

/* ===== Headings: word split animation (ScrollTrigger) ===== */
try {
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ST = window.ScrollTrigger;
  function splitWords(h) {
    var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), nodes = [], n, out = [];
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      if (!t.nodeValue.trim()) return;
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        var w = document.createElement("span"), i = document.createElement("span");
        w.className = "hw"; i.className = "hwi"; i.textContent = p; w.appendChild(i); frag.appendChild(w); out.push(i);
      });
      t.parentNode.replaceChild(frag, t);
    });
    return out;
  }
  /* headings that had no entrance yet: words rise out of a mask, tilted, then settle */
  [".trust-title", ".cc-title", ".cl-title"].forEach(function (sel) {
    var h = document.querySelector(sel); if (!h) return;
    var words = splitWords(h); if (!words.length) return;
    gsap.from(words, {
      yPercent: 118, rotate: 7, opacity: 0, transformOrigin: "0 100%", duration: 1.15, ease: "power4.out", stagger: 0.08,
      scrollTrigger: { trigger: h, start: "top 86%", once: true },
      onComplete: function () { [].forEach.call(h.querySelectorAll(".hw"), function (w) { w.style.overflow = "visible"; }); }
    });
  });
  /* every heading: the green word gets a highlighter sweep once it scrolls in */
  [".statement", ".work-title", ".stack-title", ".trust-title", ".cc-title", ".cl-title", ".cta-title"].forEach(function (sel) {
    var h = document.querySelector(sel); if (!h) return;
    ST.create({ trigger: h, start: "top 86%", once: true, onEnter: function () { h.classList.add("hd-in"); } });
  });
})();
} catch (err) { console.error('Headings: word split animation (ScrollTrigger)', err); }

/* ===== Scroll progress ring ===== */
try {
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  var ST = window.ScrollTrigger, C = 2 * Math.PI * 26;
  var rail = document.createElement("div");
  rail.id = "sp"; rail.setAttribute("aria-hidden", "true");
  rail.innerHTML = '<div class="sp-ring"><svg viewBox="0 0 64 64"><defs><linearGradient id="spg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8de3a"/><stop offset=".55" stop-color="#4aa02b"/><stop offset="1" stop-color="#1b6a3a"/></linearGradient></defs><circle class="sp-bg" cx="32" cy="32" r="26"/><circle class="sp-fg" cx="32" cy="32" r="26" transform="rotate(-90 32 32)"/></svg><b class="sp-n">0</b></div><span class="sp-w" aria-label="Scroll down"></span>';
  document.body.appendChild(rail);
  var fg = rail.querySelector(".sp-fg"), n = rail.querySelector(".sp-n");
  var wd = rail.querySelector(".sp-w"), L = [];
  "scroll down".split("").forEach(function (c, i) { var e = document.createElement("i"); e.textContent = c === " " ? "\u00a0" : c; if (c === " ") e.className = "sp-gap"; e.style.setProperty("--i", i); wd.appendChild(e); L.push(e); });
  fg.style.strokeDasharray = C.toFixed(2);
  function show(p) {
    p = Math.max(0, Math.min(1, p));
    fg.style.strokeDashoffset = (C * (1 - p)).toFixed(2); n.textContent = Math.round(p * 100);
    for (var q = 0; q < L.length; q++) L[q].classList.toggle("in", p >= q / L.length * 0.7 - 0.01);
    rail.classList.toggle("done", p > 0.985);
  }
  show(0);
  /* one progress ring for every section that holds the page while you scroll */
  ST.getAll().filter(function (t) { return t.pin && !(t.trigger && t.trigger.id === "clpin"); }).forEach(function (t) {
    ST.create({
      trigger: t.trigger, start: function () { return t.start; }, end: function () { return t.end; },
      onUpdate: function (self) { if (self.isActive) { rail.classList.add("on"); show(self.progress); } },
      onToggle: function (self) { if (!self.isActive) rail.classList.remove("on"); }
    });
  });
})();
} catch (err) { console.error('Scroll progress ring', err); }

