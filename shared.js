document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  window.closeMobileMenu = () => {
    if (!mobileNav || !mobileMenuBtn) return;
    mobileNav.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  };
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.classList.contains('hidden');
      mobileNav.classList.toggle('hidden', !isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });
  }
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-page]').forEach((link) => {
    if (link.getAttribute('data-nav-page') === path) {
      link.classList.remove('text-ink-secondary');
      link.classList.add('text-ink-primary');
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);
  const TO = 'nyagakevin822@gmail.com';
  const mail = (subject, body) => `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.querySelectorAll('.faq-trigger').forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.nextElementSibling.classList.toggle('hidden', !open);
  }));

  const contact = $('contact-form');
  if (contact) {
    const update = () => {
      const status = contact.querySelector('[name=businessStatus]:checked').value;
      const path = $('contact-pathway').value;
      const name = $('contact-name').value.trim();
      const phone = $('contact-phone').value.trim();
      const context = $('contact-context').value.trim();
      const body = ['Hello NJIRU,', name && `Name: ${name}`, phone && `Phone: ${phone}`, `Business status: ${status}`, `Inquiry pathway: ${path}`,
        context || "I'd like to discuss how NJIRU can help."].filter(Boolean).join('\n');
      $('wa-inquiry-btn').href = `https://wa.me/254110156986?text=${encodeURIComponent(body)}`;
      $('email-inquiry-btn').href = mail(`NJIRU Inquiry — ${path}`, body);
    };
    // Service buttons arrive as contact.html?path=CONNECT
    const wanted = new URLSearchParams(location.search).get('path');
    if (wanted) {
      $('contact-pathway').value = wanted;
      if (wanted !== 'Starting a Business') contact.querySelector('[value=Existing]').checked = true;
    }
    contact.addEventListener('input', update);
    contact.addEventListener('change', update);
    update();
  }

  const intern = $('internship-form');
  if (intern) {
    const fields = [['Full name', 'name'], ['Email address', 'email'], ['City and state in Nigeria', 'location'],
      ['Preferred internship role', 'role'], ['School or educational background', 'education'],
      ['Availability & duration', 'availability'], ['Links', 'links'], ['Relevant technical skills', 'skills'],
      ['Why are you interested?', 'interest']];
    const draft = () => ({
      subject: `NJIRU Internship Interest — ${$('intern-role').value}`,
      body: 'Hello NJIRU,\n\n' + fields.map(([label, id]) => `${label}: ${$('intern-' + id).value.trim()}`).join('\n'),
    });
    const show = () => {
      const d = draft();
      $('draft-subject-out').textContent = d.subject;
      $('draft-body-out').textContent = d.body;
    };
    intern.addEventListener('input', show);
    intern.addEventListener('change', show);
    intern.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = draft();
      location.href = mail(d.subject, d.body);
    });
    $('toggle-draft-btn').addEventListener('click', () => { show(); $('draft-preview-box').classList.toggle('hidden'); });
    window.selectInternshipRole = (role) => {
      $('intern-role').value = role;
      show();
      $('apply-form-card').scrollIntoView({ behavior: 'smooth' });
    };
  }
});

// Fade the current page out before opening another page on this site
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = link.getAttribute('href');
  if (link.target === '_blank' || !/^[\w-]+\.html([?#].*)?$/.test(href)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // A jump within the current page never loads a new one, so don't fade it out
  if (link.hash && link.pathname === location.pathname && link.search === location.search) return;
  e.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(() => { location.href = href; }, 200);
});
// Restore the page when someone uses the Back button
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));

// Ease blocks into view on scroll. Content stays visible if this script doesn't run.
document.addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const all = [...document.querySelectorAll('main section:not(:first-of-type) :is(h2, .grid > *, article, details), main > div > article')];
  document.querySelectorAll('.faq-trigger').forEach((b) => all.push(b.parentElement));
  // Skip anything nested inside another animated block, so nothing moves twice
  const blocks = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));

  const style = document.createElement('style');
  style.textContent = `.reveal{opacity:0;transform:translateY(24px)}
    .reveal-go{transition:opacity .7s ease,transform .7s cubic-bezier(.22,1,.36,1)}`;
  document.head.appendChild(style);

  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      observer.unobserve(target);
      const delay = Math.min(i, 4) * 90;
      target.style.transitionDelay = `${delay}ms`;
      target.classList.add('reveal-go');
      target.classList.remove('reveal');
      // Hand the element back to its normal hover styles afterwards
      setTimeout(() => { target.classList.remove('reveal-go'); target.style.transitionDelay = ''; }, delay + 750);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  blocks.forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
});

// Blocks lift on hover (mouse and trackpad only)
document.addEventListener('DOMContentLoaded', () => {
  const found = [...document.querySelectorAll('main :is(article, details, .grid > *, .divide-y > *)')]
    .filter((el) => !el.closest('form') && !el.querySelector('form, iframe'));
  const blocks = found.filter((el) => {
    if (el.parentElement.closest('article')) return false; // the whole card moves, not its parts
    return el.tagName === 'ARTICLE' || !found.some((other) => other !== el && el.contains(other));
  });
  blocks.forEach((el) => el.classList.add('lift'));

  const style = document.createElement('style');
  style.textContent = `
    .lift{transition:translate .35s cubic-bezier(.22,1,.36,1),box-shadow .35s,background-color .35s,border-color .35s}
    .lift img{transition:scale .8s cubic-bezier(.22,1,.36,1)}
    @media (hover:hover) and (prefers-reduced-motion:no-preference){
      .lift:hover{translate:0 -6px;box-shadow:0 -2px 0 #D49A3A,0 18px 36px rgba(60,45,20,.18)}
      .lift:hover img{scale:1.05}
    }`;
  // First in <head>, so the scroll-in animation takes priority while it runs
  document.head.prepend(style);
});
