/* =========================================
   Corazen — Tailwind config + interactions
   ========================================= */

// Tailwind config (Play CDN reads this after the CDN script loads)
window.tailwind = window.tailwind || {};
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream:      '#f7f2ec',
        'cream-lt': '#fbf8f3',
        blush:      '#f1dcd9',
        rose:       '#b8324a',
        'rose-dk':  '#922238',
        wine:       '#3b0a16',
        'wine-2':   '#260612',
        ink:        '#1a1014',
        'ink-soft': '#3d2a31',
        muted:      '#7a6168'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['"Inter Tight"', 'system-ui', 'sans-serif']
      },
      borderRadius: { 'xl2': '20px' }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // Mobile menu
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn?.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const open = !menu.classList.contains('hidden');
    btn.innerHTML = open
      ? '<i class="ph ph-x text-[20px]"></i>'
      : '<i class="ph ph-list text-[20px]"></i>';
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.add('hidden');
    if (btn) btn.innerHTML = '<i class="ph ph-list text-[20px]"></i>';
  }));

  // Active nav highlight
  const header = document.querySelector('header[data-page]');
  if (header) {
    const page = header.getAttribute('data-page');
    document.querySelectorAll(`[data-nav="${page}"]`).forEach(el => el.classList.add('active'));
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // CTA form
  document.getElementById('ctaForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg?.classList.remove('hidden');
    e.target.reset();
  });

  // Pass period toggle (6 mois / 1 an)
  const periodButtons = document.querySelectorAll('.period-btn');
  if (periodButtons.length) {
    const apply = (period) => {
      periodButtons.forEach(b => b.classList.toggle('period-btn-active', b.dataset.period === period));
      document.querySelectorAll('.price-6mois').forEach(el => el.classList.toggle('hidden', period !== '6mois'));
      document.querySelectorAll('.price-1an').forEach(el => el.classList.toggle('hidden', period !== '1an'));
    };
    periodButtons.forEach(btn => btn.addEventListener('click', () => apply(btn.dataset.period)));
    apply('1an'); // default
  }

});
