// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));

// Typing terminal
const lines = [
  '$ whoami',
  'ethical-hacker',
  '$ nmap -sV --script vuln target.local',
  '[+] 3 findings • reporting responsibly',
  '$ echo "secure by design"'
];
const out = document.getElementById('typed');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  out.textContent = lines.join('\n');
} else {
  let l = 0, c = 0, buf = '';
  (function type() {
    if (l >= lines.length) return;
    const line = lines[l];
    if (c < line.length) {
      buf += line[c++];
      out.textContent = buf;
      setTimeout(type, line.startsWith('$') ? 45 : 12);
    } else {
      buf += '\n'; l++; c = 0;
      setTimeout(type, 350);
    }
  })();
}

// Scroll reveal + skill bars + counters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: .15 });
document.querySelectorAll('.section .container > *, .skills').forEach(el => {
  if (!el.classList.contains('skills')) el.classList.add('reveal');
  io.observe(el);
});

const counters = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.round(end / 50));
    const t = setInterval(() => {
      n = Math.min(end, n + step);
      el.textContent = n;
      if (n >= end) clearInterval(t);
    }, 25);
    counters.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => counters.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
