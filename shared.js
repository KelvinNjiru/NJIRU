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

  const sendLeadToSheet = (payload) => {
    if (!LEAD_WEB_APP_URL) return;
    fetch(LEAD_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  };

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

    const sendCurrentLead = () => {
      const { statusLabel, pathway, name, phone, context } = getFormValues();
      sendLeadToSheet({
        venture: 'NJIRU',
        name,
        whatsapp: phone,
        selection: pathway,
        details: context || "I'd like to discuss how NJIRU can help with this.",
        location: statusLabel
      });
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

    if ($('wa-inquiry-btn')) $('wa-inquiry-btn').addEventListener('click', sendCurrentLead);
    if ($('email-inquiry-btn')) $('email-inquiry-btn').addEventListener('click', sendCurrentLead);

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

// Ease blocks into view on scroll. Content stays visible if this script doesn't run.
document.addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const all = [...document.querySelectorAll('main section:not(:first-of-type) :is(h2, .grid > *, article, details), main > div > article')];
  document.querySelectorAll('.faq-trigger').forEach((b) => all.push(b.parentElement));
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
    if (el.parentElement.closest('article')) return false;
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
  document.head.prepend(style);
});
