const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o) });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15 });
document.querySelectorAll('.from-left,.from-right').forEach(el => io.observe(el));
const links = [...menu.querySelectorAll('a')], secs = links.map(a => document.querySelector(a.getAttribute('href')));
const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35; let cur = 0;
    secs.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = secs.length - 1;
    links.forEach((a, i) => { a.classList.toggle('active', i === cur); i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current') })
};
window.addEventListener('scroll', setActive, { passive: true }); window.addEventListener('resize', setActive); setActive();