// NJIRU site behaviour. Sections, in order: menu, forms and FAQs, page transitions,
// scroll reveal, interactive blocks, hero tabs, particles, WhatsApp chat, footer, night mode.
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
  const TO = 'hello@njiru.co.ke';
  const LEAD_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwoFLfgXdSWEXr02PbkNM7aokzzwaMSDfPlT7GFnnbZko3u-4mDZknNdH3ky0juyblX/exec';

  const mail = (subject, body) => `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.querySelectorAll('.faq-trigger').forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.nextElementSibling.classList.toggle('hidden', !open);
  }));

  const contact = $('contact-form');
  if (contact) {
    const getFormValues = () => {
      const statusEl = contact.querySelector('[name=businessStatus]:checked');
      const statusRaw = statusEl ? statusEl.value : 'Starting';
      const statusLabel = statusRaw === 'Starting'
        ? 'Starting a Business'
        : statusRaw === 'Existing'
          ? 'Existing Business'
          : statusRaw;
      return {
        statusRaw,
        statusLabel,
        pathway: $('contact-pathway') ? $('contact-pathway').value : 'Starting a Business',
        name: $('contact-name') ? $('contact-name').value.trim() : '',
        phone: $('contact-phone') ? $('contact-phone').value.trim() : '',
        context: $('contact-context') ? $('contact-context').value.trim() : ''
      };
    };

    const update = () => {
      const { statusLabel, pathway, name, phone, context } = getFormValues();
      const subject = name
        ? `New NJIRU Inquiry — ${pathway} (${name})`
        : `New NJIRU Inquiry — ${pathway}`;

      const detailsText = context || "I'd like to discuss how NJIRU can help with this.";
      const summaryLines = [
        name && `• Name: ${name}`,
        phone && `• Phone / WhatsApp: ${phone}`,
        `• Business Status: ${statusLabel}`,
        `• Pathway: ${pathway}`
      ].filter(Boolean);

      const body = [
        'Hello NJIRU Team,',
        '',
        'I am reaching out regarding a new inquiry with the following details:',
        '',
        ...summaryLines,
        '',
        'Project / Request Details:',
        detailsText,
        '',
        'Kind regards,',
        name || 'Prospective Client'
      ].join('\n');

      if ($('wa-inquiry-btn')) {
        $('wa-inquiry-btn').href = `https://wa.me/254110156986?text=${encodeURIComponent(body)}`;
      }
      if ($('email-inquiry-btn')) {
        $('email-inquiry-btn').href = mail(subject, body);
      }
      if ($('contact-preview-subject')) {
        $('contact-preview-subject').textContent = subject;
      }
      if ($('contact-preview-body')) {
        $('contact-preview-body').textContent = body;
      }
    };

    // Service buttons arrive as contact.html?path=CONNECT
    const wanted = new URLSearchParams(location.search).get('path');
    if (wanted && $('contact-pathway')) {
      $('contact-pathway').value = wanted;
      if (wanted !== 'Starting a Business') {
        const existing = contact.querySelector('[value=Existing]');
        if (existing) existing.checked = true;
      }
    }

    const previewBtn = $('toggle-contact-preview-btn');
    const previewBox = $('contact-email-preview');
    if (previewBtn && previewBox) {
      previewBtn.addEventListener('click', () => {
        update();
        const willShow = previewBox.classList.contains('hidden');
        previewBox.classList.toggle('hidden', !willShow);
        previewBtn.textContent = willShow ? 'Hide email draft' : 'Preview email draft';
      });
    }

    // Only an enquiry the visitor chooses to send is saved to the sheet
    const sendBtn = $('send-request-btn');
    if (sendBtn) sendBtn.addEventListener('click', async () => {
      const { statusLabel, pathway, name, phone, context } = getFormValues();
      const say = (message) => { $('send-status').textContent = message; };
      const digits = phone.replace(/\D/g, '');
      if (!name || digits.length < 9 || digits.length > 15) return say('Please enter your name and a phone number we can reach you on.');
      sendBtn.disabled = true;
      say('Sending...');
      try {
        const res = await fetch(LEAD_WEB_APP_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ venture: 'NJIRU', name, whatsapp: phone, selection: pathway, details: context, location: statusLabel })
        });
        if ((await res.json()).status !== 'ok') throw new Error('not saved');
        say('Request received. We will contact you on the number you gave.');
      } catch (err) {
        say('We could not confirm that it sent. Please use WhatsApp or email below.');
      }
      sendBtn.disabled = false;
    });

    contact.addEventListener('input', update);
    contact.addEventListener('change', update);
    update();
  }

  const intern = $('internship-form');
  if (intern) {
    const val = (id) => ($(id) ? $(id).value.trim() : '');
    const draft = () => {
      const name = val('intern-name');
      const email = val('intern-email');
      const locationStr = val('intern-location');
      const role = val('intern-role') || 'Software Development Intern';
      const education = val('intern-education');
      const availability = val('intern-availability');
      const links = val('intern-links');
      const skills = val('intern-skills');
      const interest = val('intern-interest');

      const subject = name
        ? `NJIRU Internship Interest — ${role} (${name})`
        : `NJIRU Internship Interest — ${role}`;

      const overviewLines = [
        name && `• Name: ${name}`,
        email && `• Email: ${email}`,
        locationStr && `• Location: ${locationStr}`,
        education && `• Background: ${education}`,
        availability && `• Availability & Duration: ${availability}`,
        links && `• Links: ${links}`
      ].filter(Boolean);

      const sections = [
        'Hello NJIRU Team,',
        '',
        `I would like to register my interest for the ${role} role with the following details:`,
        '',
        'Applicant Overview:',
        ...(overviewLines.length ? overviewLines : ['• Details to be shared']),
        '',
        'Relevant Technical Skills:',
        skills || 'Not provided yet',
        '',
        'Motivation / Interest:',
        interest || 'Not provided yet',
        '',
        'Kind regards,',
        name || 'Applicant'
      ];

      return {
        subject,
        body: sections.join('\n')
      };
    };

    const show = () => {
      const d = draft();
      if ($('draft-subject-out')) $('draft-subject-out').textContent = d.subject;
      if ($('draft-body-out')) $('draft-body-out').textContent = d.body;
    };

    intern.addEventListener('input', show);
    intern.addEventListener('change', show);
    intern.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = draft();
      location.href = mail(d.subject, d.body);
    });
    if ($('toggle-draft-btn')) {
      $('toggle-draft-btn').addEventListener('click', () => {
        show();
        if ($('draft-preview-box')) $('draft-preview-box').classList.toggle('hidden');
      });
    }
    window.selectInternshipRole = (role) => {
      if ($('intern-role')) $('intern-role').value = role;
      show();
      if ($('apply-form-card')) $('apply-form-card').scrollIntoView({ behavior: 'smooth' });
    };
    show();
  }
});

// Fade the current page out before opening another page on this site
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = link.getAttribute('href');
  if (link.target === '_blank' || !/^[\w-]+\.html([?#].*)?$/.test(href)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (link.hash && link.pathname === location.pathname && link.search === location.search) return;
  e.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(() => { location.href = href; }, 200);
});
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));

// Ease blocks into view in both scroll directions. Content stays visible if this script doesn't run.
document.addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const all = [...document.querySelectorAll('main section:not(:first-of-type) :is(h2, .grid > *, article, details), main > div > article')];
  document.querySelectorAll('.faq-trigger').forEach((b) => all.push(b.parentElement));
  const blocks = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));

  const style = document.createElement('style');
  style.textContent = `.reveal{opacity:0;transform:translateY(var(--from,18px)) scale(.985)}
    .reveal-go.reveal-go{transition:opacity .4s ease,transform .45s cubic-bezier(.22,1,.36,1),translate .25s,scale .15s}`;
  document.head.appendChild(style);

  const enter = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting && e.target.classList.contains('reveal')).forEach(({ target }, i) => {
      const delay = Math.min(i, 4) * 60;
      target.style.transitionDelay = `${delay}ms`;
      target.classList.add('reveal-go');
      target.classList.remove('reveal');
      clearTimeout(target.revealTimer);
      target.revealTimer = setTimeout(() => { target.classList.remove('reveal-go'); target.style.transitionDelay = ''; }, delay + 500);
    });
  }, { threshold: 0.08 });

  // Reset only once a block is fully off screen, so nothing flickers at the edges
  const leave = new IntersectionObserver((entries) => {
    entries.filter((e) => !e.isIntersecting).forEach(({ target, boundingClientRect }) => {
      if (target.contains(document.activeElement)) return;
      target.style.setProperty('--from', boundingClientRect.top < 0 ? '-18px' : '18px');
      target.classList.remove('reveal-go');
      target.classList.add('reveal');
    });
  });

  blocks.forEach((el) => { el.classList.add('reveal'); enter.observe(el); leave.observe(el); });
  // Keyboard users never land on a hidden block
  document.addEventListener('focusin', (e) => e.target.closest('.reveal')?.classList.remove('reveal'));
});

// Blocks react to the pointer and to touch. Clickable ones also lift.
document.addEventListener('DOMContentLoaded', () => {
  const previews = [...document.querySelectorAll('main iframe')].map((f) => f.closest('.border'));
  const found = [...document.querySelectorAll('main :is(a.block, details, article, .border, .grid > .border-t, .divide-y > *)'), ...previews]
    .filter((el) => el && !el.matches('a:not(.block), button, input, select, textarea, span, form, section') && !el.closest('form') && !el.querySelector('form'));
  // Keep the innermost blocks so two layers never move together
  const blocks = [...new Set(found)].filter((el) => previews.includes(el) || !found.some((o) => o !== el && el.contains(o)));

  blocks.forEach((el) => {
    el.classList.add('live');
    if (el.matches('a, details') || previews.includes(el)) el.classList.add('lift');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
    el.addEventListener('pointerdown', (e) => { el.dispatchEvent(new PointerEvent('pointermove', e)); el.classList.add('pressed'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => el.addEventListener(t, () => setTimeout(() => el.classList.remove('pressed'), 150)));
  });

  const glow = 'background-image:radial-gradient(220px circle at var(--x,50%) var(--y,50%),rgba(15,118,110,.10),transparent 70%)';
  const style = document.createElement('style');
  style.textContent = `
    .live{transition:translate .25s cubic-bezier(.22,1,.36,1),scale .15s,box-shadow .25s,background-color .25s,border-color .25s}
    .live.pressed{${glow};border-color:#0F766E}
    @media (hover:hover){
      .live:hover{${glow};border-color:#0F766E;box-shadow:inset 3px 0 0 #0F766E}
    }
    @media (prefers-reduced-motion:no-preference){
      @media (hover:hover){.lift:hover{translate:0 -2px;box-shadow:0 10px 24px -6px rgba(17,24,39,.08),0 0 0 1px rgba(15,118,110,.25)}}
      .live.pressed{scale:.98}
    }`;
  document.head.prepend(style);
});

// Home hero: switch between the three stages. All stages stay visible without this script.
document.addEventListener('DOMContentLoaded', () => {
  const tabs = [...document.querySelectorAll('.hero-tab')];
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-pressed', String(on));
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t) => t.addEventListener('click', () => select(t)));
  if (tabs.length) select(tabs[1]);
});

// Quiet falling particles, drawn only in empty space. Off for reduced motion.
document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30';
  document.body.appendChild(canvas);

  let w, h, dots = [], busy = [], frame = 0, last = 0;
  const make = (y) => ({ x: Math.random() * w, y, size: 2 + Math.random() * 3, speed: 12 + Math.random() * 22, phase: Math.random() * 6.28, alpha: .18 + Math.random() * .27 });
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = Array.from({ length: Math.min(60, Math.round(w / 22)) }, () => make(Math.random() * h));
  };
  const content = document.querySelectorAll('header, main :is(h1,h2,h3,h4,p,li,a,button,.border,input,select,textarea,details,iframe,span), footer :is(p,a,svg)');
  const measure = () => {
    busy = [...content].map((el) => el.getBoundingClientRect()).filter((r) => r.width && r.bottom > 0 && r.top < h);
  };
  const draw = (now) => {
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (frame++ % 6 === 0) measure();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0F766E';
    dots.forEach((d, i) => {
      d.y += d.speed * dt;
      if (d.y > h) dots[i] = make(-5);
      const x = d.x + Math.sin(now / 1400 + d.phase) * 8;
      if (busy.some((r) => x > r.left - 8 && x < r.right + 8 && d.y > r.top - 8 && d.y < r.bottom + 8)) return;
      ctx.globalAlpha = d.alpha;
      ctx.fillRect(x, d.y, d.size, d.size);
    });
    requestAnimationFrame(draw);
  };
  addEventListener('resize', resize);
  addEventListener('scroll', measure, { passive: true });
  resize();
  requestAnimationFrame(draw);
});

// WhatsApp chat box. Icons: Font Awesome Free brands (CC BY 4.0, fontawesome.com)
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('a.fixed[href^="https://wa.me/"]');
  if (!button) return;
  const number = '254110156986';
  const starters = [
    ['Start a new business', 'Hello NJIRU, I am starting a business and need help setting it up.'],
    ['Get a website or online shop', 'Hello NJIRU, I need a website or online shop for my business.'],
    ['Accept M-Pesa payments', 'Hello NJIRU, I want M-Pesa checkout for my business.'],
    ['Fix office Wi-Fi or network', 'Hello NJIRU, our office Wi-Fi or network needs attention.'],
    ['Automate repetitive work', 'Hello NJIRU, I would like to automate some repetitive work.'],
    ['Something else', 'Hello NJIRU, I have a question.']
  ];

  const panel = document.createElement('nav');
  panel.id = 'wa-menu';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'WhatsApp chat');
  panel.innerHTML = '<p>Ask us on WhatsApp</p><div class="wa-chips"></div>' +
    '<textarea id="wa-text" rows="3" maxlength="600" aria-label="Your question" placeholder="Type your question"></textarea>' +
    '<button type="button" class="wa-send">Continue to WhatsApp</button><small role="status">Press send in WhatsApp to deliver it.</small>';
  document.body.appendChild(panel);
  const input = panel.querySelector('textarea');
  const status = panel.querySelector('small');

  starters.forEach(([label, text]) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = label;
    chip.addEventListener('click', () => { input.value = text; input.focus(); });
    panel.querySelector('.wa-chips').appendChild(chip);
  });

  panel.querySelector('.wa-send').addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) { status.textContent = 'Please type your question first.'; input.focus(); return; }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    status.textContent = 'Press send in WhatsApp to deliver it.';
  });

  const toggle = (open) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.innerHTML = '<svg viewBox="0 0 448 512" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';
  button.classList.add('wa-fab');
  button.setAttribute('aria-controls', 'wa-menu');
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', (e) => { e.preventDefault(); toggle(panel.hidden); });
  document.addEventListener('click', (e) => { if (!panel.contains(e.target) && !button.contains(e.target)) toggle(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { toggle(false); button.focus(); } });

  const style = document.createElement('style');
  style.textContent = `
    a.wa-fab,html.dark a.wa-fab{width:3.5rem;height:3.5rem;border-radius:50%!important;border:0;background:#25D366;color:#fff;transition:box-shadow .25s}
    a.wa-fab:hover,a.wa-fab:focus-visible,a.wa-fab[aria-expanded=true]{background:#1EBE5A;box-shadow:0 0 0 4px rgba(37,211,102,.25),0 0 22px 6px rgba(37,211,102,.55)}
    #wa-menu{position:fixed;right:1.25rem;bottom:5.5rem;z-index:41;width:19rem;max-width:calc(100vw - 2.5rem);max-height:calc(100dvh - 7rem);overflow:auto;background:#fff;border:1px solid #E2E4DF;border-radius:8px;box-shadow:0 12px 32px rgba(17,24,39,.14);padding:.75rem}
    #wa-menu[hidden]{display:none}
    #wa-menu p{padding:0 0 .5rem;font-size:13px;font-weight:600;color:#111827}
    #wa-menu .wa-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.6rem}
    #wa-menu .wa-chips button{font-size:12px;padding:.3rem .6rem;border:1px solid #E2E4DF;border-radius:999px;color:#374151}
    #wa-menu textarea{width:100%;padding:.6rem;font-size:16px;border:1px solid #E2E4DF;border-radius:8px;background:#F8F8F6;color:#111827;resize:none}
    #wa-menu .wa-send{width:100%;margin:.5rem 0 .35rem;padding:.65rem;border-radius:8px;background:#25D366;color:#06351A;font-size:13px;font-weight:700}
    #wa-menu small{display:block;font-size:11px;color:#6B7280}
    html.dark #wa-menu{background:#111B2E;border-color:#26374F}
    html.dark #wa-menu p{color:#F3F6F8}
    html.dark #wa-menu .wa-chips button{border-color:#26374F;color:#C3CEDA}
    html.dark #wa-menu textarea{background:#0B1220;border-color:#26374F;color:#F3F6F8}`;
  document.head.appendChild(style);
});

// Footer: call to action, social icons and wordmark
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer');
  if (!footer) return;
  footer.classList.add('site-footer');

  const brand = footer.querySelector('a[href="index.html"]');
  if (brand) {
    const cta = document.createElement('a');
    cta.href = 'contact.html';
    cta.className = 'footer-cta';
    cta.textContent = 'Start a Project →';
    brand.parentElement.appendChild(cta);
  }

  const nav = footer.querySelector('nav');
  if (nav) {
    const whatsapp = nav.querySelector('a[href^="https://wa.me/"]');
    if (whatsapp) whatsapp.innerHTML = '<svg viewBox="0 0 448 512" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';
    nav.querySelectorAll('a[href*="linkedin.com"], a[href*="facebook.com"]').forEach((old) => old.remove());
    [['LinkedIn', 'https://www.linkedin.com/company/njiru-ke/', '<svg viewBox="0 0 448 512" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>'],
     ['Facebook', 'https://www.facebook.com/share/1CoiTC2uhk/', '<svg viewBox="0 0 320 512" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/></svg>']].forEach(([name, url, icon]) => {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.title = `NJIRU on ${name}`;
      a.setAttribute('aria-label', a.title);
      a.className = 'social inline-flex items-center justify-center w-7 h-7 border border-graphite-border bg-graphite-surface text-silver';
      a.style.borderRadius = '8px';
      a.innerHTML = icon;
      nav.insertBefore(a, whatsapp);
    });
  }

  const mark = document.createElement('div');
  mark.className = 'footer-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = 'NJIRU';
  footer.appendChild(mark);

  const style = document.createElement('style');
  style.textContent = `
    footer.site-footer{overflow:hidden;border-top:4px solid #2DD4BF;background:linear-gradient(rgba(94,234,212,.07) 1px,transparent 1px) 0 0/40px 40px,linear-gradient(90deg,rgba(94,234,212,.07) 1px,transparent 1px) 0 0/40px 40px,#062F2C}
    .site-footer :is(p,a,span){color:#CFE8E4}
    .site-footer a:hover{color:#5EEAD4}
    .site-footer svg path[stroke]{stroke:#fff}
    .site-footer svg line{stroke:#5EEAD4}
    .site-footer>div:first-of-type{padding-top:1.5rem;padding-bottom:.5rem}
    .site-footer .pb-8{padding-bottom:1rem}
    .site-footer .pt-6{padding-top:.75rem}
    .site-footer .border-b{border-color:rgba(94,234,212,.22)}
    .site-footer nav a.border{background:rgba(255,255,255,.06);border-color:rgba(94,234,212,.35);color:#5EEAD4}
    .site-footer nav a.social:hover{box-shadow:0 0 0 4px rgba(94,234,212,.18),0 0 22px 6px rgba(94,234,212,.35)}
    .site-footer .footer-cta{display:inline-block;margin-top:1rem;padding:.7rem 1.2rem;border-radius:8px;background:#5EEAD4;color:#062F2C;font-size:13px;font-weight:600}
    .site-footer .footer-cta:hover{color:#062F2C;box-shadow:0 0 22px rgba(94,234,212,.55)}
    .footer-mark{font-size:clamp(2.5rem,8vw,5rem);font-weight:700;line-height:.8;letter-spacing:.04em;text-align:center;white-space:nowrap;color:transparent;-webkit-text-stroke:1px rgba(94,234,212,.3);padding-bottom:.12em;user-select:none}`;
  document.head.appendChild(style);
});

// Theme toggle: the logo's diagonal splits light and dark. The choice is remembered.
(() => {
  const root = document.documentElement;
  try { if (localStorage.getItem('njiru-theme') === 'dark') root.classList.add('dark'); } catch (e) {}

  const d = 'html.dark';
  const on = (names, css) => names.map((n) => `${d} [class~="${n}"]`).join(',') + `{${css}}`;
  const style = document.createElement('style');
  style.textContent = `
    ${d}{background:#0B1220;color-scheme:dark}
    ${on(['bg-graphite-bg'], 'background-color:#0B1220')}
    ${on(['bg-graphite-bg/95'], 'background-color:rgba(11,18,32,.95)')}
    ${on(['bg-graphite-surface'], 'background-color:#111B2E')}
    ${on(['bg-graphite-elevated'], 'background-color:#18253B')}
    ${on(['border-graphite-border'], 'border-color:#26374F')}
    ${d} [class~="divide-graphite-border"]>*{border-color:#26374F}
    ${on(['text-ink-primary'], 'color:#F3F6F8')}
    ${on(['text-ink-secondary'], 'color:#C3CEDA')}
    ${on(['text-ink-muted'], 'color:#8C9BB0')}
    ${on(['text-silver'], 'color:#2DD4BF')}
    ${d} nav [data-nav-page].text-ink-primary{color:#2DD4BF}
    ${d} .bg-silver,${d} input:checked+*{color:#fff!important}
    ${d} header svg path[stroke]{stroke:#F3F6F8}
    ${d} header svg line{stroke:#2DD4BF}
    ${d} .drafting-grid{opacity:.12}
    .theme-toggle{flex:none;height:36px;padding:0 10px;display:inline-flex;align-items:center;gap:8px;border:1px solid #0F766E}
    .theme-toggle::before{content:"";width:18px;height:18px;border:1px solid #0F766E;border-radius:4px;background:linear-gradient(to top right,#0B1220 44%,#2DD4BF 44% 56%,#F8F8F6 56%);transition:transform .45s}
    .theme-toggle::after{content:"Night mode";white-space:nowrap;font:500 12px 'IBM Plex Mono',monospace;color:#111827}
    .theme-toggle:hover,.theme-toggle:focus-visible{box-shadow:0 0 0 3px rgba(15,118,110,.2),0 0 16px rgba(45,212,191,.55)}
    ${d} .theme-toggle::after{content:"Day mode";color:#F3F6F8}
    ${d} .theme-toggle::before{transform:rotate(180deg)}
    @media (prefers-reduced-motion:reduce){.theme-toggle::before{transition:none}}`;
  document.head.appendChild(style);

  const addButton = () => {
    const menu = document.getElementById('mobile-menu-btn');
    if (!menu) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Night mode');
    button.title = 'Night mode: on or off';
    button.setAttribute('aria-pressed', String(root.classList.contains('dark')));
    button.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      button.setAttribute('aria-pressed', String(dark));
      try { localStorage.setItem('njiru-theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
    menu.parentElement.insertBefore(button, menu);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
})();

// A hanging "Need help?" tag over the WhatsApp button
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('a.wa-fab');
  if (!button) return;
  const tag = document.createElement('button');
  tag.type = 'button';
  tag.className = 'help-tag';
  tag.textContent = 'Need help?';
  document.body.appendChild(tag);
  tag.addEventListener('click', (e) => { e.stopPropagation(); button.click(); });

  const style = document.createElement('style');
  style.textContent = `
    .help-tag{position:fixed;right:.75rem;bottom:6.4rem;z-index:40;padding:.45rem .75rem;border-radius:8px;background:#fff;border:2px solid #25D366;color:#111827;font-size:13px;font-weight:700;box-shadow:0 0 16px rgba(37,211,102,.55);transform-origin:50% -18px;animation:swing 2.8s ease-in-out infinite}
    .help-tag::after{content:"";position:absolute;left:50%;top:100%;width:2px;height:18px;background:#25D366}
    a.wa-fab[aria-expanded=true]~.help-tag{display:none}
    a.wa-fab{animation:glow 2s ease-in-out infinite}
    @keyframes swing{0%,100%{rotate:-5deg}50%{rotate:5deg}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px 2px rgba(37,211,102,.45)}50%{box-shadow:0 0 24px 9px rgba(37,211,102,.7)}}
    @media (prefers-reduced-motion:reduce){.help-tag,a.wa-fab{animation:none;box-shadow:0 0 16px 4px rgba(37,211,102,.55)}}`;
  document.head.appendChild(style);
});


// plan-prefill: "Ask about" on the pricing page fills in the contact form
document.addEventListener('DOMContentLoaded', () => {
  const plans = {
    starter: ['Specific Service', 'I am interested in the Starter website package (from KES 15,000).'],
    business: ['CONNECT', 'I am interested in the Business website package (from KES 35,000).'],
    shop: ['CONNECT', 'I am interested in the Shop package with M-Pesa checkout (from KES 70,000).'],
    custom: ['SCALE', 'I would like a quote for a Custom project.'],
    establish: ['Starting', 'I would like a quote for ESTABLISH business setup.'],
    care: ['NJIRU Care', 'I would like a quote for NJIRU Care support.']
  };
  const plan = plans[new URLSearchParams(location.search).get('plan')];
  const box = document.getElementById('contact-context');
  if (!plan || !box) return;
  const list = document.getElementById('contact-pathway');
  const option = list && [...list.options].find((o) => o.value.startsWith(plan[0]));
  if (option) list.value = option.value;
  box.value = plan[1];
  box.dispatchEvent(new Event('input', { bubbles: true }));
  document.getElementById('contact-form').scrollIntoView();
  document.getElementById('contact-name').focus({ preventScroll: true });
});
