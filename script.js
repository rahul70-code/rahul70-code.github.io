(() => {
const S = window.SITE, $ = id => document.getElementById(id);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
const LABELS = { github:"GitHub", linkedin:"LinkedIn", x:"X", medium:"Medium", quora:"Quora", leetcode:"LeetCode", instagram:"Instagram", archwithrahul:"Instagram · Content", facebook:"Facebook", npm:"npm", email:"Email" };
const href = (k, v) => k === "email" ? "mailto:" + v : v;
const safe = u => /^(https:\/\/|mailto:)/.test(u);
const links = Object.entries(S.links).filter(([k, v]) => v && safe(href(k, v)));

$("name").textContent = S.name;
$("loc").textContent = S.location ? "📍 " + S.location : "";
$("foot").textContent = S.name; $("year").textContent = new Date().getFullYear();

// copy email button, next to location
const em = S.links.email, cb = $("copyEmail");
const ICON_COPY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
const ICON_OK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
if (em) {
  cb.innerHTML = ICON_COPY; cb.hidden = false; cb.title = "Copy email"; cb.setAttribute("aria-label", "Copy email address"); $("emailText").textContent = em; $("emailText").hidden = false;
  cb.onclick = async () => {
    try { await navigator.clipboard.writeText(em); }
    catch { const t = el("textarea"); t.value = em; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    cb.innerHTML = ICON_OK; cb.title = "Copied"; cb.classList.add("done");
    setTimeout(() => { cb.innerHTML = ICON_COPY; cb.title = "Copy email"; cb.classList.remove("done"); }, 1800);
  };
}

// hero links
links.slice(0, 8).forEach(([k, v]) => { const a = el("a", "chip", LABELS[k]); a.href = href(k, v); a.rel = "noopener"; $("heroLinks").append(a); });

// typed tagline
const text = S.role + " · " + S.tagline, t = $("typed");
if (matchMedia("(prefers-reduced-motion:reduce)").matches) t.textContent = text;
else { let i = 0; setTimeout(function tick(){ t.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 28); }, $("loader") ? 1050 : 0); }

// about
S.about.forEach(p => $("aboutBody").append(el("p", "", p)));
(() => { const half = Math.ceil(S.skills.length / 2);
  [S.skills.slice(0, half), S.skills.slice(half)].forEach((row, r) => { if (!row.length) return;
    const lane = el("div", "lane" + (r ? " rev" : "")), track = el("div", "track");
    for (let k = 0; k < 2; k++) row.forEach(x => { const c = el("span", "chip", x); if (k) c.setAttribute("aria-hidden", "true"); track.append(c); });
    lane.append(track); $("skills").append(lane); }); })();
if (!S.about.length && !S.skills.length) $("about").remove();

// projects
S.projects.forEach(p => {
  const c = el("div", "card" + (p.featured ? " feature" : ""));
  const h = el("h3"); if (p.url) { const a = el("a", "", p.name); a.href = p.url; a.rel = "noopener"; h.append(a); } else h.textContent = p.name;
  const tags = el("div", "chips"); p.tags.forEach(x => tags.append(el("span", "chip", x)));
  if (p.img) { const f = el("div", "thumb"); const im = el("img"); im.src = p.img; im.alt = p.name + " screenshot"; im.loading = "lazy"; f.append(im); c.append(f); }
  c.append(h, el("p", "", p.desc), tags);
  if (p.live && safe(p.live)) { const a = el("a", "chip live", "Live demo ↗"); a.href = p.live; tags.append(a); }
  $("projectGrid").append(c);
});
if (!S.projects.length) $("projects").remove();


// demos: screenshot carousel + animated mini demo
const REDUCED = matchMedia("(prefers-reduced-motion:reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
if (S.demos && S.demos.length) {
  const box = $("demoBox"), tabs = el("div", "tabs", ""), panels = el("div", "panels");
  tabs.setAttribute("role", "tablist");
  const lb = $("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
  lb.onclick = closeLb; addEventListener("keydown", e => e.key === "Escape" && closeLb());
  const openLb = (src, cap) => { lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap; lb.hidden = false; document.body.style.overflow = "hidden"; };
  const runners = {};

  S.demos.forEach((d, di) => {
    const tab = el("button", "tab", d.name); tab.type = "button"; tab.setAttribute("role", "tab");
    const panel = el("div", "panel"); panel.setAttribute("role", "tabpanel");
    const head = el("div", "panel-head"); head.append(el("p", "", d.blurb));
    const act = el("div", "chips"); (d.links || []).filter(l => safe(l.url)).forEach(l => { const a = el("a", "chip", l.label); a.href = l.url; act.append(a); }); head.append(act);
    if (d.note) head.append(el("small", "mute", d.note));

    // browser-style frame with crossfading slides
    const frame = el("div", "frame"), bar = el("div", "frame-bar");
    bar.append(el("i"), el("i"), el("i"), el("span", "", d.tag));
    const stage = el("div", "stage"); const prog = el("div", "slideprog"); const cap = el("div", "slidecap");
    const dots = el("div", "dots");
    d.shots.forEach((sh, i) => { const im = el("img"); im.src = sh.src; im.alt = sh.caption; im.loading = i ? "lazy" : "eager"; im.onclick = () => openLb(sh.src, sh.caption); stage.append(im);
      const b = el("button", "dot"); b.type = "button"; b.setAttribute("aria-label", "Show " + sh.caption); b.onclick = () => { go(i); restart(); }; dots.append(b); });
    frame.append(bar, stage, prog); const foot = el("div", "frame-foot"); foot.append(cap, dots);
    let cur = 0, timer = null, paused = false, visible = false;
    const imgs = [...stage.children], dotEls = [...dots.children];
    const go = i => { cur = (i + imgs.length) % imgs.length; imgs.forEach((m, k) => m.classList.toggle("on", k === cur)); dotEls.forEach((m, k) => m.classList.toggle("on", k === cur)); cap.textContent = d.shots[cur].caption;
      prog.classList.remove("run"); void prog.offsetWidth; if (!REDUCED) prog.classList.add("run"); };
    const restart = () => { clearTimeout(timer); if (REDUCED || paused || !visible) return; timer = setTimeout(() => { go(cur + 1); restart(); }, 4200); };
    frame.onmouseenter = () => { paused = true; clearTimeout(timer); prog.classList.add("hold"); };
    frame.onmouseleave = () => { paused = false; prog.classList.remove("hold"); go(cur); restart(); };
    go(0);

    // animated mini demo
    const mini = el("div", "mini"); const out = el("div", "mini-body"); const mbar = el("div", "frame-bar");
    mbar.append(el("i"), el("i"), el("i"), el("span", "", d.anim.type === "chat" ? "ask the diary" : "terminal")); mini.append(mbar, out);
    const play = async (token) => {
      const alive = () => runners[d.id] === token && visible;
      out.textContent = "";
      if (d.anim.type === "chat") {
        const q = el("div", "bubble q"), a = el("div", "bubble a"); out.append(q, a);
        if (REDUCED) { q.textContent = d.anim.q; a.textContent = d.anim.a; return; }
        for (const ch of d.anim.q) { if (!alive()) return; q.textContent += ch; await sleep(34); }
        a.innerHTML = '<span class="think"><b></b><b></b><b></b></span>'; await sleep(1300); a.textContent = "";
        const words = d.anim.a.split(/(\s+)/);
        for (const w of words) { if (!alive()) return; a.textContent += w; await sleep(/\n/.test(w) ? 220 : 38); }
      } else {
        if (REDUCED) { d.anim.lines.forEach(l => out.append(el("div", "ln" + (l.dim ? " dim" : ""), l.t))); return; }
        for (const l of d.anim.lines) { const row = el("div", "ln" + (l.dim ? " dim" : "")); out.append(row);
          if (l.cmd) { for (const ch of l.t) { if (!alive()) return; row.textContent += ch; await sleep(55); } await sleep(500); }
          else { row.textContent = l.t; await sleep(700); } }
        const cur2 = el("span", "caret"); out.lastChild.append(cur2);
      }
      await sleep(5000); if (alive()) play(token);
    };

    const side = el("div", "side"); side.append(mini);
    const main = el("div", "main"); main.append(frame, foot);
    panel.append(head, el("div", "split", ""));
    panel.lastChild.append(main, side);
    tab.onclick = () => select(di);
    tabs.append(tab); panels.append(panel);
    d._ = { tab, panel, setVisible(v) { visible = v; if (v) { go(cur); restart(); const t = {}; runners[d.id] = t; play(t); } else { clearTimeout(timer); runners[d.id] = null; } } };
  });
  let active = 0, inView = false;
  const select = i => { active = i; S.demos.forEach((d, k) => { d._.tab.classList.toggle("on", k === i); d._.tab.setAttribute("aria-selected", k === i); d._.panel.hidden = k !== i; d._.setVisible(k === i && inView); }); };
  box.append(tabs, panels); select(0);
  new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; S.demos[active]._.setVisible(inView); }), { threshold: .25 }).observe(box);
} else $("demos").remove();


// work
S.work.forEach(w => { const li = el("li"); const b = el("b", "", w.role + " · "); if (w.orgUrl && safe(w.orgUrl)) { const a = el("a", "", w.org); a.href = w.orgUrl; a.rel = "noopener"; b.append(a); } else b.append(w.org); li.append(b);
  if (w.period) li.append(el("small", "", w.period)); if (w.note) li.append(el("p", "mute", w.note)); $("timeline").append(li); });
if (!S.work.length) $("work").remove();

// hobbies, lifestyle
const fill = (arr, gridId, secId) => { arr.forEach(x => { const c = el("div", "card"); const h = el("h3"); if (x.url && safe(x.url)) { const a = el("a", "", x.title); a.href = x.url; a.rel = "noopener"; h.append(a); } else h.textContent = x.title; c.append(h); if (x.note) c.append(el("p", "", x.note)); $(gridId).append(c); }); if (!arr.length) $(secId).remove(); };
fill(S.writing, "writeGrid", "writing"); fill(S.recognition, "recGrid", "recognition"); fill(S.hobbies, "hobbyGrid", "hobbies"); fill(S.lifestyle, "lifeGrid", "lifestyle");

// content creator page
if (S.creator && S.creator.url && safe(S.creator.url)) { const c = el("div", "card feature"); const h = el("h3"); const a = el("a", "", S.creator.handle); a.href = S.creator.url; h.append(a); c.append(h); if (S.creator.title) { const t = el("div", "chips"); t.append(el("span", "chip", S.creator.title)); c.append(t); } c.append(el("p", "", S.creator.desc)); $("creatorGrid").append(c); } else $("content").remove();

// connect
links.forEach(([k, v]) => { const a = el("a"); a.href = href(k, v); a.rel = "noopener"; a.append(el("b", "", LABELS[k]), el("small", "", k === "email" ? v : v.replace(/^https:\/\/(www\.)?/, ""))); $("connectGrid").append(a); });
if (!links.length) $("connect").remove();

// nav (after removals)
document.querySelectorAll("main .sec").forEach(s => { const a = el("a", "", s.id); a.href = "#" + s.id; $("nav").append(a); });

// live GitHub stats (public API; hidden on failure)
fetch("https://api.github.com/users/" + S.handle).then(r => r.ok ? r.json() : Promise.reject()).then(u => {
  [[u.public_repos, "public repos"], [u.followers, "followers"]].forEach(([n, l]) => { const d = el("div"), b = el("b", "", REDUCED ? n : 0); d.append(b, el("span", "", l)); $("stats").append(d);
    if (!REDUCED) { const t0 = performance.now(); (function up(t){ const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(up); })(t0); } });
}).catch(() => {});

// theme
const root = document.documentElement, saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;
$("theme").onclick = () => { const n = (root.dataset.theme || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark")) === "dark" ? "light" : "dark"; root.dataset.theme = n; localStorage.setItem("theme", n); };

// reveal on scroll
document.querySelectorAll(".sec").forEach(s => s.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// scroll progress bar
const bar = $("progress"); const onScroll = () => { const h = document.documentElement; bar.style.transform = "scaleX(" + (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + ")"; };
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// card spotlight that follows the cursor, and staggered reveal
document.querySelectorAll(".card").forEach((c, i) => { c.style.setProperty("--i", i % 6);
  c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); }); });


// ---------- extra motion (skipped for reduced-motion; pointer effects only on hover devices) ----------
const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;

// text scramble on section headings and the brand
const GLYPHS = "!<>-_\\/[]{}=+*^?#01";
const scramble = (node, dur = 650) => { if (REDUCED || node._sc) return; const fin = node.dataset.t || (node.dataset.t = node.textContent); node._sc = true; const t0 = performance.now();
  (function f(t){ const k = Math.min(1, (t - t0) / dur); node.textContent = [...fin].map((c, i) => c === " " || i < fin.length * k ? c : GLYPHS[Math.random() * GLYPHS.length | 0]).join(""); if (k < 1) requestAnimationFrame(f); else { node.textContent = fin; node._sc = false; } })(t0); };
document.querySelectorAll(".sec h2, .brand").forEach(n => { n.dataset.t = n.textContent; n.addEventListener("pointerenter", () => scramble(n, 500)); });
const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { scramble(e.target.querySelector("h2")); hio.unobserve(e.target); } }), { threshold: .3 });
document.querySelectorAll(".sec").forEach(x => hio.observe(x));

// nav: sliding indicator that follows the section in view
const navEl = $("nav"), ind = $("navInd"), navLinks = [...navEl.querySelectorAll("a")];
const moveInd = a => { if (!a) { ind.style.opacity = 0; return; } ind.style.opacity = 1; ind.style.width = a.offsetWidth + "px"; ind.style.transform = "translateX(" + a.offsetLeft + "px)"; navLinks.forEach(x => x.classList.toggle("active", x === a)); };
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) moveInd(navLinks.find(a => a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main .sec").forEach(x => sio.observe(x));
addEventListener("scroll", () => { if (scrollY < 200) moveInd(null); }, { passive: true });

if (!REDUCED && FINE) {
  // soft glow that trails the cursor
  const g = $("glow"); let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy; g.classList.add("on");
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function loop(){ gx += (tx - gx) * .12; gy += (ty - gy) * .12; g.style.transform = "translate(" + (gx - 210) + "px," + (gy - 210) + "px)"; requestAnimationFrame(loop); })();

  // magnetic chips, tabs and theme button
  document.querySelectorAll("#heroLinks .chip, .tab, #theme, .connect a").forEach(m => { m.classList.add("mag");
    m.addEventListener("pointermove", e => { const r = m.getBoundingClientRect(); m.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .25) + "px," + ((e.clientY - r.top - r.height / 2) * .35) + "px)"; });
    m.addEventListener("pointerleave", () => { m.style.transform = ""; }); });

  // 3D tilt on the demo frames
  document.querySelectorAll(".frame, .mini").forEach(t => { t.classList.add("tilt");
    t.addEventListener("pointermove", e => { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = "perspective(900px) rotateY(" + (x * 5) + "deg) rotateX(" + (-y * 4) + "deg)"; });
    t.addEventListener("pointerleave", () => { t.style.transform = ""; }); });
}

// hero: constellation canvas that reacts to the cursor
if (!REDUCED) {
  const hero = document.querySelector(".hero"), cv = el("canvas", "net"), cx = cv.getContext("2d"); hero.prepend(cv);
  let W = 0, H = 0, pts = [], mouse = { x: -999, y: -999 }, run = false, col = "110,231,183";
  const size = () => { const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(70, W * H / 14000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); };
  const frame = () => { if (!run) return; cx.clearRect(0, 0, W, H);
    for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, dd = dx * dx + dy * dy; if (dd < 14000) { p.x += dx * .012; p.y += dy * .012; } }
    for (let i = 0; i < pts.length; i++) { const a = pts[i]; cx.fillStyle = "rgba(" + col + ",.55)"; cx.beginPath(); cx.arc(a.x, a.y, 1.6, 0, 6.3); cx.fill();
      for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 120) { cx.strokeStyle = "rgba(" + col + "," + (.22 * (1 - d / 120)) + ")"; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); } }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y); if (md < 150) { cx.strokeStyle = "rgba(124,196,255," + (.4 * (1 - md / 150)) + ")"; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); } }
    requestAnimationFrame(frame); };
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(es => { run = es[0].isIntersecting; if (run) frame(); }).observe(hero);
  new MutationObserver(() => { col = getComputedStyle(root).getPropertyValue("--accent").trim().startsWith("#047") ? "4,120,87" : "110,231,183"; }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
}

// open every external link in a new tab
document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener noreferrer"; });
})();
