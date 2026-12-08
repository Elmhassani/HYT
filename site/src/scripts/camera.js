// Comportements du site. Trois effets « appareil photo » seulement :
// le viseur (révélation des images), le flash (au déclenchement) et l'objectif (diaphragme au défilement).
// Tout le reste est fonctionnel : menu, formulaire WhatsApp, avant/après.

const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const en = document.documentElement.lang === 'en';
const T = en
  ? {
      errNom: 'Please enter your name.',
      errMsg: 'Describe your project in one sentence.',
      okWin: 'Your message is ready in WhatsApp. Just hit send.',
      okNoWin: 'Your message is ready. Open WhatsApp to send it:',
      hello: (n) => `Hello 1.2studio, I'm ${n}.`,
      ets: 'Business', type: 'Type', service: 'Service', pack: 'Package', projet: 'Project', sep: ': ', sujet: 'Quote request',
    }
  : {
      errNom: 'Indiquez votre nom.',
      errMsg: 'Décrivez votre projet en une phrase.',
      okWin: 'Votre message est prêt dans WhatsApp. Il ne reste qu’à l’envoyer.',
      okNoWin: 'Votre message est prêt. Ouvrez WhatsApp pour l’envoyer :',
      hello: (n) => `Salam 1.2studio, je suis ${n}.`,
      ets: 'Établissement', type: 'Activité', service: 'Service', pack: 'Pack', projet: 'Projet', sep: ' : ', sujet: 'Demande de devis',
    };

/* ---------- Flash ---------- */
function flash(vf) {
  if (!vf || calme) return;
  vf.classList.remove('snap');
  void vf.offsetWidth; // relance l'animation
  vf.classList.add('snap');
}
document.querySelectorAll('[data-shot]').forEach((a) =>
  a.addEventListener('pointerdown', () => flash(a.querySelector('.vf'))),
);

/* ---------- Viseur : révélation au défilement ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      // Le grand viseur de l'accueil se déclenche une fois, à son apparition.
      if (e.target.classList.contains('hero-vf')) setTimeout(() => flash(e.target), 700);
    }),
  { threshold: 0.15 },
);
document.querySelectorAll('.rv, .up').forEach((el) => (calme ? el.classList.add('in') : io.observe(el)));

/* ---------- Objectif : diaphragme + témoin ƒ/ ---------- */
const NS = 'http://www.w3.org/2000/svg';
const lames = (g, n) =>
  Array.from({ length: n }, () => {
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('class', 'bl');
    g.appendChild(r);
    return r;
  });
function ouvrir(rects, R, k) {
  const y = k * R;
  const rot = (1 - k) * 38;
  rects.forEach((r, i) => {
    r.setAttribute('x', -2 * R);
    r.setAttribute('y', y);
    r.setAttribute('width', 4 * R);
    r.setAttribute('height', 2 * R);
    r.setAttribute('transform', `rotate(${(i * 360) / rects.length + rot})`);
  });
}
const ouvertures = ['1.2', '1.4', '2', '2.8', '4', '5.6', '8', '11', '16'];
const fs = document.getElementById('fs');
const lensG = document.getElementById('lensG');
const blades = lensG ? lames(lensG, 6) : [];
let tic = false;
function majObjectif() {
  tic = false;
  const max = document.documentElement.scrollHeight - innerHeight || 1;
  const p = Math.min(1, scrollY / max);
  if (fs) fs.textContent = 'ƒ/' + ouvertures[Math.round(p * (ouvertures.length - 1))];
  if (blades.length) ouvrir(blades, 150, 0.85 - 0.75 * Math.min(1, scrollY / 700));
}
addEventListener('scroll', () => { if (!tic) { tic = true; requestAnimationFrame(majObjectif); } }, { passive: true });
majObjectif();

/* ---------- Menu mobile ---------- */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
function menu(ouvert) {
  if (!nav || !burger) return;
  nav.classList.toggle('open', ouvert);
  burger.setAttribute('aria-expanded', ouvert);
  burger.setAttribute('aria-label', ouvert ? burger.dataset.close : burger.dataset.open);
}
burger?.addEventListener('click', () => menu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) { menu(false); burger.focus(); }
});
nav?.querySelectorAll('.links a').forEach((a) => a.addEventListener('click', () => menu(false)));

/* ---------- « Choisir » un pack : pré-remplit le formulaire ---------- */
const selPack = document.getElementById('f-pack');
// Depuis une page service : /?service=…&pack=…#contact
const q = new URLSearchParams(location.search);
const selService = document.getElementById('f-service');
if (selService && q.get('service')) selService.value = q.get('service');
if (selPack && q.get('pack')) selPack.value = q.get('pack');
document.querySelectorAll('[data-pack]').forEach((a) =>
  a.addEventListener('click', () => { if (selPack) selPack.value = a.dataset.pack; }),
);

/* ---------- Avant / après ---------- */
document.querySelectorAll('.cmp').forEach((c) => {
  const input = c.querySelector('input');
  const maj = () => c.style.setProperty('--p', input.value + '%');
  input.addEventListener('input', maj);
  maj();
});

/* ---------- Formulaire → WhatsApp ---------- */
const form = document.getElementById('form');
if (form) {
  const numero = form.dataset.whatsapp;
  const val = (n) => form.elements[n].value.trim();
  const champs = [['nom', T.errNom], ['msg', T.errMsg]];
  const verifier = (n, msg) => {
    const vide = !val(n);
    form.elements[n].setAttribute('aria-invalid', vide);
    document.getElementById('e-' + n).textContent = vide ? msg : '';
    return !vide;
  };
  champs.forEach(([n, msg]) =>
    form.elements[n].addEventListener('input', () => {
      if (form.elements[n].getAttribute('aria-invalid') === 'true') verifier(n, msg);
    }),
  );
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = champs.map(([n, msg]) => verifier(n, msg));
    const i = ok.indexOf(false);
    if (i > -1) { form.elements[champs[i][0]].focus(); return; }
    const pack = form.elements.pack;
    const service = form.elements.service;
    const lignes = [
      T.hello(val('nom')),
      val('ets') && `${T.ets}${T.sep}${val('ets')}`,
      `${T.type}${T.sep}${val('type')}`,
      service && service.value && `${T.service}${T.sep}${service.options[service.selectedIndex].text}`,
      pack.value && `${T.pack}${T.sep}${pack.options[pack.selectedIndex].text}`,
      `${T.projet}${T.sep}${val('msg')}`,
    ].filter(Boolean);
    const url = `https://wa.me/${numero}?text=` + encodeURIComponent(lignes.join('\n'));
    // Avec 'noopener', window.open renvoie toujours null : on coupe l'opener à la main.
    const fenetre = window.open(url, '_blank');
    if (fenetre) fenetre.opener = null;
    document.getElementById('wa').href = url;
    const lienMail = document.getElementById('mail');
    if (lienMail) lienMail.href = `mailto:${form.dataset.email}?subject=` + encodeURIComponent(`${T.sujet} — ${val('nom')}`) + '&body=' + encodeURIComponent(lignes.join('\n'));
    document.getElementById('okTxt').textContent = fenetre ? T.okWin : T.okNoWin;
    document.getElementById('ok').classList.add('show');
  });
}
