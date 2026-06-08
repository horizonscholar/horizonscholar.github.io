/* global SITE_CONTENT */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const c = window.SITE_CONTENT;
  if (!c) return;

  // Theme (liquid glass switch)
  const THEME_KEY = 'hs_theme';
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const systemPrefersDark = () =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  const storedTheme = (() => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  })();

  setTheme(storedTheme || (systemPrefersDark() ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
    });
  }

  // Map content keys -> DOM
  const contentBindings = {
    pill: c.hero.pill,
    heroTitle: c.hero.title,
    heroSubtitle: c.hero.subtitle,
    primaryCta: c.hero.primaryCta,
    secondaryCta: c.hero.secondaryCta,
    stat1Num: c.hero.stats[0].num,
    stat1Label: c.hero.stats[0].label,
    stat2Num: c.hero.stats[1].num,
    stat2Label: c.hero.stats[1].label,
    stat3Num: c.hero.stats[2].num,
    stat3Label: c.hero.stats[2].label,
    cardBadge: c.hero.card.badge,
    cardHeadline: c.hero.card.headline,
    cardNote: c.hero.card.note,
    cardCta: c.hero.card.cta,

    programTitle: c.program.title,
    programIntro: c.program.intro,
    programCard1Title: c.program.cards[0].title,
    programCard1Body: c.program.cards[0].body,
    programCard2Title: c.program.cards[1].title,
    programCard2Body: c.program.cards[1].body,
    programCard3Title: c.program.cards[2].title,
    programCard3Body: c.program.cards[2].body,

    pricingTitle: c.pricing.title,
    pricingIntro: c.pricing.intro,
    pricingEyebrow: c.pricing.eyebrow,
    pricingHeadline: c.pricing.headline,
    pricingSub: c.pricing.sub,
    calcLabel: c.pricing.calcLabel,
    calcUnitsWord: c.pricing.calcUnitsWord,
    pricingFineprint: c.pricing.fineprint,
    tableCol1: c.pricing.tableCol1,
    tableCol2: c.pricing.tableCol2,
    scheduleTitle: c.pricing.scheduleTitle,
    scheduleBody: c.pricing.scheduleBody,

    syllabusTitle: c.syllabus.title,
    syllabusIntro: c.syllabus.intro,

    materialsTitle: c.materials.title,
    materialsIntro: c.materials.intro,
    materialsCard1Title: c.materials.cards[0].title,
    materialsCard1Body: c.materials.cards[0].body,
    materialsCard2Title: c.materials.cards[1].title,
    materialsCard2Body: c.materials.cards[1].body,
    materialsCard3Title: c.materials.cards[2].title,
    materialsCard3Body: c.materials.cards[2].body,

    locationTitle: c.location.title,
    locationIntro: c.location.intro,
    locationCardTitle: c.location.cardTitle,
    locationAddress: c.location.address,
    locationBody: c.location.body,
    locationCta: c.location.cta,
    detailsTitle: c.location.detailsTitle,
    comingSoonTitle: c.location.comingSoonTitle,
    comingSoonBody: c.location.comingSoonBody,

    aboutTitle: c.about.title,
    aboutIntro: c.about.intro,
    arnavName: c.about.arnav.name,
    arnavTag: c.about.arnav.tag,
    arnavBio: c.about.arnav.bio,
    vyomName: c.about.vyom.name,
    vyomTag: c.about.vyom.tag,
    vyomBio: c.about.vyom.bio,

    // Contact section
    contactTitle: c.contact.title,
    contactIntro: c.contact.intro,
    contactEmail: c.contact.email,
    contactPhone: c.contact.phone,
    contactEmailLabel: c.contact.emailLabel,
    contactPhoneLabel: c.contact.phoneLabel,
    contactNote: c.contact.note,

    signupTitle: c.signup.title,
    signupBody: c.signup.body,
    signupOpenFormLabel: c.signup.openFormLabel,
    signupButton: c.signup.button,

    footerTitle: c.footer.title,
    footerSub: c.footer.sub,
    siteCredit: c.meta.siteCredit,
  };

  $$('[data-content]').forEach((el) => {
    const key = el.getAttribute('data-content');
    if (!key) return;
    const value = contentBindings[key];
    if (value === undefined) return;
    el.textContent = value;
  });

  // Update email href dynamically from content
  const contactEmailLink = $('#contactEmailLink');
  if (contactEmailLink && c.contact.email) {
    contactEmailLink.href = `mailto:${c.contact.email}`;
  }

  // Update phone href dynamically from content
  const contactPhoneLink = $('#contactPhoneLink');
  if (contactPhoneLink && c.contact.phone) {
    const digits = c.contact.phone.replace(/[^0-9]/g, '');
    contactPhoneLink.href = `tel:+${digits}`;
  }

  // Hero highlights chips
  const heroHighlights = $('#heroHighlights');
  if (heroHighlights) {
    heroHighlights.innerHTML = c.hero.card.highlights
      .map(
        (t) => `
        <div class="chip" data-build>
          <div class="chip__dot" aria-hidden="true"></div>
          <div class="chip__text">${escapeHtml(t)}</div>
        </div>
      `
      )
      .join('');
  }

  // Syllabus courses (6th, 7th, 8th) — always visible (is-built, no nested data-build)
  const syllabusCourses = $('#syllabusCourses');
  if (syllabusCourses && Array.isArray(c.syllabus.courses)) {
    syllabusCourses.innerHTML = c.syllabus.courses
      .map((course) => {
        const unitsHtml = course.units.map((t) => `<li>${escapeHtml(t)}</li>`).join('');

        let prereqHtml;
        if (course.prerequisitesAsText) {
          prereqHtml = course.prerequisites
            .map((t) => `<p class="syllabusCard__text">${escapeHtml(t)}</p>`)
            .join('');
        } else {
          prereqHtml = `<ul class="syllabusCard__bullets">${course.prerequisites
            .map((t) => `<li>${escapeHtml(t)}</li>`)
            .join('')}</ul>`;
        }

        return `
          <article class="syllabusCard tile tile--big is-built" id="${escapeHtml(course.id)}">
            <h3>${escapeHtml(course.title)}</h3>
            <p>${escapeHtml(course.intro)}</p>
            <h4 class="syllabusCard__label">Students will learn about:</h4>
            <ul class="syllabusCard__bullets">${unitsHtml}</ul>
            <div class="divider"></div>
            <h4 class="syllabusCard__label">${escapeHtml(course.prerequisitesTitle)}</h4>
            ${prereqHtml}
            <div class="divider"></div>
            <h4 class="syllabusCard__label">Age Requirements:</h4>
            <p class="syllabusCard__text">${escapeHtml(course.ageRequirements)}</p>
            <div class="divider"></div>
            <p class="syllabusCard__dates"><strong>${escapeHtml(c.syllabus.datesNote)}</strong></p>
          </article>
        `;
      })
      .join('');
  }

  // FAQ accordion
  const faqList = $('#faqList');
  if (faqList && Array.isArray(c.contact.faqs)) {
    faqList.innerHTML = c.contact.faqs
      .map(
        (item, i) => `
        <div class="faq__item" data-build>
          <button
            class="faq__q"
            type="button"
            aria-expanded="false"
            aria-controls="faq-answer-${i}"
            id="faq-btn-${i}"
          >
            <span>${escapeHtml(item.q)}</span>
            <span class="faq__chevron" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </span>
          </button>
          <div
            class="faq__a"
            id="faq-answer-${i}"
            role="region"
            aria-labelledby="faq-btn-${i}"
            hidden
          >${escapeHtml(item.a)}</div>
        </div>
      `
      )
      .join('');

    // Accordion toggle
    faqList.addEventListener('click', (e) => {
      const btn = e.target instanceof Element ? e.target.closest('.faq__q') : null;
      if (!btn) return;
      const item = btn.closest('.faq__item');
      const answer = item?.querySelector('.faq__a');
      if (!answer) return;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Close all others
      $$('.faq__q', faqList).forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        b.closest('.faq__item')?.querySelector('.faq__a')?.setAttribute('hidden', '');
      });
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.removeAttribute('hidden');
      }
    });
  }

  // Google Form link + embed
  const formUrl = c.meta?.googleFormUrl;
  if (formUrl) {
    const formLink = $('#googleFormLink');
    const formEmbed = $('#googleFormEmbed');
    if (formLink) formLink.href = formUrl;
    if (formEmbed) formEmbed.src = `${formUrl}?embedded=true`;
  }

  // Details list
  const detailsList = $('#detailsList');
  if (detailsList) {
    detailsList.innerHTML = c.location.details
      .map(
        (t) => `
        <div class="li" data-build>
          <div class="li__icon" aria-hidden="true"></div>
          <div class="li__text">${escapeHtml(t)}</div>
        </div>
      `
      )
      .join('');
  }

  // Signup steps
  const signupList = $('#signupList');
  if (signupList) {
    signupList.innerHTML = c.signup.steps
      .map(
        (t) => `
        <div class="li" data-build>
          <div class="li__icon" aria-hidden="true"></div>
          <div class="li__text">${escapeHtml(t)}</div>
        </div>
      `
      )
      .join('');
  }

  // Pricing rows table
  const rows = $('#pricingRows');
  if (rows) {
    rows.innerHTML = c.pricing.rows
      .map((r) => {
        const left = r.label ? `${r.label} <span class="muted">(6)</span>` : `${r.units} unit${r.units === 1 ? '' : 's'}`;
        return `
          <div class="table__row" data-build>
            <div><b>${left}</b></div>
            <div><b>$${r.total}</b></div>
          </div>
        `;
      })
      .join('');
  }

  // Maps link
  const maps = $('#mapsLink');
  if (maps) {
    const q = encodeURIComponent(c.meta.mapsQuery || c.location.address);
    maps.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  // Pricing slider
  const unitsRange = $('#unitsRange');
  const unitsValue = $('#unitsValue');
  const totalPrice = $('#totalPrice');
  const totals = new Map(c.pricing.rows.map((r) => [r.units, r.total]));

  function updatePrice() {
    const units = clamp(parseInt(unitsRange?.value || '1', 10) || 1, 1, 6);
    if (unitsValue) unitsValue.textContent = String(units);
    const t = totals.get(units) ?? units * 90;
    if (totalPrice) totalPrice.textContent = `$${t}`;
  }
  if (unitsRange) {
    unitsRange.addEventListener('input', updatePrice, { passive: true });
    updatePrice();
  }

  // Nav toggle (mobile)
  const toggle = $('.nav__toggle');
  const navLinks = $('[data-nav-links]');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // close on click
    navLinks.addEventListener('click', (e) => {
      const a = e.target instanceof Element ? e.target.closest('a') : null;
      if (!a) return;
      navLinks.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    });
  }

  // "Build itself" animation (scroll-triggered)
  const buildEls = $$('[data-build]');
  buildEls.forEach((el, i) => {
    el.setAttribute('data-stagger', String((i % 3) + 1));
  });

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-built');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -10% 0px' }
    );
    buildEls.forEach((el) => io.observe(el));
  } else {
    buildEls.forEach((el) => el.classList.add('is-built'));
  }

  // Prime above-the-fold immediately (so initial load feels snappy)
  requestAnimationFrame(() => {
    $$('header[data-build], .hero [data-build]').forEach((el) => el.classList.add('is-built'));
  });

  // Helpers
  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }
})();
