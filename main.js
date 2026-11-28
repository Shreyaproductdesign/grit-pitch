// Arrive once, then be still.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Chapters reveal the first time they enter the viewport.
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
  reveals.forEach((el) => io.observe(el));
} else reveals.forEach((el) => el.classList.add("in"));

// Rail: the last chapter whose top has passed the 45% line is "on".
const links = [...document.querySelectorAll(".rail a")];
const chapters = links.map((a) => document.getElementById(a.dataset.for)).filter(Boolean);
const setOn = (id) => links.forEach((a) => a.classList.toggle("on", a.dataset.for === id));
const pickChapter = () => { const line = innerHeight * 0.45; let on = chapters[0]; for (const c of chapters) if (c.getBoundingClientRect().top <= line) on = c; setOn(on.id); };

// Mobile progress line. rAF-throttled, transform only.
const bar = document.querySelector(".progress i");
let ticking = false;
const paint = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; pickChapter(); ticking = false; };
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
paint();

// Rail links: no smooth scroll under reduced motion.
if (reduce) document.documentElement.style.scrollBehavior = "auto";

// 05 · heat map from the fictional dataset (same CSV the demo and dashboard use).
(async () => {
  const table = document.getElementById("heat"); if (!table) return;
  let text; try { const r = await fetch("data/grit_reports_fictional.csv", { cache: "no-store" }); if (!r.ok) throw 0; text = await r.text(); } catch { table.closest(".heat-wrap").innerHTML = '<p class="muted">The dataset could not be loaded.</p>'; return; }
  const [head, ...lines] = text.trim().split(/\r?\n/); const keys = head.split(",");
  const rows = lines.filter(Boolean).map(l => { const v = l.split(","); return Object.fromEntries(keys.map((k, i) => [k, v[i] ?? ""])); }).filter(r => r.place_type);
  const SERVICES = [["police", "Police"], ["clinic", "Clinic"], ["shelter", "Shelter"], ["court", "Court"], ["social_worker", "Social worker"], ["ngo", "NGO"], ["other", "Other"]];
  const dName = d => d ? d.replace(/^City of /, "") : "District not given";
  const byD = {}; for (const r of rows) { const d = dName(r.district); byD[d] = (byD[d] || 0) + 1; }
  const districts = Object.keys(byD).filter(d => byD[d] >= 5).sort((a, b) => byD[b] - byD[a]);
  const count = {}; let max = 0; for (const r of rows) { const k = r.place_type + "|" + dName(r.district); count[k] = (count[k] || 0) + 1; }
  for (const [s] of SERVICES) for (const d of districts) max = Math.max(max, count[s + "|" + d] || 0);
  const totals = Object.fromEntries(SERVICES.map(([s]) => [s, rows.filter(r => r.place_type === s).length]));
  let html = "<thead><tr><th></th>" + districts.map(d => `<th scope="col"><span>${d}</span></th>`).join("") + '<th class="total">Total</th></tr></thead><tbody>';
  for (const [s, label] of SERVICES) {
    html += `<tr><th scope="row">${label}</th>`;
    for (const d of districts) { const n = count[s + "|" + d] || 0;
      if (!n) html += '<td class="none" aria-label="none"></td>';
      else if (n < 5) html += '<td class="few">&lt;5</td>';
      else html += `<td class="${n === max ? "peak" : ""}" style="--v:${(n / max).toFixed(2)}">${n}</td>`; }
    html += `<td class="total">${totals[s]}</td></tr>`;
  }
  table.innerHTML = html + "</tbody>";
})();

// Hero film: starts on its poster; the big button plays it, the native controls take over from there.
const film = document.querySelector(".film"), filmVideo = film && film.querySelector("video"), playBtn = film && film.querySelector(".play");
if (filmVideo && playBtn) {
  playBtn.addEventListener("click", () => filmVideo.play());
  filmVideo.addEventListener("play", () => film.classList.add("playing"));
  filmVideo.addEventListener("pause", () => film.classList.remove("playing"));
  filmVideo.addEventListener("ended", () => { film.classList.remove("playing"); filmVideo.currentTime = 0; });
}
