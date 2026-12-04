(() => {
  'use strict';
  const en = document.documentElement.lang === 'en-US';
  const t = (pt, english) => en ? english : pt;
  const cfg = window.AIRWAY_CONFIG || { whatsappNumber: '5511979718047' };
  const phone = String(cfg.whatsappNumber || '5511979718047').replace(/\D/g, '');
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const orderMessage = t(
    'Olá! Gostaria de fazer um pedido da OROPHAR. Poderiam me informar as condições comerciais, disponibilidade e prazo de fornecimento?',
    'Hello! I would like to place an order for OROPHAR. Could you share the commercial terms, availability, and delivery lead time?'
  );
  $$('[data-whatsapp-message]').forEach(link => {
    const message = link.dataset.whatsappMessage || orderMessage;
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  const menu = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');
  if (menu && mobileNav) {
    const closeMenu = () => {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', t('Abrir menu', 'Open menu'));
      mobileNav.hidden = true;
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
      menu.setAttribute('aria-label', open ? t('Abrir menu', 'Open menu') : t('Fechar menu', 'Close menu'));
    });
    $$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    const media = matchMedia('(min-width:1041px)');
    if (media.addEventListener) media.addEventListener('change', event => { if (event.matches) closeMenu(); });
  }

  $$('.lang a').forEach(link => link.addEventListener('click', () => {
    const url = new URL(link.href);
    url.hash = location.hash;
    link.href = url.href;
  }));

  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    if ('IntersectionObserver' in window) {
      const links = $$('.desktop-nav a[href^="#"]');
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => {
          link.toggleAttribute('aria-current', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }), { rootMargin: '-40% 0px -55% 0px' });
      links.map(link => $(link.getAttribute('href'))).filter(Boolean).forEach(section => observer.observe(section));
    }
  }
})();
