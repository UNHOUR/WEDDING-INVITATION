(function () {
  'use strict';

  const WEDDING_DATE = new Date('2026-06-14T16:00:00');

  function init() {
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

    // file:// or reduced-motion: auto-open so the site is never stuck
    if (window.location.protocol === 'file:' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(openEnvelope, 600);
    }
  }

  // ── Countdown Timer ──────────────────────────────────────────
  function initCountdown() {
    function updateCountdown() {
      const ids = ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'];
      const els = ids.map((id) => document.getElementById(id));
      if (els.some((el) => !el)) return;

      const diff = WEDDING_DATE - new Date();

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

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    const sections = document.querySelectorAll('section[id], header[id]');
    const navItems = navLinks.querySelectorAll('a');

    function highlightNav() {
      const scrollY = window.scrollY + 120;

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
