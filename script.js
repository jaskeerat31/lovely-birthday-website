/* ============================================
   Premium Cinematic Birthday — Script
   ============================================ */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TIMELINE_DATA = [
    { emoji: '❤️', title: 'We Met', text: 'The day the universe quietly rearranged itself so our paths could cross.' },
    { emoji: '😊', title: 'We Laughed', text: 'Your laugh became my favorite sound — brighter than any melody.' },
    { emoji: '💋', title: 'We Kissed', text: 'A moment that felt like time stood still, just for us.' },
    { emoji: '📸', title: 'We Created Memories', text: 'Every photo, every adventure — treasures I hold close to my heart.' },
    { emoji: '❤️', title: 'Forever', text: 'The best chapter hasn\'t been written yet — and I can\'t wait to live it with you.' }
  ];

  const MEMORY_DATA = [
    { icon: '🌅', title: 'Morning Light', text: 'Waking up knowing you exist makes every day worth it.' },
    { icon: '🎶', title: 'Our Song', text: 'Every melody reminds me of the way you smile when you\'re happy.' },
    { icon: '🏠', title: 'Home', text: 'You are my home — wherever we are, as long as we\'re together.' },
    { icon: '✨', title: 'Little Things', text: 'The way you laugh, the way you care — the little things that mean everything.' },
    { icon: '🌙', title: 'Stargazing', text: 'Under the same sky, dreaming the same dreams of forever.' },
    { icon: '💫', title: 'Adventures', text: 'Every journey is better with you by my side.' }
  ];

  const STORY_DATA = [
    { title: 'The First Glance', text: 'I still remember the first time I saw you — how the world seemed to pause, and everything else faded into the background. In that moment, I knew something extraordinary was beginning.' },
    { title: 'Laughter & Light', text: 'Your smile could illuminate the darkest room. Every joke, every giggle, every shared moment of joy became a thread in the tapestry of us.' },
    { title: 'Quiet Evenings', text: 'Some of my favorite memories aren\'t grand adventures — they\'re the quiet evenings, just you and me, talking about everything and nothing at all.' },
    { title: 'Building Dreams', text: 'Together we started building something beautiful — a future filled with love, laughter, and endless possibilities. Every plan we make includes you.' },
    { title: 'Forever & Always', text: 'You said yes to forever, and my heart has been singing ever since. Today, on your birthday, I celebrate the greatest gift life ever gave me — you.' }
  ];

  const LETTER_DATA = [
    {
      greeting: 'My Dearest Lovely,',
      body: 'Every day with you feels like home. You are the calm in my chaos, the light in my darkness, and the reason I believe in magic. I fall in love with you more with every sunrise.',
      sign: 'Forever yours, Jaskeerat'
    },
    {
      greeting: 'To My Beautiful Fiancée,',
      body: 'Thank you for choosing us. Thank you for every smile, every tear, every moment of patience and love. You make me want to be the best version of myself — for you, always for you.',
      sign: 'With all my love, Jaskeerat'
    },
    {
      greeting: 'My Forever Love,',
      body: 'On this special day, I want you to know that you are my greatest adventure, my safest place, and my happiest thought. Happy Birthday, my love. Here\'s to every birthday we\'ll celebrate together.',
      sign: 'Yours eternally, Jaskeerat'
    }
  ];

  const POLAROID_CAPTIONS = [
    'Us', 'Always', 'Together', 'My Love', 'Forever', 'Happy Days',
    'Sweet Moments', 'Just Us', 'My Heart', 'Beautiful'
  ];

  const INTRO_LINES = [
    { id: 'intro-line-1', text: 'Every love story is beautiful...', delay: 800 },
    { id: 'intro-line-2', text: 'But ours is my favorite.', delay: 2800 },
    { id: 'intro-line-3', text: 'Happy Birthday', delay: 4800 },
    { id: 'intro-line-4', text: 'Lovely ❤️', delay: 6000 }
  ];

  const state = {
    photos: [],
    lightboxIndex: 0,
    lightboxPhotos: [],
    lettersRead: [false, false, false],
    currentLetterIndex: -1,
    giftOpened: false,
    finaleStarted: false,
    animationsPaused: false,
    skyRunning: true,
    introSkipped: false
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ---- Utilities ---- */
  function imageExists(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  async function discoverPhotos() {
    const extensions = ['jpeg', 'jpg', 'png', 'webp'];
    const photos = [];
    const patterns = (n) => extensions.map((ext) => `assets/photo${n}.${ext}`);

    for (let i = 1; i <= 50; i++) {
      for (const src of patterns(i)) {
        if (await imageExists(src)) {
          photos.push(src);
          break;
        }
      }
    }

    for (let i = 1; i <= 50; i++) {
      for (const ext of extensions) {
        const src = `assets/image${i}.${ext}`;
        if (!photos.includes(src) && await imageExists(src)) {
          photos.push(src);
          break;
        }
      }
    }

    return photos;
  }

  async function checkMusic() {
    return new Promise((resolve) => {
      const audio = new Audio('assets/music.mp3');
      audio.addEventListener('canplaythrough', () => resolve(true), { once: true });
      audio.addEventListener('error', () => resolve(false), { once: true });
      audio.load();
    });
  }

  function debounce(fn, ms) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }

  function typewriter(element, text, speed = 50) {
    return new Promise((resolve) => {
      if (prefersReducedMotion) {
        element.textContent = text;
        resolve();
        return;
      }
      let i = 0;
      element.textContent = '';
      const interval = setInterval(() => {
        if (i < text.length) {
          element.textContent += text[i++];
        } else {
          clearInterval(interval);
          resolve();
        }
      }, speed);
    });
  }

  function spawnConfetti(count = 80, originX = 0.5, originY = 0.5) {
    if (prefersReducedMotion) return;
    const colors = ['#ff6b9d', '#ffb6c9', '#ffd700', '#ffffff', '#e84393', '#ffc0cb'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${(originX * window.innerWidth) + (Math.random() - 0.5) * 200}px`;
      el.style.top = `${originY * window.innerHeight}px`;
      el.style.width = `${6 + Math.random() * 8}px`;
      el.style.height = `${6 + Math.random() * 8}px`;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      el.style.animationDuration = `${2 + Math.random() * 2}s`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  function spawnSparkles(x, y, count = 12) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'sparkle';
      el.style.left = `${x + (Math.random() - 0.5) * 100}px`;
      el.style.top = `${y + (Math.random() - 0.5) * 100}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
  }

  /* ---- Sky Canvas ---- */
  class SkyCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.stars = [];
      this.shootingStars = [];
      this.nebulaOffset = 0;
      this.sparkles = [];
      this.resize();
      this.initStars();
    }

    initStars() {
      this.stars = [];
      const layers = [
        { count: 80, size: [0.3, 0.8], speed: 0.02, opacity: [0.2, 0.5] },
        { count: 60, size: [0.8, 1.5], speed: 0.05, opacity: [0.4, 0.7] },
        { count: 30, size: [1.5, 2.5], speed: 0.08, opacity: [0.6, 1] }
      ];

      layers.forEach((layer, li) => {
        for (let i = 0; i < layer.count; i++) {
          this.stars.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: layer.size[0] + Math.random() * (layer.size[1] - layer.size[0]),
            opacity: layer.opacity[0] + Math.random() * (layer.opacity[1] - layer.opacity[0]),
            twinkleSpeed: 0.01 + Math.random() * 0.03,
            twinklePhase: Math.random() * Math.PI * 2,
            layer: li,
            dx: (Math.random() - 0.5) * layer.speed
          });
        }
      });
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    }

    spawnShootingStar() {
      if (prefersReducedMotion) return;
      this.shootingStars.push({
        x: Math.random() * this.width * 0.8,
        y: Math.random() * this.height * 0.4,
        len: 80 + Math.random() * 120,
        speed: 8 + Math.random() * 6,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 1,
        life: 0
      });
    }

    drawNebula() {
      this.nebulaOffset += 0.0003;
      const cx1 = this.width * (0.3 + Math.sin(this.nebulaOffset) * 0.1);
      const cy1 = this.height * 0.3;
      const cx2 = this.width * (0.7 + Math.cos(this.nebulaOffset * 0.7) * 0.1);
      const cy2 = this.height * 0.6;

      const g1 = this.ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, this.width * 0.4);
      g1.addColorStop(0, 'rgba(255, 107, 157, 0.06)');
      g1.addColorStop(1, 'transparent');
      this.ctx.fillStyle = g1;
      this.ctx.fillRect(0, 0, this.width, this.height);

      const g2 = this.ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, this.width * 0.35);
      g2.addColorStop(0, 'rgba(147, 112, 219, 0.05)');
      g2.addColorStop(1, 'transparent');
      this.ctx.fillStyle = g2;
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    draw() {
      if (state.animationsPaused) return;

      this.ctx.fillStyle = '#06060f';
      this.ctx.fillRect(0, 0, this.width, this.height);

      this.drawNebula();

      const time = Date.now() * 0.001;
      this.stars.forEach((s) => {
        s.x += s.dx;
        if (s.x > this.width) s.x = 0;
        if (s.x < 0) s.x = this.width;

        const twinkle = s.opacity * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed * 60 + s.twinklePhase));
        this.ctx.beginPath();
        this.ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
        this.ctx.fill();
      });

      this.shootingStars = this.shootingStars.filter((ss) => {
        ss.life++;
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.opacity = Math.max(0, 1 - ss.life / 40);

        const tailX = ss.x - Math.cos(ss.angle) * ss.len;
        const tailY = ss.y - Math.sin(ss.angle) * ss.len;
        const grad = this.ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, `rgba(255, 255, 255, ${ss.opacity * 0.8})`);
        this.ctx.beginPath();
        this.ctx.moveTo(tailX, tailY);
        this.ctx.lineTo(ss.x, ss.y);
        this.ctx.strokeStyle = grad;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        return ss.life < 40;
      });

      if (Math.random() < 0.003 && this.shootingStars.length < 2) {
        this.spawnShootingStar();
      }

      if (state.skyRunning) {
        requestAnimationFrame(() => this.draw());
      }
    }

    start() {
      state.skyRunning = true;
      this.draw();
    }

    stop() {
      state.skyRunning = false;
    }
  }

  /* ---- Floating Hearts ---- */
  function initFloatingHearts() {
    if (prefersReducedMotion) return;
    const container = $('#floating-hearts');
    const hearts = ['❤️', '💕', '💗', '✨', '♥'];

    for (let i = 0; i < 20; i++) {
      const el = document.createElement('div');
      el.className = 'floating-heart';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.left = `${Math.random() * 100}%`;
      el.style.setProperty('--heart-opacity', `${0.15 + Math.random() * 0.35}`);
      el.style.animationDuration = `${8 + Math.random() * 12}s`;
      el.style.animationDelay = `${Math.random() * 10}s`;
      container.appendChild(el);
    }
  }

  /* ---- Intro ---- */
  async function runIntro() {
    let prevDelay = 0;
    for (const line of INTRO_LINES) {
      await new Promise((r) => setTimeout(r, line.delay - prevDelay));
      if (state.introSkipped) return;
      prevDelay = line.delay;
      const el = $(`#${line.id}`);
      el.classList.add('visible');
      await typewriter(el, line.text, line.id === 'intro-line-4' ? 80 : 45);
      if (state.introSkipped) return;
    }

    await new Promise((r) => setTimeout(r, 2000));
    if (!state.introSkipped) endIntro();
  }

  function endIntro() {
    if (state.introSkipped) return;
    state.introSkipped = true;
    const intro = $('#intro');
    intro.classList.add('fade-out');
    const main = $('#main-site');
    main.classList.remove('hidden');
    main.style.display = 'block';

    if (typeof gsap !== 'undefined') {
      gsap.from('.hero-section', { opacity: 0, duration: 1.5, ease: 'power2.out' });
      initScrollAnimations();
    }

    setTimeout(() => {
      intro.style.display = 'none';
      observeFinale();
    }, 1200);
  }

  /* ---- Build Content ---- */
  function buildTimeline(photos) {
    const container = $('#timeline');
    TIMELINE_DATA.forEach((item, i) => {
      const side = i % 2 === 0 ? 'left' : 'right';
      const photo = photos[i % photos.length] || '';
      const el = document.createElement('div');
      el.className = `timeline-item ${side}`;
      el.innerHTML = `
        ${side === 'right' ? '<div class="timeline-spacer"></div>' : ''}
        <div class="timeline-card">
          ${photo ? `<img src="${photo}" alt="${item.title}" loading="lazy">` : ''}
          <h3>${item.title} ${item.emoji}</h3>
          <p>${item.text}</p>
        </div>
        <div class="timeline-node">${item.emoji}</div>
        ${side === 'left' ? '<div class="timeline-spacer"></div>' : ''}
      `;
      container.appendChild(el);
    });
  }

  function buildMemories() {
    const grid = $('#memories-grid');
    MEMORY_DATA.forEach((mem) => {
      const el = document.createElement('div');
      el.className = 'memory-card glass';
      el.innerHTML = `
        <div class="memory-icon">${mem.icon}</div>
        <h3>${mem.title}</h3>
        <p>${mem.text}</p>
      `;
      grid.appendChild(el);
    });
  }

  function buildStoryGallery(photos) {
    const gallery = $('#story-gallery');
    const slice = photos.slice(0, Math.min(STORY_DATA.length, photos.length));

    slice.forEach((photo, i) => {
      const story = STORY_DATA[i];
      const el = document.createElement('div');
      el.className = `story-item${i % 2 === 1 ? ' reverse' : ''}`;
      el.innerHTML = `
        <div class="story-item-image">
          <img src="${photo}" alt="${story.title}" loading="lazy">
        </div>
        <div class="story-item-text">
          <h3>${story.title}</h3>
          <p>${story.text}</p>
        </div>
      `;
      gallery.appendChild(el);
    });
  }

  function buildPolaroidWall(photos) {
    const wall = $('#polaroid-wall');
    const usedInStory = Math.min(STORY_DATA.length, photos.length);
    const remaining = photos.slice(usedInStory);

    if (remaining.length === 0) {
      photos.forEach((p, i) => {
        if (i >= usedInStory || usedInStory === 0) {
          remaining.push(p);
        }
      });
    }

    const polaroidPhotos = remaining.length > 0 ? remaining : photos;

    polaroidPhotos.forEach((photo, i) => {
      const rot = (Math.random() - 0.5) * 12;
      const el = document.createElement('div');
      el.className = 'polaroid';
      el.style.transform = `rotate(${rot}deg)`;
      el.dataset.index = i;
      el.innerHTML = `
        <img src="${photo}" alt="Memory ${i + 1}" loading="lazy">
        <p class="polaroid-caption">${POLAROID_CAPTIONS[i % POLAROID_CAPTIONS.length]}</p>
      `;
      el.addEventListener('mouseenter', () => {
        if (!prefersReducedMotion) el.style.transform = 'rotate(0deg) scale(1.05)';
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = `rotate(${rot}deg) scale(1)`;
      });
      el.addEventListener('click', () => openLightbox(polaroidPhotos, i));
      wall.appendChild(el);
    });

    state.lightboxPhotos = polaroidPhotos;
  }

  function buildLetters() {
    const grid = $('#letters-grid');
    LETTER_DATA.forEach((letter, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `letter-envelope-btn${i > 0 ? ' locked' : ''}`;
      btn.dataset.index = i;
      btn.innerHTML = `
        <div class="mini-envelope">
          <div class="mini-flap"></div>
          <div class="mini-seal">❤</div>
        </div>
        <span class="letter-label">Letter ${i + 1}</span>
      `;
      btn.addEventListener('click', () => openLetter(i));
      grid.appendChild(btn);
    });
  }

  function assignPhotos(photos) {
    if (photos.length === 0) return;

    $('#hero-photo').src = photos[0];
    $('#story-photo').src = photos[Math.min(1, photos.length - 1)];
    $('#gift-photo').src = photos[Math.min(2, photos.length - 1)];
    $('#finale-photo').src = photos[0];
  }

  /* ---- GSAP Animations ---- */
  function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero-text > *', {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.3
    });

    gsap.from('.hero-photo-frame', {
      scale: 0.85,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.5
    });

    gsap.from('.scroll-indicator', {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 1.5
    });

    gsap.from('.reveal-left', {
      scrollTrigger: { trigger: '.story-section', start: 'top 75%' },
      x: -80,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });

    gsap.from('.reveal-right', {
      scrollTrigger: { trigger: '.story-section', start: 'top 75%' },
      x: 80,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });

    gsap.to('#timeline-progress', {
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 0.5
      },
      height: '100%',
      ease: 'none'
    });

    gsap.utils.toArray('.timeline-item').forEach((item) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: 'top 80%' },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    gsap.utils.toArray('.memory-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 85%' },
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out'
      });
    });

    gsap.utils.toArray('.story-item').forEach((item) => {
      const image = item.querySelector('.story-item-image');
      const text = item.querySelector('.story-item-text');
      gsap.from(image, {
        scrollTrigger: { trigger: item, start: 'top 75%' },
        x: item.classList.contains('reverse') ? 60 : -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from(text, {
        scrollTrigger: { trigger: item, start: 'top 75%' },
        x: item.classList.contains('reverse') ? -60 : 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    gsap.utils.toArray('.polaroid').forEach((p, i) => {
      gsap.from(p, {
        scrollTrigger: { trigger: p, start: 'top 90%' },
        y: 30,
        opacity: 0,
        rotation: 0,
        duration: 0.6,
        delay: i * 0.05,
        ease: 'back.out(1.2)'
      });
    });

    gsap.from('.letter-envelope-btn', {
      scrollTrigger: { trigger: '.letters-section', start: 'top 75%' },
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }

  /* ---- Hero Parallax ---- */
  function initHeroParallax() {
    const frame = $('#hero-photo-frame');
    if (!frame || prefersReducedMotion) return;

    const onMove = (e) => {
      const rect = frame.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      frame.style.transform = `perspective(1000px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`;
    };

    const onLeave = () => {
      frame.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
    };

    frame.addEventListener('mousemove', onMove, { passive: true });
    frame.addEventListener('mouseleave', onLeave, { passive: true });
  }

  /* ---- Scroll Buttons ---- */
  function initScrollButtons() {
    $$('[data-scroll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ---- Lightbox ---- */
  function openLightbox(photos, index) {
    state.lightboxPhotos = photos;
    state.lightboxIndex = index;
    updateLightbox();
    $('#lightbox').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    $('#lightbox').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    const photos = state.lightboxPhotos;
    if (photos.length === 0) return;
    $('#lightbox-img').src = photos[state.lightboxIndex];
    $('#lightbox-counter').textContent = `${state.lightboxIndex + 1} / ${photos.length}`;
  }

  function lightboxNav(dir) {
    const len = state.lightboxPhotos.length;
    if (len === 0) return;
    state.lightboxIndex = (state.lightboxIndex + dir + len) % len;
    updateLightbox();
  }

  function initLightbox() {
    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', () => lightboxNav(-1));
    $('#lightbox-next').addEventListener('click', () => lightboxNav(1));
    $('#lightbox').addEventListener('click', (e) => {
      if (e.target === $('#lightbox')) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if ($('#lightbox').classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxNav(-1);
      if (e.key === 'ArrowRight') lightboxNav(1);
    });

    let touchStartX = 0;
    $('#lightbox').addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    $('#lightbox').addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) lightboxNav(diff > 0 ? -1 : 1);
    }, { passive: true });
  }

  /* ---- Love Letters ---- */
  function openLetter(index) {
    const btn = $(`.letter-envelope-btn[data-index="${index}"]`);
    if (btn.classList.contains('locked')) return;

    state.currentLetterIndex = index;
    const letter = LETTER_DATA[index];
    const modal = $('#letter-modal');
    const envelope = $('#envelope');
    const greeting = $('#letter-greeting');
    const body = $('#letter-body');
    const sign = $('#letter-sign');

    greeting.textContent = letter.greeting;
    body.textContent = '';
    sign.textContent = '';
    envelope.classList.remove('open');

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      envelope.classList.add('open');
    }, 300);

    setTimeout(async () => {
      await typewriter(body, letter.body, 30);
      sign.textContent = letter.sign;
    }, 1400);
  }

  function closeLetterModal() {
    const modal = $('#letter-modal');
    const envelope = $('#envelope');
    envelope.classList.remove('open');
    modal.classList.add('hidden');
    document.body.style.overflow = '';

    const idx = state.currentLetterIndex;
    if (idx >= 0 && !state.lettersRead[idx]) {
      state.lettersRead[idx] = true;
      const btn = $(`.letter-envelope-btn[data-index="${idx}"]`);
      btn.classList.add('read');
      const next = idx + 1;
      if (next < LETTER_DATA.length) {
        $(`.letter-envelope-btn[data-index="${next}"]`).classList.remove('locked');
      }
    }
    state.currentLetterIndex = -1;
  }

  function initLetters() {
    $('#letter-close').addEventListener('click', closeLetterModal);
    $('#letter-backdrop').addEventListener('click', closeLetterModal);
  }

  /* ---- Gift ---- */
  function openGift() {
    if (state.giftOpened) return;
    state.giftOpened = true;

    const box = $('#gift-box');
    const reveal = $('#gift-reveal');
    const message = $('#gift-message');
    const hearts = $('#gift-hearts');

    box.classList.add('shaking');
    setTimeout(() => box.classList.remove('shaking'), 500);

    setTimeout(() => {
      box.classList.add('opened');
      spawnHeartBurst(hearts);
      spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 20);
    }, 600);

    setTimeout(() => {
      box.style.opacity = '0';
      box.style.pointerEvents = 'none';
      reveal.classList.remove('hidden');
      reveal.classList.add('visible');
      message.textContent = '💍 My greatest gift is our forever.';
      message.classList.add('visible');
      spawnConfetti(100, 0.5, 0.5);
    }, 1400);
  }

  function spawnHeartBurst(container) {
    if (prefersReducedMotion) return;
    const hearts = ['❤️', '💕', '💗', '💖', '♥'];
    for (let i = 0; i < 20; i++) {
      const el = document.createElement('span');
      el.className = 'gift-heart-particle';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.left = '50%';
      el.style.top = '50%';
      const angle = (Math.PI * 2 * i) / 20;
      const dist = 80 + Math.random() * 60;
      el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      container.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  }

  function initGift() {
    const box = $('#gift-box');
    box.addEventListener('click', openGift);
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGift();
      }
    });
  }

  /* ---- Finale ---- */
  class FinaleCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.hearts = [];
      this.running = false;
      this.resize();
    }

    resize() {
      this.width = this.canvas.parentElement.clientWidth;
      this.height = this.canvas.parentElement.clientHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    }

    launchFirework(x, y) {
      const colors = ['#ff6b9d', '#ffb6c9', '#ffd700', '#ffffff', '#e84393', '#ff85b3'];
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 2 + Math.random() * 4;
        this.particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 2,
          isHeart: Math.random() < 0.15
        });
      }
    }

    spawnHeartRain() {
      for (let i = 0; i < 15; i++) {
        this.hearts.push({
          x: Math.random() * this.width,
          y: -20 - Math.random() * 100,
          speed: 1 + Math.random() * 2,
          size: 12 + Math.random() * 16,
          opacity: 0.3 + Math.random() * 0.5,
          char: ['❤️', '💕', '💗'][Math.floor(Math.random() * 3)]
        });
      }
    }

    draw() {
      if (!this.running || state.animationsPaused) return;

      this.ctx.fillStyle = 'rgba(6, 6, 15, 0.15)';
      this.ctx.fillRect(0, 0, this.width, this.height);

      this.particles = this.particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= p.decay;

        if (p.life <= 0) return false;

        this.ctx.globalAlpha = p.life;
        if (p.isHeart) {
          this.ctx.font = `${p.size * 3}px serif`;
          this.ctx.fillText('❤', p.x, p.y);
        } else {
          this.ctx.fillStyle = p.color;
          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          this.ctx.fill();
        }
        return true;
      });

      this.ctx.globalAlpha = 1;

      this.hearts.forEach((h) => {
        h.y += h.speed;
        if (h.y > this.height) {
          h.y = -20;
          h.x = Math.random() * this.width;
        }
        this.ctx.globalAlpha = h.opacity;
        this.ctx.font = `${h.size}px serif`;
        this.ctx.fillText(h.char, h.x, h.y);
      });

      this.ctx.globalAlpha = 1;

      if (Math.random() < 0.03) {
        this.launchFirework(
          Math.random() * this.width,
          Math.random() * this.height * 0.5
        );
      }

      requestAnimationFrame(() => this.draw());
    }

    start() {
      this.running = true;
      this.spawnHeartRain();
      this.draw();
    }

    stop() {
      this.running = false;
    }
  }

  let finaleCanvas;

  function startFinale() {
    if (state.finaleStarted) return;
    state.finaleStarted = true;

    finaleCanvas.start();
    spawnConfetti(120, 0.5, 0.3);

    setTimeout(() => {
      const photo = $('#finale-photo');
      photo.classList.remove('hidden');
      photo.classList.add('visible');
    }, 1500);

    setTimeout(async () => {
      const msg = $('#finale-message');
      await typewriter(msg, 'Thank you for saying yes to forever ❤️', 50);
      const actions = $('#finale-actions');
      actions.classList.remove('hidden');
      actions.classList.add('visible');
    }, 3000);
  }

  function observeFinale() {
    const section = $('#finale');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startFinale();
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(section);
  }

  function initFinaleButtons() {
    $('#celebrate-btn').addEventListener('click', () => {
      spawnConfetti(150, 0.5, 0.5);
      finaleCanvas.launchFirework(window.innerWidth * 0.3, window.innerHeight * 0.3);
      finaleCanvas.launchFirework(window.innerWidth * 0.7, window.innerHeight * 0.2);
      spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 30);
    });

    $('#replay-btn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Music ---- */
  function initMusic(hasMusic) {
    if (!hasMusic) return;

    const btn = $('#music-btn');
    const audio = $('#bg-music');
    audio.src = 'assets/music.mp3';
    btn.classList.remove('hidden');

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => {});
        btn.classList.remove('muted');
      } else {
        audio.pause();
        btn.classList.add('muted');
      }
    });
  }

  /* ---- Visibility & Resize ---- */
  function initVisibility() {
    document.addEventListener('visibilitychange', () => {
      state.animationsPaused = document.hidden;
      if (document.hidden) {
        if (finaleCanvas) finaleCanvas.stop();
      } else {
        if (finaleCanvas && state.finaleStarted) finaleCanvas.start();
      }
    });
  }

  function initResize(sky) {
    const onResize = debounce(() => {
      sky.resize();
      sky.initStars();
      if (finaleCanvas) finaleCanvas.resize();
    }, 200);

    window.addEventListener('resize', onResize, { passive: true });
  }

  /* ---- Init ---- */
  async function init() {
    const [photos, hasMusic] = await Promise.all([
      discoverPhotos(),
      checkMusic()
    ]);

    state.photos = photos;

    if (photos.length === 0) {
      console.warn('No photos found in assets/. Add images named photo1.jpeg, photo2.jpeg, etc.');
    }

    assignPhotos(photos);
    buildTimeline(photos);
    buildMemories();
    buildStoryGallery(photos);
    buildPolaroidWall(photos);
    buildLetters();

    const sky = new SkyCanvas($('#sky-canvas'));
    sky.start();
    initFloatingHearts();
    initHeroParallax();
    initScrollButtons();
    initLightbox();
    initLetters();
    initGift();
    initMusic(hasMusic);
    initVisibility();

    finaleCanvas = new FinaleCanvas($('#finale-canvas'));
    initFinaleButtons();
    initResize(sky);

    $('#skip-intro').addEventListener('click', endIntro);

    if (prefersReducedMotion) {
      endIntro();
    } else {
      runIntro();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
