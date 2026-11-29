// ---------- Mobile bottom-nav sliding indicator ----------
const mobileNav = document.querySelector('.mobile-nav');
const indicator = mobileNav ? mobileNav.querySelector('.nav-indicator') : null;

function moveIndicator(el) {
  if (!indicator || !el) return;
  indicator.style.left = el.offsetLeft + 'px';
  indicator.style.width = el.offsetWidth + 'px';
}

if (mobileNav && indicator) {
  const navLinks = mobileNav.querySelectorAll('.nav-item');
  navLinks.forEach((a) => a.addEventListener('click', () => moveIndicator(a)));
  const initial = mobileNav.querySelector('.nav-item.active') || navLinks[0];
  requestAnimationFrame(() => moveIndicator(initial));
  window.addEventListener('resize', () => {
    moveIndicator(mobileNav.querySelector('.nav-item.active') || navLinks[0]);
  });
}

// ---------- Area tabs ----------
document.querySelectorAll('.tabs').forEach((tabs) => {
  const buttons = tabs.querySelectorAll('.tab-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-tab');
      tabs.parentElement.querySelectorAll('[data-panel]').forEach((panel) => {
        panel.hidden = panel.getAttribute('data-panel') !== key;
      });
    });
  });
});

// ---------- Active mobile nav item on scroll ----------
const sections = ['home', 'services', 'about', 'contact'];
const navItems = document.querySelectorAll('.mobile-nav .nav-item');
if ('IntersectionObserver' in window && navItems.length) {
  const map = {};
  navItems.forEach((a) => { map[a.getAttribute('href').slice(1)] = a; });
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && map[e.target.id]) {
        navItems.forEach((a) => a.classList.remove('active'));
        map[e.target.id].classList.add('active');
        moveIndicator(map[e.target.id]);
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
}

// ---------- Scroll reveal animation ----------
if ('IntersectionObserver' in window) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('main section:not(.hero)').forEach((s) => {
    s.classList.add('section-reveal');
    revealObs.observe(s);
  });
}

// ---------- Quote form -> WhatsApp (+ optional Web3Forms email) ----------
const WEB3FORMS_KEY = ''; // TODO: add free access key from web3forms.com
const form = document.getElementById('quote-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.website && form.website.value) return; // honeypot

    const data = new FormData(form);
    const isAr = document.documentElement.lang.startsWith('ar');
    const labels = isAr
      ? { name: 'الاسم', phone: 'الجوال', email: 'البريد', move: 'نوع النقل', from: 'من', to: 'إلى', svc: 'الخدمات', date: 'التاريخ', notes: 'ملاحظات' }
      : { name: 'Name', phone: 'Phone', email: 'Email', move: 'Move type', from: 'From', to: 'To', svc: 'Services', date: 'Date', notes: 'Notes' };

    const svcs = data.getAll('svc').join(', ');
    const lines = [
      `${labels.name}: ${data.get('name')}`,
      `${labels.phone}: ${data.get('phone')}`,
    ];
    if (data.get('email')) lines.push(`${labels.email}: ${data.get('email')}`);
    if (data.get('moveType')) lines.push(`${labels.move}: ${data.get('moveType')}`);
    if (data.get('fromCity')) lines.push(`${labels.from}: ${data.get('fromCity')}`);
    if (data.get('toCity')) lines.push(`${labels.to}: ${data.get('toCity')}`);
    if (svcs) lines.push(`${labels.svc}: ${svcs}`);
    if (data.get('date')) lines.push(`${labels.date}: ${data.get('date')}`);
    if (data.get('notes')) lines.push(`${labels.notes}: ${data.get('notes')}`);

    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/966552466534?text=${msg}`, '_blank');

    if (WEB3FORMS_KEY) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...Object.fromEntries(data) }),
        });
      } catch (_) { /* WhatsApp already opened */ }
    }
  });
}
