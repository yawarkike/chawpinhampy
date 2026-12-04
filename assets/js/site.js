// Chawpin Hampy · comportamiento del sitio
(() => {
  const lang = document.body.dataset.lang || 'es';
  const waNumber = document.body.dataset.wa || '';
  const locale = lang === 'es' ? 'es-PE' : 'en-US';

  // Menú móvil
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const label = toggle.querySelector('.label');
    const set = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
      if (label) label.textContent = open ? toggle.dataset.close : toggle.dataset.open;
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }

  // Año en el pie
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Aparición suave al hacer scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // ----- Calendario de Huchuy Qosqo: primer y tercer viernes de cada mes -----
  const waLink = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

  function walkDates(months) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const out = [];
    for (let m = 0; m < months + 1 && out.length < months * 2; m++) {
      const first = new Date(today.getFullYear(), today.getMonth() + m, 1);
      const offset = (5 - first.getDay() + 7) % 7; // 5 = viernes
      [1 + offset, 15 + offset].forEach((d) => {
        const date = new Date(first.getFullYear(), first.getMonth(), d);
        if (date >= today) out.push(date);
      });
    }
    return out.slice(0, months * 2);
  }

  const fmtLong = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fmtMonth = new Intl.DateTimeFormat(locale, { month: 'short' });
  const fmtFull = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' });

  const msg = (date) => lang === 'es'
    ? `Hola, quiero reservar la caminata a Huchuy Qosqo del ${fmtLong.format(date)}.`
    : `Hello, I would like to book the Huchuy Qosqo hike on ${fmtLong.format(date)}.`;

  const isHoliday = (d) => (d.getMonth() === 0 && d.getDate() === 1) || (d.getMonth() === 11 && d.getDate() === 25);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  document.querySelectorAll('[data-calendar]').forEach((el) => {
    const months = Number(el.dataset.months || 3);
    const book = lang === 'es' ? 'Reservar por WhatsApp' : 'Book on WhatsApp';
    const confirm = lang === 'es' ? 'Feriado: confirma la fecha' : 'Holiday: please confirm';
    el.innerHTML = walkDates(months).map((d) => `
      <a href="${waLink(msg(d))}">
        <span class="day"><b>${d.getDate()}</b><small>${fmtMonth.format(d).replace('.', '')}</small></span>
        <span class="info"><strong>${cap(fmtLong.format(d))}</strong><span>${isHoliday(d) ? confirm : book}</span></span>
      </a>`).join('');
  });

  document.querySelectorAll('[data-next-date]').forEach((el) => {
    const next = walkDates(1)[0] || walkDates(2)[0];
    if (!next) return;
    el.innerHTML = `<strong>${lang === 'es' ? 'viernes' : 'Friday,'} ${fmtFull.format(next)}</strong>`;
    const link = el.closest('[data-next-wrap]')?.querySelector('[data-next-link]');
    if (link) link.href = waLink(msg(next));
  });
  // ----- Video de Willkamaru: se reproduce en silencio cuando está a la vista -----
  document.querySelectorAll('video[data-autoplay]').forEach((video) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const btn = video.parentElement.querySelector('[data-sound]');
    if (btn) btn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (!video.muted) video.play().catch(() => {});
      btn.setAttribute('aria-pressed', String(!video.muted));
      btn.textContent = video.muted ? btn.dataset.off : btn.dataset.on;
    });
    if (reduce || !('IntersectionObserver' in window)) { video.controls = true; return; }
    new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) video.play().catch(() => {}); else video.pause(); });
    }, { threshold: 0.35 }).observe(video);
  });

  // ----- Tarjetas y fotos con zoom out: el mismo efecto al tocarlas en el móvil -----
  document.querySelectorAll('.place-card, .zoom-out').forEach((card) => {
    card.addEventListener('touchstart', () => card.classList.add('touch'), { passive: true });
    ['touchend', 'touchcancel'].forEach((ev) => card.addEventListener(ev, () => setTimeout(() => card.classList.remove('touch'), card.classList.contains('zoom-out') ? 1400 : 250), { passive: true }));
  });

  // ----- Flecha para volver arriba -----
  const toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    const onScroll = () => toTop.classList.toggle('show', window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', (e) => {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
})();
