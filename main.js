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
