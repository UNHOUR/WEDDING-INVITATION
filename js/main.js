(function () {
  'use strict';

  const C = window.WEDDING_CONTENT || {};

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function multiline(str) {
    return esc(str).replace(/\n/g, '<br>');
  }

  function setMultiline(el, str) {
    if (el) el.innerHTML = multiline(str);
  }

  // ── Apply editable content from content.js ───────────────────
  function applyContent() {
    const couple = C.couple || {};
    const meta = C.meta || {};
    const date = C.weddingDate || {};
    const envelope = C.envelope || {};
    const hero = C.hero || {};
    const story = C.story || {};
    const details = C.details || {};
    const schedule = C.schedule || {};
    const dressCode = C.dressCode || {};
    const rsvp = C.rsvp || {};
    const footer = C.footer || {};

    const fullNames = `${couple.name1 || ''} & ${couple.name2 || ''}`;

    // Meta
    if (meta.title) document.title = meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && meta.description) metaDesc.setAttribute('content', meta.description);

    // Envelope
    const mono1 = document.querySelector('.monogram-letter:first-child');
    const mono2 = document.querySelector('.monogram-letter:last-child');
    if (mono1 && couple.monogram1) mono1.textContent = couple.monogram1;
    if (mono2 && couple.monogram2) mono2.textContent = couple.monogram2;

    const waxSeal = document.querySelector('.wax-seal span');
    if (waxSeal && couple.waxSeal) waxSeal.textContent = couple.waxSeal;

    const letterPreview = document.querySelector('.letter-preview');
    if (letterPreview && envelope.letterPreview) letterPreview.textContent = envelope.letterPreview;

    const envelopeCta = document.getElementById('envelope-cta');
    if (envelopeCta && envelope.clickPrompt) envelopeCta.textContent = envelope.clickPrompt;

    const envelopeNames = document.querySelector('.envelope-names');
    if (envelopeNames && couple.name1 && couple.name2) {
      envelopeNames.innerHTML = `${esc(couple.name1)} <span>&</span> ${esc(couple.name2)}`;
    }

    // Navigation
    const navLinks = document.getElementById('nav-links');
    if (navLinks && Array.isArray(C.nav)) {
      navLinks.innerHTML = C.nav.map((item) =>
        `<li><a href="#${esc(item.id)}">${esc(item.label)}</a></li>`
      ).join('');
    }

    // Hero
    const heroEyebrow = document.querySelector('.hero-eyebrow');
    if (heroEyebrow && hero.eyebrow) heroEyebrow.textContent = hero.eyebrow;

    const nameFirst = document.querySelector('.name-first');
    const nameSecond = document.querySelector('.name-second');
    if (nameFirst && couple.name1) nameFirst.textContent = couple.name1;
    if (nameSecond && couple.name2) nameSecond.textContent = couple.name2;

    const heroTagline = document.querySelector('.hero-tagline');
    if (heroTagline && hero.tagline) setMultiline(heroTagline, hero.tagline);

    const heroDate = document.querySelector('.hero-date');
    if (heroDate && date.heroLine1) {
      heroDate.innerHTML = `${esc(date.heroLine1)}<br><span class="hero-year">${esc(date.heroLine2 || '')}</span>`;
    }

    // Story
    const storyTitle = document.querySelector('#story .section-title');
    if (storyTitle && story.title) storyTitle.textContent = story.title;

    const storyTimeline = document.querySelector('.story-timeline');
    if (storyTimeline && Array.isArray(story.chapters)) {
      storyTimeline.innerHTML = story.chapters.map((ch) => `
        <article class="story-card">
          <span class="story-year">${esc(ch.year)}</span>
          <h3>${esc(ch.heading)}</h3>
          <p>${esc(ch.text)}</p>
        </article>
      `).join('');
    }

    // Details
    const detailsTitle = document.querySelector('#details .section-title');
    if (detailsTitle && details.title) detailsTitle.textContent = details.title;

    const detailsGrid = document.querySelector('.details-grid');
    if (detailsGrid && Array.isArray(details.cards)) {
      detailsGrid.innerHTML = details.cards.map((card) => `
        <article class="detail-card">
          <div class="detail-icon" aria-hidden="true">${esc(card.icon)}</div>
          <h3>${esc(card.heading)}</h3>
          <p class="detail-time">${esc(card.time)}</p>
          <p class="detail-venue">${esc(card.venue)}</p>
          <p class="detail-address">${multiline(card.address)}</p>
        </article>
      `).join('');
    }

    const mapLabel = document.querySelector('.map-placeholder p');
    const mapLink = document.querySelector('.map-placeholder a');
    if (mapLabel && details.mapLabel) mapLabel.textContent = details.mapLabel;
    if (mapLink) {
      if (details.mapUrl) mapLink.href = details.mapUrl;
      if (details.mapButton) mapLink.textContent = details.mapButton;
    }

    // Schedule
    const scheduleTitle = document.querySelector('#schedule .section-title');
    if (scheduleTitle && schedule.title) scheduleTitle.textContent = schedule.title;

    const scheduleList = document.querySelector('.schedule-list');
    if (scheduleList && Array.isArray(schedule.events)) {
      scheduleList.innerHTML = schedule.events.map((ev) => `
        <li class="schedule-item">
          <time datetime="${esc(ev.datetime)}">${esc(ev.time)}</time>
          <div class="schedule-content">
            <h3>${esc(ev.heading)}</h3>
            <p>${esc(ev.text)}</p>
          </div>
        </li>
      `).join('');
    }

    // Dress code
    const dressTitle = document.querySelector('#dress-code .section-title');
    if (dressTitle && dressCode.title) dressTitle.textContent = dressCode.title;

    const dressHeading = document.querySelector('.dress-code-heading');
    if (dressHeading && dressCode.heading) dressHeading.textContent = dressCode.heading;

    const dressDesc = document.querySelector('.dress-code-card > p:not(.dress-code-heading):not(.dress-code-note)');
    if (dressDesc && dressCode.description) dressDesc.textContent = dressCode.description;

    const dressNote = document.querySelector('.dress-code-note');
    if (dressNote && dressCode.note) dressNote.textContent = dressCode.note;

    const colorPalette = document.querySelector('.color-palette');
    if (colorPalette && Array.isArray(dressCode.colors)) {
      colorPalette.innerHTML = dressCode.colors.map((c) =>
        `<span class="swatch" style="--swatch: ${esc(c.hex)}" title="${esc(c.name)}"></span>`
      ).join('');
    }

    // RSVP
    const rsvpTitle = document.querySelector('#rsvp .section-title');
    if (rsvpTitle && rsvp.title) rsvpTitle.textContent = rsvp.title;

    const rsvpDeadline = document.querySelector('.rsvp-deadline');
    if (rsvpDeadline && rsvp.deadline) {
      rsvpDeadline.innerHTML = `${esc(rsvp.deadlinePrefix || 'Kindly respond by')} <strong>${esc(rsvp.deadline)}</strong>`;
    }

    const form = C.rsvp?.form || {};
    const setLabel = (forId, text) => {
      const label = document.querySelector(`label[for="${forId}"]`);
      if (label && text) label.textContent = text;
    };
    const setPlaceholder = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.placeholder = text;
    };

    setLabel('guest-name', form.nameLabel);
    setPlaceholder('guest-name', form.namePlaceholder);
    setLabel('guest-email', form.emailLabel);
    setPlaceholder('guest-email', form.emailPlaceholder);
    setLabel('dietary', form.dietaryLabel);
    setPlaceholder('dietary', form.dietaryPlaceholder);
    setLabel('message', form.messageLabel);
    setPlaceholder('message', form.messagePlaceholder);

    const guestsLabel = document.querySelector('label[for="guest-count"]');
    if (guestsLabel && form.guestsLabel) guestsLabel.textContent = form.guestsLabel;

    const attendingLegend = document.querySelector('#rsvp legend');
    if (attendingLegend && form.attendingLegend) attendingLegend.textContent = form.attendingLegend;

    const yesLabel = document.querySelector('.radio-label input[value="yes"] + span');
    const noLabel = document.querySelector('.radio-label input[value="no"] + span');
    if (yesLabel && form.attendingYes) yesLabel.textContent = form.attendingYes;
    if (noLabel && form.attendingNo) noLabel.textContent = form.attendingNo;

    const guestSelect = document.getElementById('guest-count');
    if (guestSelect && Array.isArray(form.guestOptions)) {
      guestSelect.innerHTML = form.guestOptions.map((opt, i) =>
        `<option value="${i + 1}">${esc(opt)}</option>`
      ).join('');
    }

    const submitBtn = document.querySelector('#rsvp-form button[type="submit"]');
    if (submitBtn && rsvp.submitButton) submitBtn.textContent = rsvp.submitButton;

    const successTitle = document.querySelector('#rsvp-success h3');
    const successMsg = document.querySelector('#rsvp-success p:not(.success-icon)');
    if (successTitle && rsvp.successTitle) successTitle.textContent = rsvp.successTitle;
    if (successMsg && rsvp.successMessage) successMsg.textContent = rsvp.successMessage;

    // Footer
    const footerNames = document.querySelector('.footer-names');
    if (footerNames) footerNames.textContent = fullNames;

    const footerDate = document.querySelector('.footer-date');
    if (footerDate && date.footer) footerDate.textContent = date.footer;

    const footerQuote = document.querySelector('.footer-quote');
    if (footerQuote && footer.quote) footerQuote.textContent = footer.quote;
  }

  function getWeddingDate() {
    const iso = C.weddingDate?.iso || '2026-06-14T16:00:00';
    return new Date(iso);
  }

  function init() {
    applyContent();
    initEnvelope();
    initCountdown();
    initNavigation();
    initRsvp();
    initMusic();
  }

  // ── Envelope Reveal ──────────────────────────────────────────
  function initEnvelope() {
    const overlay = document.getElementById('envelope-overlay');
    const envelope = document.getElementById('envelope');
    const mainSite = document.getElementById('main-site');

    if (!overlay || !envelope || !mainSite) return;

    let envelopeOpened = false;

    function openEnvelope() {
      if (envelopeOpened) return;
      envelopeOpened = true;
      overlay.classList.add('opening');
      envelope.classList.add('opened');

      setTimeout(() => {
        overlay.classList.add('dismissed');
        mainSite.classList.remove('hidden');
        mainSite.classList.add('visible');
        initScrollReveal();
      }, 1800);
    }

    overlay.addEventListener('click', openEnvelope);
    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });

    if (window.location.protocol === 'file:' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(openEnvelope, 600);
    }
  }

  // ── Countdown Timer ──────────────────────────────────────────
  function initCountdown() {
    const weddingDate = getWeddingDate();

    function updateCountdown() {
      const ids = ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'];
      const els = ids.map((id) => document.getElementById(id));
      if (els.some((el) => !el)) return;

      const diff = weddingDate - new Date();

      if (diff <= 0) {
        els.forEach((el) => { el.textContent = '00'; });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      els[0].textContent = String(days).padStart(2, '0');
      els[1].textContent = String(hours).padStart(2, '0');
      els[2].textContent = String(mins).padStart(2, '0');
      els[3].textContent = String(secs).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ── Navigation ───────────────────────────────────────────────
  function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    const sections = document.querySelectorAll('section[id], header[id]');

    function highlightNav() {
      const scrollY = window.scrollY + 120;
      const navItems = navLinks.querySelectorAll('a');

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
          navItems.forEach((item) => {
            item.style.color = item.getAttribute('href') === `#${id}`
              ? 'var(--gold)'
              : '';
          });
        }
      });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });
  }

  // ── Scroll Reveal ────────────────────────────────────────────
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(
      '.lace-invitation, .story-card, .detail-card, .schedule-item, .dress-code-card, .rsvp-form'
    );

    revealElements.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ── RSVP Form ───────────────────────────────────────────────
  function initRsvp() {
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpSuccess = document.getElementById('rsvp-success');

    if (!rsvpForm || !rsvpSuccess) return;

    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      rsvpForm.style.display = 'none';
      rsvpSuccess.classList.remove('hidden');
      rsvpSuccess.style.opacity = '0';
      requestAnimationFrame(() => {
        rsvpSuccess.style.transition = 'opacity 0.6s ease';
        rsvpSuccess.style.opacity = '1';
      });
    });
  }

  // ── Background Music Toggle ──────────────────────────────────
  function initMusic() {
    const musicToggle = document.getElementById('music-toggle');
    if (!musicToggle) return;

    const iconOn = musicToggle.querySelector('.icon-music-on');
    const iconOff = musicToggle.querySelector('.icon-music-off');
    let audioCtx = null;
    let isPlaying = false;
    let oscillators = [];

    function createAmbientMusic() {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const notes = [261.63, 329.63, 392.0, 523.25];
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = 0.04;
      gainNode.connect(audioCtx.destination);

      notes.forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const oscGain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        oscGain.gain.value = 0.15 / notes.length;
        osc.connect(oscGain);
        oscGain.connect(gainNode);
        osc.start();
        oscillators.push(osc);
      });

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.value = 0.1;
      lfoGain.gain.value = 0.01;
      lfo.connect(lfoGain);
      lfoGain.connect(gainNode.gain);
      lfo.start();
      oscillators.push(lfo);
    }

    function stopMusic() {
      oscillators.forEach((osc) => {
        try { osc.stop(); } catch (_) { /* already stopped */ }
      });
      oscillators = [];
      if (audioCtx) {
        audioCtx.close();
        audioCtx = null;
      }
    }

    musicToggle.addEventListener('click', () => {
      if (isPlaying) {
        stopMusic();
        isPlaying = false;
        iconOn.classList.remove('hidden');
        iconOff.classList.add('hidden');
      } else {
        createAmbientMusic();
        isPlaying = true;
        iconOn.classList.add('hidden');
        iconOff.classList.remove('hidden');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
