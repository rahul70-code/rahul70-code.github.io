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
else { let i = 0; (function tick(){ t.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 28); })(); }

// about
S.about.forEach(p => $("aboutBody").append(el("p", "", p)));
S.skills.forEach(s => $("skills").append(el("span", "chip", s)));
if (!S.about.length && !S.skills.length) $("about").remove();

// projects
S.projects.forEach(p => {
  const c = el("div", "card" + (p.featured ? " feature" : ""));
  const h = el("h3"); if (p.url) { const a = el("a", "", p.name); a.href = p.url; a.rel = "noopener"; h.append(a); } else h.textContent = p.name;
  const tags = el("div", "chips"); p.tags.forEach(x => tags.append(el("span", "chip", x)));
  c.append(h, el("p", "", p.desc), tags); $("projectGrid").append(c);
});
if (!S.projects.length) $("projects").remove();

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
  [[u.public_repos, "public repos"], [u.followers, "followers"]].forEach(([n, l]) => { const d = el("div"); d.append(el("b", "", n), el("span", "", l)); $("stats").append(d); });
}).catch(() => {});

// theme
const root = document.documentElement, saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;
$("theme").onclick = () => { const n = (root.dataset.theme || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark")) === "dark" ? "light" : "dark"; root.dataset.theme = n; localStorage.setItem("theme", n); };

// reveal on scroll
document.querySelectorAll(".sec").forEach(s => s.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// open every external link in a new tab
document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener noreferrer"; });
})();
