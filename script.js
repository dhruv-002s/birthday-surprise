/* ═══════════════════════════════════════════════════════════
   BIRTHDAY SURPRISE — Configuration & Logic
   Made for Sadia (Begum Sahiba 🧿) by Dhruv

   ✏️ EDIT THESE SECTIONS:
   - CONFIG (names, dates, music)
   - birthdayLetter (your personal letter)
   - PHOTO_CAPTIONS (scrapbook captions)
   - VIDEO_LABELS (optional video labels)
═══════════════════════════════════════════════════════════ */

// ─── PERSONAL DETAILS — Edit here ───
const CONFIG = {
  birthdayGirl: 'Sadia',
  specialName: 'Begum Sahiba 🧿',
  birthdayDate: '20 August',
  madeBy: 'Dhruv',
  signature: 'Made by Dhruv, your husband 💓🧿',

  // Actual music file in assest/music/
  musicPath: 'assest/music/Mahiye Jinna Sohna Lofi Remix I Darshan Raval I Trosk(MP3_160K).mp3',
  musicVolume: 0.45,

  // Personal photos — actual filenames from assest/photos/
  photos: [
    'assest/photos/IMG-20260528-WA0006.jpg',
    'assest/photos/IMG-20260528-WA0007.jpg',
    'assest/photos/IMG-20260528-WA0008.jpg',
    'assest/photos/IMG-20260528-WA0014.jpg',
    'assest/photos/IMG-20260528-WA0016.jpg',
    'assest/photos/IMG-20260528-WA0017.jpg',
    'assest/photos/IMG_20250401_073748.jpg',
    'assest/photos/Screenshot_2025-04-01-07-36-11-723_com.whatsapp.w4b.jpg',
    'assest/photos/Screenshot_2025-04-01-07-36-23-786_com.whatsapp.w4b.jpg',
    'assest/photos/Screenshot_2025-05-08-18-13-05-565_com.snapchat.android.png',
    'assest/photos/Screenshot_2025-05-08-18-13-25-325_com.snapchat.android.png',
    'assest/photos/Screenshot_2026-03-31-09-35-44-552_com.snapchat.android.png',
    'assest/photos/Snapchat-1007268835.jpg',
    'assest/photos/Snapchat-1510957460_1787041901631.jpg',
    'assest/photos/Snapchat-1707881385.jpg',
    'assest/photos/Snapchat-1752183156.jpg',
    'assest/photos/Snapchat-1977243805.jpg',
    'assest/photos/Snapchat-1980442850.jpg',
    'assest/photos/Snapchat-308566893.jpg',
    'assest/photos/Snapchat-315875604.jpg',
    'assest/photos/Snapchat-4924684.jpg',
    'assest/photos/Snapchat-506484515.jpg',
    'assest/photos/Snapchat-561053510.jpg',
    'assest/photos/Snapchat-598261714.jpg',
    'assest/photos/Snapchat-617397930.jpg',
    'assest/photos/Snapchat-650650944.jpg',
    'assest/photos/Snapchat-685716465.jpg',
    'assest/photos/Snapchat-74951664.jpg',
    'assest/photos/Snapchat-77868750.jpg',
    'assest/photos/Snapchat-856101627.jpg',
    'assest/photos/Snapchat-956461249.jpg',
  ],

  // Personal videos — actual filenames from assest/videos/
  videos: [
    'assest/videos/MP4_20260722_202838VLOG.mp4',
    'assest/videos/Snapchat-1072460625_1778674213523.mp4',
    'assest/videos/Snapchat-1217190022.mp4',
    'assest/videos/Snapchat-1966721055.mp4',
    'assest/videos/Snapchat-311272726_1778674213392.mp4',
  ],
};

// ─── SCRAPBOOK CAPTIONS — Edit each caption here ───
const PHOTO_CAPTIONS = [
  'Us, always ♥',
  'My favourite person',
  'This smile...',
  'A little moment',
  'Together 🫶',
  'Just us',
  'Forever grateful',
  'My heart',
  'Us being us',
  'Little adventures',
  'My safe place',
  'Us again ♥',
  'Can\'t stop smiling',
  'My world',
  'Every day with you',
  'Our story',
  'My favourite memory',
  'Us, always',
  'So much love',
  'My Begum Sahiba 🧿',
  'Together forever',
  'My happiness',
  'Us & our little world',
  'Every moment matters',
  'My love',
  'You & me',
  'Our silly moments',
  'My everything',
  'Forever yours',
  'My favourite day',
  'Us, unfiltered ♥',
];

// ─── VIDEO LABELS (optional) — Edit here ───
const VIDEO_LABELS = [
  'A moment I never forget',
  'Us being us',
  'My favourite memory',
  'Just us',
  'Forever in my heart',
];

// ─── PERSONAL BIRTHDAY LETTER — Paste your letter here ───
const birthdayLetter = `
Dear Sadia ❤️,

Happy Birthday, Begum Sahiba 🧿

Aaj ka din mere liye bhi bahut special hai, kyunki aaj tumhara birthday hai. Tum meri life ka ek bahut hi special hissa ho, aur tumhare saath bitaya hua har ek moment mere liye precious hai.

Tumhari smile, tumhari cute si baatein, tumhari little habits aur tumhara woh special sa way of making ordinary moments beautiful — mujhe sab kuch bahut pasand hai. 🫶

Main bas itna chahta hoon ki tum hamesha khush raho, smile karti raho aur tumhari life me har woh khushi aaye jo tum deserve karti ho.

Thank you for being a beautiful part of my life. ❤️

Happy Birthday once again, Sadia.
I hope this little surprise makes you smile. 🥺❤️

With all my love,
Dhruv 💓🧿
`;

/* ═══════════════════════════════════════════════════════════
   DOM References
═══════════════════════════════════════════════════════════ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const opening = $('#opening');
const birthdayReveal = $('#birthday-reveal');
const mainJourney = $('#main-journey');
const openBtn = $('#open-surprise-btn');
const scrollHint = $('#scroll-hint');
const bgMusic = $('#bg-music');
const musicControl = $('#music-control');
const musicToggle = $('#music-toggle');
const musicFallback = $('#music-fallback');
const letterContent = $('#letter-content');
const interactionButtons = $('#interaction-buttons');
const interactionResponse = $('#interaction-response');
const particleCanvas = $('#particle-canvas');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let musicPlaying = false;
let journeyStarted = false;
let particles = [];
let particleRAF = null;

/* ═══════════════════════════════════════════════════════════
   Initialization
═══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);

function init() {
  setupMusic();
  buildScrapbook();
  buildVideos();
  renderLetter();
  bindEvents();
  startOpeningSequence();
  initParticles();
  initScrollObserver();
}

/* ═══════════════════════════════════════════════════════════
   Opening Sequence
═══════════════════════════════════════════════════════════ */
function startOpeningSequence() {
  const lines = $$('.opening-line');
  const delay = reducedMotion ? 0 : 800;

  setTimeout(() => lines[0]?.classList.add('visible'), delay);
  setTimeout(() => lines[1]?.classList.add('visible'), delay + 1200);
  setTimeout(() => openBtn?.classList.add('visible'), delay + 2200);
}

function handleOpenSurprise() {
  if (journeyStarted) return;
  journeyStarted = true;

  openBtn.disabled = true;
  opening.classList.add('exiting');

  startMusic();

  setTimeout(() => {
    opening.classList.add('hidden');
    birthdayReveal.classList.remove('hidden');
    birthdayReveal.classList.add('active');
    playRevealSequence();
  }, reducedMotion ? 100 : 1200);
}

function playRevealSequence() {
  const r1 = $('.r-line-1');
  const r2 = $('.r-line-2');
  const drama = $('.reveal-drama');
  const base = reducedMotion ? 0 : 600;

  setTimeout(() => r1?.classList.add('show'), base);
  setTimeout(() => r2?.classList.add('show'), base + 1800);
  setTimeout(() => drama?.classList.add('show'), base + 3400);
  setTimeout(() => finishReveal(), base + 5800);
}

function finishReveal() {
  scrollHint?.classList.remove('hidden');

  setTimeout(() => {
    birthdayReveal.classList.add('exiting');

    setTimeout(() => {
      birthdayReveal.classList.add('hidden');
      birthdayReveal.classList.remove('active');
      mainJourney.classList.remove('hidden');
      mainJourney.classList.add('visible');
      document.body.classList.add('journey-started');
      musicControl.classList.remove('hidden');

      window.scrollTo(0, 0);

      setTimeout(() => {
        document.body.style.overflowY = 'auto';
        initScrollObserver(true);
      }, 100);
    }, reducedMotion ? 200 : 1400);
  }, reducedMotion ? 500 : 2500);
}

/* ═══════════════════════════════════════════════════════════
   Music
═══════════════════════════════════════════════════════════ */
function setupMusic() {
  if (!CONFIG.musicPath) return;
  bgMusic.src = CONFIG.musicPath;
  bgMusic.volume = CONFIG.musicVolume;
}

async function startMusic() {
  try {
    await bgMusic.play();
    musicPlaying = true;
    updateMusicUI(true);
    musicFallback.classList.add('hidden');
  } catch {
    musicFallback.classList.remove('hidden');
    musicControl.classList.remove('hidden');
    updateMusicUI(false);
  }
}

async function toggleMusic() {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicPlaying = true;
      updateMusicUI(true);
      musicFallback.classList.add('hidden');
    } catch {
      musicFallback.classList.remove('hidden');
    }
  } else {
    bgMusic.pause();
    musicPlaying = false;
    updateMusicUI(false);
  }
}

function updateMusicUI(playing) {
  const playIcon = $('.icon-play');
  const pauseIcon = $('.icon-pause');
  if (playing) {
    playIcon?.classList.add('hidden');
    pauseIcon?.classList.remove('hidden');
    musicToggle?.setAttribute('aria-label', 'Pause music');
    musicToggle?.setAttribute('aria-pressed', 'true');
  } else {
    playIcon?.classList.remove('hidden');
    pauseIcon?.classList.add('hidden');
    musicToggle?.setAttribute('aria-label', 'Play music');
    musicToggle?.setAttribute('aria-pressed', 'false');
  }
}

/* ═══════════════════════════════════════════════════════════
   Scrapbook Gallery
═══════════════════════════════════════════════════════════ */
function buildScrapbook() {
  const gallery = $('#scrapbook-gallery');
  if (!gallery) return;

  const stickers = ['🌸', '♥', '🧿', '✨', '💗', '🫶'];

  CONFIG.photos.forEach((src, i) => {
    const caption = PHOTO_CAPTIONS[i] || 'A memory with you ♥';
    const sticker = stickers[i % stickers.length];
    const alt = `Memory ${i + 1} with ${CONFIG.birthdayGirl}`;

    const card = document.createElement('article');
    card.className = 'polaroid reveal-on-scroll';
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <span class="polaroid-sticker" aria-hidden="true">${sticker}</span>
      <div class="polaroid-photo-wrap">
        <img
          class="polaroid-photo"
          src="${src}"
          alt="${alt}"
          loading="lazy"
          decoding="async"
          onerror="this.closest('.polaroid').classList.add('photo-error')"
        >
      </div>
      <p class="polaroid-caption">${caption}</p>
    `;
    gallery.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════════
   Video Gallery
═══════════════════════════════════════════════════════════ */
function buildVideos() {
  const gallery = $('#video-gallery');
  if (!gallery) return;

  CONFIG.videos.forEach((src, i) => {
    const label = VIDEO_LABELS[i] || `Memory ${i + 1}`;
    const card = document.createElement('div');
    card.className = 'video-card reveal-on-scroll';
    card.innerHTML = `
      <video
        controls
        playsinline
        preload="none"
        loading="lazy"
        aria-label="${label}"
      >
        <source src="${src}" type="video/mp4">
      </video>
      <p class="video-card-label">${label}</p>
    `;
    gallery.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════════
   Birthday Letter
═══════════════════════════════════════════════════════════ */
function renderLetter() {
  if (!letterContent) return;

  const text = birthdayLetter.trim();
  const isPlaceholder = text.includes('PASTE MY PERSONAL LETTER HERE');

  if (isPlaceholder) {
    letterContent.innerHTML = `
      <p class="letter-placeholder">
        ✏️ Edit <strong>birthdayLetter</strong> in script.js to add your personal letter for ${CONFIG.birthdayGirl}.
      </p>
    `;
    return;
  }

  const paragraphs = text.split('\n').filter((line) => line.trim());
  letterContent.innerHTML = paragraphs
    .map((p) => `<p>${escapeHtml(p.trim())}</p>`)
    .join('');

  if (reducedMotion) {
    $$('.letter-content p').forEach((p) => p.classList.add('visible'));
  }
}

function animateLetter() {
  if (reducedMotion) return;
  const paragraphs = $$('.letter-content p');
  paragraphs.forEach((p, i) => {
    setTimeout(() => p.classList.add('visible'), i * 400);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ═══════════════════════════════════════════════════════════
   Interaction
═══════════════════════════════════════════════════════════ */
function handleInteraction(answer) {
  const responses = {
    yes: 'You already know... but I\'ll still remind you. ❤️',
    no: 'Then keep scrolling... I have something to tell you. 👀',
  };

  interactionResponse.textContent = responses[answer] || '';
  interactionResponse.classList.remove('hidden');
  interactionButtons.classList.add('hidden');
}

/* ═══════════════════════════════════════════════════════════
   Scroll Observer
═══════════════════════════════════════════════════════════ */
let scrollObserver = null;

function initScrollObserver(forceRebind) {
  if (scrollObserver && !forceRebind) return;
  if (scrollObserver) scrollObserver.disconnect();

  scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');

        if (entry.target.classList.contains('polaroid')) {
          entry.target.classList.add('in-view');
        }
        if (entry.target.closest('#letter') && entry.target.classList.contains('letter-envelope')) {
          animateLetter();
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal-on-scroll, .polaroid, .video-card').forEach((el) => {
    scrollObserver.observe(el);
  });

  const letterEnvelope = $('.letter-envelope');
  if (letterEnvelope) scrollObserver.observe(letterEnvelope);
}

/* ═══════════════════════════════════════════════════════════
   Lightweight Particle System (Canvas)
═══════════════════════════════════════════════════════════ */
function initParticles() {
  if (!particleCanvas || reducedMotion) return;

  const ctx = particleCanvas.getContext('2d');
  let w, h;

  function resize() {
    w = particleCanvas.width = window.innerWidth;
    h = particleCanvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const count = window.innerWidth <= 360 ? 18 : 28;
  const types = ['heart', 'petal', 'dot'];

  particles = Array.from({ length: count }, () => createParticle(w, h, types));

  function createParticle(width, height, particleTypes) {
    const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: type === 'dot' ? 1.5 + Math.random() * 2 : 4 + Math.random() * 6,
      speedY: 0.2 + Math.random() * 0.6,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: 0.15 + Math.random() * 0.35,
      type,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      wobble: Math.random() * Math.PI * 2,
    };
  }

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#C97C91';
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.3);
    ctx.bezierCurveTo(-s, s * 0.7, 0, s, 0, s * 1.2);
    ctx.bezierCurveTo(0, s, s, s * 0.7, s, s * 0.3);
    ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(x, y, size, rotation, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = '#F7DDE5';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.4, size * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDot(x, y, size, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#FFF7EF';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);

    particles.forEach((p) => {
      p.wobble += 0.015;
      p.y -= p.speedY;
      p.x += p.speedX + Math.sin(p.wobble) * 0.15;
      p.rotation += p.rotSpeed;

      if (p.y < -20) {
        p.y = h + 20;
        p.x = Math.random() * w;
      }
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;

      if (p.type === 'heart') drawHeart(p.x, p.y, p.size, p.opacity);
      else if (p.type === 'petal') drawPetal(p.x, p.y, p.size, p.rotation, p.opacity);
      else drawDot(p.x, p.y, p.size, p.opacity * 0.6);
    });

    particleRAF = requestAnimationFrame(animate);
  }

  animate();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(particleRAF);
    } else {
      animate();
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   Event Bindings
═══════════════════════════════════════════════════════════ */
function bindEvents() {
  openBtn?.addEventListener('click', handleOpenSurprise);

  musicToggle?.addEventListener('click', toggleMusic);
  musicFallback?.addEventListener('click', toggleMusic);

  $$('.choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleInteraction(btn.dataset.answer));
  });

  bgMusic?.addEventListener('error', () => {
    musicControl.classList.add('hidden');
    musicFallback.classList.add('hidden');
    console.warn('Music file could not be loaded. Check CONFIG.musicPath.');
  });

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', function onErr() {
      this.style.opacity = '0.3';
      this.alt = 'Photo unavailable';
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   Update dynamic text from CONFIG
═══════════════════════════════════════════════════════════ */
(function applyConfig() {
  const sig = $('.finale-signature');
  if (sig) sig.textContent = CONFIG.signature;

  const revealName = $('.reveal-name');
  if (revealName) revealName.textContent = CONFIG.birthdayGirl.toUpperCase();

  const revealSpecial = $('.reveal-special');
  if (revealSpecial) revealSpecial.textContent = CONFIG.specialName;

  const revealDate = $('.reveal-date');
  if (revealDate) revealDate.textContent = CONFIG.birthdayDate;

  const fLine2 = $('.f-line-2');
  if (fLine2) fLine2.textContent = `Happy Birthday, ${CONFIG.birthdayGirl} ❤️`;

  const fLine3 = $('.f-line-3');
  if (fLine3) fLine3.textContent = CONFIG.specialName;
})();
