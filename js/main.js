(function () {
  'use strict';

  const WEDDING_DATE = new Date('2026-06-14T16:00:00');

  // ── Envelope Reveal ──────────────────────────────────────────
  const overlay = document.getElementById('envelope-overlay');
  const envelope = document.getElementById('envelope');
  const mainSite = document.getElementById('main-site');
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

  // ── Countdown Timer ──────────────────────────────────────────
  function updateCountdown() {
    const now = new Date();
    const diff = WEDDING_DATE - now;

    if (diff <= 0) {
      ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'].forEach((id) => {
        document.getElementById(id).textContent = '00';
      });
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ── Navigation ───────────────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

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

  // ── Smooth active nav highlight ──────────────────────────────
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

  // ── Scroll Reveal ────────────────────────────────────────────
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(
      '.story-card, .detail-card, .schedule-item, .dress-code-card, .rsvp-form'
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
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');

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

  // ── Background Music Toggle ──────────────────────────────────
  const musicToggle = document.getElementById('music-toggle');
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

    notes.forEach((freq, i) => {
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
})();
