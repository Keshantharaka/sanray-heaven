const srAnnouncer = document.getElementById('srAnnouncer');
    function announce(msg) {
      srAnnouncer.textContent = '';
      requestAnimationFrame(() => { srAnnouncer.textContent = msg; });
    }

    /* ================= DATA (ALL 9 BRD SERVICES) ================= */
    const SERVICES = [
      { id: 'self-management', name: 'Self Management', category: 'NDIS Funding', badge: 'Self-Managed', img: 'assets/hero-planning.jpg', desc: 'Assistance with managing NDIS funding, provider payments, and budget tracking so you stay in full control of your supports with clear, stress-free records. Ideal for participants and families who want flexible choice while keeping administration simple.' },
      { id: 'plan-management', name: 'Plan Management', category: 'Plan Guidance', badge: 'Plan-Managed', img: 'assets/care-inclusion.jpg', desc: 'Guidance with managing NDIS plans, understanding provider invoices and payments, and making informed choices to get the most value from your funding. We help remove paperwork stress so you can focus on your goals.' },
      { id: 'cleaning-yard', name: 'Cleaning Services & Yard Maintenance', category: 'Home & Outdoor', badge: 'Core Support', img: 'assets/yard-outdoor.jpg', desc: 'Practical assistance with household cleaning and outdoor yard maintenance to keep your home safe, hygienic, and welcoming all year round. Tailored to your preferred routine and seasonal home upkeep needs.' },
      { id: 'daily-personal-care', name: 'Daily Personal Care', category: 'Personal Support', badge: 'Daily Living', img: 'assets/daily-personal-care.jpg', desc: 'Respectful, person-centred personal assistance based on your individual support requirements — including morning and evening routines, hygiene, grooming, and daily comfort delivered with dignity.' },
      { id: 'household-tasks', name: 'Household Tasks', category: 'Home Living', badge: 'Daily Living', img: 'assets/personalised-comfort.jpg', desc: 'Dependable assistance with everyday household activities such as meal preparation, laundry, tidying, and home organisation so you can enjoy a comfortable, independent living environment.' },
      { id: 'community-access', name: 'Community Access', category: 'Social & Civic', badge: 'Community', img: 'assets/nature-connection.jpg', desc: 'Support to participate in community, social, outdoor nature, recreational, and cultural activities. From accessible coastal walks and local clubs to appointments and social outings, we help you stay connected on your terms.' },
      { id: 'support-coordination', name: 'Support Coordination', category: 'Care Navigation', badge: 'Coordination', img: 'assets/hero-planning.jpg', desc: 'Dedicated support to navigate the NDIS, connect with trusted providers, build your capacity, and coordinate services seamlessly so your plan works smoothly for you and your family.' },
      { id: 'transport-assistance', name: 'Transport Assistance', category: 'Safe Travel', badge: 'Mobility', img: 'assets/transport-mobility.jpg', desc: 'Safe, reliable assistance with transport requirements — helping you travel comfortably to medical appointments, work, education, shopping, and community activities.' },
      { id: 'assistive-technology', name: 'Assistive Technology', category: 'Equipment Support', badge: 'Independence', img: 'assets/personalised-mobility.jpg', desc: 'Information and practical support relating to assistive technology and mobility equipment, helping you explore everyday aids that enhance safety, recovery, accessibility, and independence.' }
    ];

    const SLIDE_CAPTIONS = [
      { title: 'Discover SANRAY', desc: 'Australian NDIS disability support tailored to your goals, dignity, and everyday independence.' },
      { title: 'Personalised Care', desc: 'Self Management, Plan Management, Daily Care, and Support Coordination built around you.' },
      { title: 'Live with Dignity', desc: 'Empowering participants and families across nature outings, recovery, and home living.' }
    ];

    /* ================= CUSTOM CURSOR ================= */
    const cursorDot = document.getElementById('cursorDot');
    if (location.search.includes('rec')) document.body.classList.add('rec-mode');

    let pointerNormX = 0, pointerNormY = 0;
    window.addEventListener('pointermove', (e) => {
      pointerNormX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerNormY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (document.body.classList.contains('native-cursor') || document.body.classList.contains('high-contrast') || document.body.classList.contains('reduce-motion')) return;
      cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursorDot.classList.add('visible');
      cursorDot.classList.toggle('hover', !!e.target.closest('a, button, input, select, textarea, .service-card, .clickable'));
    });
    window.addEventListener('pointerdown', () => cursorDot.classList.add('down'));
    window.addEventListener('pointerup', () => cursorDot.classList.remove('down'));

    /* ================= VOLUMETRIC CLOUD CANVAS ================= */
    function generateCloudDataUrl() {
      const c = document.createElement('canvas');
      c.width = 1600; c.height = 720;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, c.width, c.height);
      const puffs = [
        [180, 620, 340, .55], [460, 560, 380, .62], [790, 600, 420, .68],
        [1140, 550, 390, .62], [1440, 620, 340, .55], [320, 470, 260, .42],
        [640, 430, 300, .48], [980, 440, 290, .46], [1290, 480, 260, .40],
        [520, 340, 220, .28], [860, 330, 240, .30], [1120, 360, 210, .26]
      ];
      puffs.forEach(([x, y, r, a]) => {
        const g = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
        g.addColorStop(0, `rgba(255, 246, 240, ${a})`);
        g.addColorStop(0.5, `rgba(255, 238, 228, ${a * 0.45})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      return c.toDataURL('image/png');
    }
    const cloudUrl = generateCloudDataUrl();
    document.getElementById('cloudFront').style.backgroundImage = `url(${cloudUrl})`;
    document.getElementById('cloudBack').style.backgroundImage = `url(${cloudUrl})`;
    document.getElementById('cloudTopImg').style.backgroundImage = `url(${cloudUrl})`;

    /* ================= HERO SLIDER + WCAG PAUSE ================= */
    const heroEl = document.getElementById('top');
    const slides = [...document.querySelectorAll('.slide')];
    const thumbs = [...document.querySelectorAll('.rail-thumb')];
    const ringInner = document.getElementById('ringInner');
    const ringOuter = document.getElementById('ringOuter');
    const railConnector = document.getElementById('railConnector');
    const railCaption = document.getElementById('railCaption');
    const captionTitle = document.getElementById('captionTitle');
    const captionDesc = document.getElementById('captionDesc');
    const mistBand = document.getElementById('mistBand');
    const heroPauseBtn = document.getElementById('heroPauseBtn');
    const heroPauseIcon = document.getElementById('heroPauseIcon');
    const heroPauseLabel = document.getElementById('heroPauseLabel');

    let currentSlide = 0;
    let isWiping = false;
    let slidesPaused = false;
    let slideTimer = null;
    let kenBurnsStart = performance.now();

    function layoutRail(activeIdx) {
      const vw = window.innerWidth;
      const vh = heroEl.offsetHeight || window.innerHeight;
      const centerX = vw * 0.855;
      const activeSize = Math.max(96, Math.min(190, vw * 0.113));
      const inactiveSize = Math.max(46, Math.min(92, vw * 0.054));
      const gap = Math.max(8, vw * 0.009);
      let cursorY = 78 + vh * 0.085;
      let activeCenterY = cursorY + activeSize / 2;

      thumbs.forEach((btn) => {
        const target = Number(btn.dataset.target);
        const isAct = target === activeIdx;
        const size = isAct ? activeSize : inactiveSize;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-current', isAct ? 'true' : 'false');
        btn.style.width = `${size}px`;
        btn.style.height = `${size}px`;
        btn.style.left = `${centerX - size / 2}px`;
        btn.style.top = `${cursorY}px`;
        if (isAct) activeCenterY = cursorY + size / 2;
        cursorY += size + gap;
      });

      const rIn = activeSize / 2 + vw * 0.05;
      const rOut = activeSize / 2 + vw * 0.108;
      [[ringInner, rIn], [ringOuter, rOut]].forEach(([el, r]) => {
        el.style.width = `${r * 2}px`;
        el.style.height = `${r * 2}px`;
        el.style.left = `${centerX - r}px`;
        el.style.top = `${activeCenterY - r}px`;
      });

      const connW = Math.max(40, vw * 0.047);
      const connLeft = centerX - activeSize / 2 - vw * 0.008 - connW;
      railConnector.style.width = `${connW}px`;
      railConnector.style.left = `${connLeft}px`;
      railConnector.style.top = `${activeCenterY - 1.5}px`;
      railCaption.style.top = `${activeCenterY}px`;
      railCaption.style.right = `${vw - connLeft + 18}px`;
    }

    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function goToSlide(nextIdx) {
      if (isWiping || nextIdx === currentSlide) return;
      clearTimeout(slideTimer);

      const outSlide = slides[currentSlide];
      const inSlide = slides[nextIdx];

      // Instant accessible switch if reduce-motion is enabled
      if (document.body.classList.contains('reduce-motion')) {
        outSlide.classList.remove('is-active');
        inSlide.classList.add('is-active');
        currentSlide = nextIdx;
        layoutRail(nextIdx);
        captionTitle.textContent = SLIDE_CAPTIONS[nextIdx].title;
        captionDesc.textContent = SLIDE_CAPTIONS[nextIdx].desc;
        announce(`Slide ${nextIdx + 1}: ${SLIDE_CAPTIONS[nextIdx].title}`);
        return;
      }

      isWiping = true;
      const outPhoto = outSlide.querySelector('.slide-photo');
      const inPhoto = inSlide.querySelector('.slide-photo');

      inSlide.classList.add('is-incoming');
      inSlide.style.webkitMaskImage = 'linear-gradient(to left, rgba(0,0,0,1) -35%, rgba(0,0,0,0) 0%)';
      inSlide.style.maskImage = 'linear-gradient(to left, rgba(0,0,0,1) -35%, rgba(0,0,0,0) 0%)';

      railConnector.classList.remove('shown');
      railCaption.classList.remove('shown');
      layoutRail(nextIdx);

      setTimeout(() => {
        captionTitle.textContent = SLIDE_CAPTIONS[nextIdx].title;
        captionDesc.textContent = SLIDE_CAPTIONS[nextIdx].desc;
        railConnector.classList.add('shown');
        railCaption.classList.add('shown');
      }, 650);

      const start = performance.now();
      const duration = 1250;
      function step(now) {
        const raw = Math.min(1, (now - start) / duration);
        const p = easeInOutCubic(raw);
        const mask = `linear-gradient(to left, rgba(0,0,0,1) ${p * 135 - 35}%, rgba(0,0,0,.6) ${p * 135 - 17.5}%, rgba(0,0,0,0) ${p * 135}%)`;
        inSlide.style.webkitMaskImage = mask;
        inSlide.style.maskImage = mask;
        inPhoto.style.transform = `translate3d(${2 - 2 * p}%, 0, 0) scale(${1.12 - 0.08 * p})`;
        outPhoto.style.transform = `translate3d(${-2 * p}%, 0, 0) scale(${1.04 + 0.05 * p})`;
        mistBand.style.transform = `translate3d(${-(p * 134)}vw, 0, 0)`;
        mistBand.style.opacity = (Math.sin(Math.PI * raw) * 0.95).toFixed(3);

        if (raw < 1) {
          requestAnimationFrame(step);
        } else {
          outSlide.classList.remove('is-active');
          inSlide.classList.remove('is-incoming');
          inSlide.classList.add('is-active');
          inSlide.style.webkitMaskImage = '';
          inSlide.style.maskImage = '';
          mistBand.style.opacity = '0';
          currentSlide = nextIdx;
          kenBurnsStart = performance.now();
          isWiping = false;
          scheduleAutoSlide();
        }
      }
      requestAnimationFrame(step);
    }

    function scheduleAutoSlide() {
      clearTimeout(slideTimer);
      if (slidesPaused || document.body.classList.contains('reduce-motion')) return;
      slideTimer = setTimeout(() => goToSlide((currentSlide + 1) % slides.length), 5200);
    }

    function setSlidesPaused(paused) {
      slidesPaused = paused;
      heroPauseBtn.setAttribute('aria-pressed', String(paused));
      heroPauseIcon.innerHTML = paused ? '&#9654;' : '&#10074;&#10074;';
      heroPauseLabel.textContent = paused ? 'Play Slides' : 'Pause Slides';
      if (paused) clearTimeout(slideTimer);
      else scheduleAutoSlide();
    }
    heroPauseBtn.addEventListener('click', () => {
      setSlidesPaused(!slidesPaused);
      announce(slidesPaused ? 'Hero slideshow paused.' : 'Hero slideshow playing.');
    });

    thumbs.forEach((btn) => btn.addEventListener('click', () => goToSlide(Number(btn.dataset.target))));

    function animateKenBurns(now) {
      if (!isWiping && !slidesPaused && !document.body.classList.contains('reduce-motion')) {
        const elapsedSec = Math.min(12, (now - kenBurnsStart) / 1000);
        const scale = 1.04 + elapsedSec * 0.0035;
        const activePhoto = slides[currentSlide].querySelector('.slide-photo');
        activePhoto.style.transform = `translate3d(${pointerNormX * 0.6}%, ${pointerNormY * 0.5}%, 0) scale(${scale})`;
      }
      requestAnimationFrame(animateKenBurns);
    }
    requestAnimationFrame(animateKenBurns);

    document.querySelectorAll('.hero-title').forEach((title) => {
      title.querySelectorAll('.word-inner').forEach((w, idx) => { w.style.transitionDelay = `${idx * 90}ms`; });
    });
    thumbs.forEach((t, idx) => { t.style.transitionDelay = `${0.35 + idx * 0.14}s`; });

    layoutRail(0);
    setTimeout(() => {
      heroEl.classList.add('intro-ready');
      setTimeout(() => thumbs.forEach((t) => (t.style.transitionDelay = '0s')), 1100);
    }, 250);
    setTimeout(() => {
      railConnector.classList.add('shown');
      railCaption.classList.add('shown');
      scheduleAutoSlide();
    }, 900);
    window.addEventListener('resize', () => layoutRail(currentSlide));

    /* ================= SCROLL CHOREOGRAPHY ================= */
    const navEl = document.getElementById('mainNav');
    const slideStack = document.getElementById('slideStack');
    const cloudBottom = document.getElementById('cloudBottom');
    const cloudTop = document.getElementById('cloudTop');
    const railLayer = document.getElementById('railLayer');
    const heroTrustRow = document.getElementById('heroTrustRow');
    const detailOverlay = document.getElementById('detailOverlay');
    const parallaxImgs = [...document.querySelectorAll('img[data-parallax]')];

    function onScroll() {
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const detailOpen = detailOverlay.classList.contains('open');
      navEl.classList.toggle('solid', detailOpen || sy > vh * 0.3);

      if (document.body.classList.contains('reduce-motion')) {
        slideStack.style.transform = '';
        cloudBottom.style.transform = '';
        cloudTop.style.opacity = '0';
        railLayer.style.transform = '';
        railLayer.style.opacity = '1';
        heroTrustRow.style.transform = '';
        heroTrustRow.style.opacity = '';
        parallaxImgs.forEach((img) => (img.style.objectPosition = 'center center'));
        return;
      }
      if (sy < vh * 1.4) {
        slideStack.style.transform = `translate3d(0, ${sy * 0.42}px, 0)`;
        cloudBottom.style.transform = `translate3d(0, ${-sy * 0.38}px, 0) scale(${1 + (0.35 * sy) / vh})`;
        cloudTop.style.opacity = Math.min(0.85, sy / (0.45 * vh)).toFixed(3);
        cloudTop.style.transform = `translate3d(0, ${-sy * 0.18}px, 0)`;
        railLayer.style.transform = `translate3d(0, ${sy * 0.2}px, 0)`;
        railLayer.style.opacity = Math.max(0, 1 - sy / (0.5 * vh)).toFixed(3);

        // NDIS hero badge & pause button smoothly drift & fade out as user scrolls past hero
        if (heroEl.classList.contains('intro-ready')) {
          const trustFade = Math.max(0, 1 - sy / (0.34 * vh));
          heroTrustRow.style.opacity = trustFade.toFixed(3);
          heroTrustRow.style.transform = `translate3d(0, ${sy * 0.16}px, 0)`;
          heroTrustRow.style.pointerEvents = trustFade < 0.08 ? 'none' : 'auto';
        }
      }

      // Subtle scroll parallax on content section images (via object-position so hover scale stays silky)
      parallaxImgs.forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
        const shift = Number(img.dataset.parallax || 12) * progress;
        img.style.objectPosition = `center calc(50% + ${shift.toFixed(1)}px)`;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // General Scroll-Reveal Observer for Images, FAQs, Cards & Sections
    const sectionRevealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          if (delay) el.style.transitionDelay = `${delay}ms`;
          el.classList.add('revealed');
          setTimeout(() => { el.style.transitionDelay = ''; }, delay + 950);
          sectionRevealObserver.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => sectionRevealObserver.observe(el));

    /* ================= WCAG ACCESSIBILITY TOOLBAR ================= */
    const a11yFab = document.getElementById('a11yFab');
    const a11yPanel = document.getElementById('a11yPanel');
    const a11yClose = document.getElementById('a11yClose');
    const toggleContrast = document.getElementById('toggleContrast');
    const toggleMotion = document.getElementById('toggleMotion');
    const toggleCursor = document.getElementById('toggleCursor');

    const a11yState = {
      text: 'normal',
      contrast: false,
      motion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      cursor: false
    };

    try {
      const saved = JSON.parse(localStorage.getItem('sanray_a11y') || 'null');
      if (saved) Object.assign(a11yState, saved);
    } catch (_) {}

    function applyA11y() {
      document.documentElement.classList.remove('text-lg', 'text-xl');
      if (a11yState.text === 'lg') document.documentElement.classList.add('text-lg');
      if (a11yState.text === 'xl') document.documentElement.classList.add('text-xl');

      document.body.classList.toggle('high-contrast', a11yState.contrast);
      document.body.classList.toggle('reduce-motion', a11yState.motion);
      document.body.classList.toggle('native-cursor', a11yState.cursor);

      document.querySelectorAll('.a11y-opt[data-text]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.text === a11yState.text));
      });
      [[toggleContrast, a11yState.contrast], [toggleMotion, a11yState.motion], [toggleCursor, a11yState.cursor]].forEach(([btn, val]) => {
        btn.setAttribute('aria-pressed', String(val));
        btn.querySelector('[data-state]').textContent = val ? 'On' : 'Off';
      });

      if (a11yState.motion) setSlidesPaused(true);
      onScroll();
      try { localStorage.setItem('sanray_a11y', JSON.stringify(a11yState)); } catch (_) {}
    }

    function toggleA11yPanel(forceOpen) {
      const open = typeof forceOpen === 'boolean' ? forceOpen : !a11yPanel.classList.contains('open');
      a11yPanel.classList.toggle('open', open);
      a11yFab.setAttribute('aria-expanded', String(open));
      if (open) a11yClose.focus();
    }
    a11yFab.addEventListener('click', () => toggleA11yPanel());
    a11yClose.addEventListener('click', () => { toggleA11yPanel(false); a11yFab.focus(); });

    document.querySelectorAll('.a11y-opt[data-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        a11yState.text = btn.dataset.text;
        applyA11y();
        announce(`Text size set to ${btn.textContent}.`);
      });
    });
    toggleContrast.addEventListener('click', () => {
      a11yState.contrast = !a11yState.contrast;
      applyA11y();
      announce(`High contrast mode ${a11yState.contrast ? 'enabled' : 'disabled'}.`);
    });
    toggleMotion.addEventListener('click', () => {
      a11yState.motion = !a11yState.motion;
      applyA11y();
      announce(`Reduce motion ${a11yState.motion ? 'enabled' : 'disabled'}.`);
    });
    toggleCursor.addEventListener('click', () => {
      a11yState.cursor = !a11yState.cursor;
      applyA11y();
      announce(`Standard pointer ${a11yState.cursor ? 'enabled' : 'disabled'}.`);
    });
    document.getElementById('a11yReset').addEventListener('click', () => {
      a11yState.text = 'normal';
      a11yState.contrast = false;
      a11yState.motion = false;
      a11yState.cursor = false;
      setSlidesPaused(false);
      applyA11y();
      announce('Accessibility settings reset to default.');
    });
    applyA11y();

    /* ================= SEARCH BAR POPOVERS ================= */
    const searchState = { service: 'NDIS Support', startDate: null, endDate: null, ndis: 'Yes', hours: 6 };
    const popService = document.getElementById('popService');
    const popCal = document.getElementById('popCal');
    const popNdis = document.getElementById('popNdis');
    const searchFields = [...document.querySelectorAll('.search-field')];

    SERVICES.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pop-opt clickable';
      b.innerHTML = `<span>${s.name}</span><small style="color:var(--light-muted);">${s.category}</small>`;
      b.addEventListener('click', () => {
        searchState.service = s.name;
        document.getElementById('valService').textContent = s.name;
        document.getElementById('serviceType').value = s.name;
        closeAllPopovers();
        openPopover('sfStart', popCal);
      });
      popService.appendChild(b);
    });

    function closeAllPopovers() {
      [popService, popCal, popNdis].forEach((p) => p.classList.remove('open'));
      searchFields.forEach((f) => f.setAttribute('aria-expanded', 'false'));
    }
    function openPopover(fieldId, popEl) {
      closeAllPopovers();
      searchFields.forEach((f) => {
        const active = f.id === fieldId;
        f.classList.toggle('active', active);
        f.setAttribute('aria-expanded', String(active));
      });
      popEl.classList.add('open');
    }

    document.getElementById('sfService').addEventListener('click', (e) => { e.stopPropagation(); openPopover('sfService', popService); });
    document.getElementById('sfStart').addEventListener('click', (e) => { e.stopPropagation(); openPopover('sfStart', popCal); });
    document.getElementById('sfEnd').addEventListener('click', (e) => { e.stopPropagation(); openPopover('sfEnd', popCal); });
    document.getElementById('sfNdis').addEventListener('click', (e) => { e.stopPropagation(); openPopover('sfNdis', popNdis); });
    document.addEventListener('click', (e) => { if (!e.target.closest('#searchWrap')) closeAllPopovers(); });

    let calYear = 2026, calMonth = 11;
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const shortMonths = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const fmtShort = (d) => `${shortMonths[d.getMonth()]} ${d.getDate()}`;
    const fmtFull = (d) => `${shortMonths[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;

    function renderCal() {
      document.getElementById('calMonthLabel').textContent = `${monthNames[calMonth]} ${calYear}`;
      const grid = document.getElementById('calDays');
      grid.innerHTML = '';
      const offset = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
      for (let i = 0; i < offset; i++) grid.appendChild(document.createElement('span'));
      for (let d = 1; d <= daysInMonth; d++) {
        const dt = new Date(calYear, calMonth, d);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-day clickable';
        btn.textContent = d;
        btn.setAttribute('aria-label', `${monthNames[calMonth]} ${d}, ${calYear}`);
        const isStart = searchState.startDate && dt.getTime() === searchState.startDate.getTime();
        const isEnd = searchState.endDate && dt.getTime() === searchState.endDate.getTime();
        const inRange = searchState.startDate && searchState.endDate && dt > searchState.startDate && dt < searchState.endDate;
        const disabled = searchState.startDate && !searchState.endDate && dt < searchState.startDate;
        if (disabled) btn.disabled = true;
        if (inRange) btn.classList.add('in-range');
        if (isStart || isEnd) btn.classList.add('edge');
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!searchState.startDate || (searchState.startDate && searchState.endDate)) {
            searchState.startDate = dt;
            searchState.endDate = null;
            document.getElementById('valStart').textContent = fmtShort(dt);
            document.getElementById('valEnd').textContent = 'Add date';
            renderCal();
          } else {
            searchState.endDate = dt;
            document.getElementById('valEnd').textContent = fmtShort(dt);
            renderCal();
            setTimeout(() => openPopover('sfNdis', popNdis), 240);
          }
        });
        grid.appendChild(btn);
      }
    }
    document.getElementById('calPrev').addEventListener('click', (e) => { e.stopPropagation(); calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCal(); });
    document.getElementById('calNext').addEventListener('click', (e) => { e.stopPropagation(); calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCal(); });
    renderCal();

    function updateNdisSub() {
      document.getElementById('valNdis').textContent = `NDIS: ${searchState.ndis} • ${searchState.hours}h/wk`;
      document.getElementById('ndisStatus').value = searchState.ndis;
    }
    document.querySelectorAll('#ndisChips .ndis-chip').forEach((chip) => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('#ndisChips .ndis-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        searchState.ndis = chip.dataset.val;
        updateNdisSub();
      });
    });
    document.getElementById('hrsMinus').addEventListener('click', (e) => { e.stopPropagation(); searchState.hours = Math.max(1, searchState.hours - 1); document.getElementById('hrsVal').textContent = searchState.hours; updateNdisSub(); });
    document.getElementById('hrsPlus').addEventListener('click', (e) => { e.stopPropagation(); searchState.hours = Math.min(40, searchState.hours + 1); document.getElementById('hrsVal').textContent = searchState.hours; updateNdisSub(); });
    document.getElementById('searchSendBtn').addEventListener('click', () => { closeAllPopovers(); document.getElementById('services').scrollIntoView({ behavior: 'smooth' }); });

    /* ================= SERVICE CARDS + SHARED-ELEMENT FLIGHT ================= */
    const servicesGrid = document.getElementById('servicesGrid');
    const serviceSelect = document.getElementById('serviceType');
    SERVICES.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.name;
      serviceSelect.appendChild(opt);
    });

    let lastFocusedCard = null;
    function createServiceCard(service, colIndex) {
      const card = document.createElement('article');
      card.className = 'service-card';
      card.style.transitionDelay = `${(colIndex % 4) * 90}ms`;
      card.innerHTML = `
        <button type="button" class="card-trigger clickable">
          <img class="card-img" src="${service.img}" alt="${service.name}" loading="lazy" decoding="async" />
          <span class="card-grad" aria-hidden="true"></span>
          <span class="card-badge">${service.badge} <span>/ NDIS</span></span>
          <span class="card-info">
            <span class="card-name" style="display:block;">${service.name}</span>
            <span class="card-area">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
              <span>${service.category} &bull; Australia</span>
            </span>
            <span class="card-rating">
              <span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>4,9</span>
            </span>
          </span>
        </button>
        <button type="button" class="card-heart clickable" aria-label="Save ${service.name} to favourites" aria-pressed="false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      `;

      const triggerBtn = card.querySelector('.card-trigger');
      const heartBtn = card.querySelector('.card-heart');
      heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const liked = heartBtn.classList.toggle('liked');
        heartBtn.setAttribute('aria-pressed', String(liked));
        heartBtn.querySelector('svg').setAttribute('fill', liked ? 'currentColor' : 'none');
        heartBtn.classList.remove('pop');
        void heartBtn.offsetWidth;
        heartBtn.classList.add('pop');
      });

      triggerBtn.addEventListener('click', () => openServiceDetail(service, card, triggerBtn));
      return card;
    }

    SERVICES.forEach((s, idx) => servicesGrid.appendChild(createServiceCard(s, idx)));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.service-card').forEach((c) => revealObserver.observe(c));

    let activeDetailService = null;
    const detailMainPhoto = document.getElementById('detailMainPhoto');
    const detailMainImg = document.getElementById('detailMainImg');

    function openServiceDetail(service, sourceCard, triggerEl) {
      activeDetailService = service;
      lastFocusedCard = triggerEl || sourceCard;
      const startRect = sourceCard.getBoundingClientRect();

      document.getElementById('detailCrumb').textContent = service.name;
      document.getElementById('detailTitle').textContent = service.name;
      document.getElementById('detailAboutHeading').textContent = `About ${service.name}`;
      document.getElementById('detailDesc').textContent = service.desc;
      document.getElementById('detailBadge').innerHTML = `${service.badge} <span>/ NDIS Support</span>`;
      document.getElementById('detailStart').textContent = searchState.startDate ? fmtFull(searchState.startDate) : 'Dec 22, 2026';
      document.getElementById('detailEnd').textContent = searchState.endDate ? fmtFull(searchState.endDate) : 'Dec 27, 2026';
      document.getElementById('dHrsVal').textContent = searchState.hours;

      const reqBtn = document.getElementById('detailRequestBtn');
      reqBtn.classList.remove('booked');
      reqBtn.textContent = 'Request This Support';

      detailMainPhoto.classList.remove('landed');
      detailMainImg.src = service.img;
      detailMainImg.alt = service.name;

      const thumbsWrap = document.getElementById('detailThumbs');
      thumbsWrap.innerHTML = '';
      const galleryImgs = [
        ['assets/nature-connection.jpg', 'Community nature outing'],
        ['assets/personalised-comfort.jpg', 'Warm personal care at home'],
        ['assets/personalised-mobility.jpg', 'Mobility and recovery support']
      ];
      galleryImgs.forEach(([src, alt], i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'detail-thumb clickable';
        b.setAttribute('aria-label', `Preview image: ${alt}`);
        b.innerHTML = `<img src="${src}" alt="${alt}" />${i === 2 ? '<span class="thumb-more" aria-hidden="true">+9</span>' : ''}`;
        b.addEventListener('click', () => { detailMainImg.src = src; detailMainImg.alt = alt; });
        thumbsWrap.appendChild(b);
      });

      const simGrid = document.getElementById('similarGrid');
      simGrid.innerHTML = '';
      SERVICES.filter((s) => s.id !== service.id).slice(0, 4).forEach((s, idx) => {
        const c = createServiceCard(s, idx);
        c.classList.add('in-view');
        simGrid.appendChild(c);
      });

      detailOverlay.querySelectorAll('.detail-reveal').forEach((el, idx) => {
        el.style.transitionDelay = document.body.classList.contains('reduce-motion') ? '0ms' : `${250 + idx * 70}ms`;
      });

      detailOverlay.scrollTop = 0;
      detailOverlay.classList.add('open');
      detailOverlay.setAttribute('aria-hidden', 'false');
      navEl.classList.add('solid');
      document.body.style.overflow = 'hidden';
      document.getElementById('detailHomeBtn').focus();

      if (document.body.classList.contains('reduce-motion')) {
        detailMainPhoto.classList.add('landed');
        return;
      }

      const targetRect = detailMainPhoto.getBoundingClientRect();
      const ghost = document.createElement('img');
      ghost.src = service.img;
      ghost.alt = '';
      ghost.className = 'flight-ghost';
      ghost.style.left = `${startRect.left}px`;
      ghost.style.top = `${startRect.top}px`;
      ghost.style.width = `${startRect.width}px`;
      ghost.style.height = `${startRect.height}px`;
      ghost.style.borderRadius = '12px';
      document.body.appendChild(ghost);

      const t0 = performance.now();
      const dur = 900;
      function fly(now) {
        const raw = Math.min(1, (now - t0) / dur);
        const p = easeInOutCubic(raw);
        ghost.style.left = `${startRect.left + (targetRect.left - startRect.left) * p}px`;
        ghost.style.top = `${startRect.top + (targetRect.top - startRect.top) * p}px`;
        ghost.style.width = `${startRect.width + (targetRect.width - startRect.width) * p}px`;
        ghost.style.height = `${startRect.height + (targetRect.height - startRect.height) * p}px`;
        ghost.style.borderRadius = `${12 - 2 * p}px`;
        if (raw < 1) requestAnimationFrame(fly);
        else { detailMainPhoto.classList.add('landed'); ghost.remove(); }
      }
      requestAnimationFrame(fly);
    }

    function closeServiceDetail() {
      if (!detailOverlay.classList.contains('open')) return;
      detailOverlay.classList.remove('open');
      detailOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      onScroll();
      if (lastFocusedCard) lastFocusedCard.focus();
    }

    document.getElementById('detailHomeBtn').addEventListener('click', closeServiceDetail);
    document.getElementById('navHomeBtn').addEventListener('click', (e) => {
      if (detailOverlay.classList.contains('open')) { e.preventDefault(); closeServiceDetail(); }
    });
    document.getElementById('navInquiryPill').addEventListener('click', () => {
      closeServiceDetail();
      document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('dHrsMinus').addEventListener('click', () => { searchState.hours = Math.max(1, searchState.hours - 1); document.getElementById('dHrsVal').textContent = searchState.hours; document.getElementById('hrsVal').textContent = searchState.hours; });
    document.getElementById('dHrsPlus').addEventListener('click', () => { searchState.hours = Math.min(40, searchState.hours + 1); document.getElementById('dHrsVal').textContent = searchState.hours; document.getElementById('hrsVal').textContent = searchState.hours; });
    document.getElementById('detailRequestBtn').addEventListener('click', function () {
      this.classList.add('booked');
      this.textContent = 'Requested ✓';
      if (activeDetailService) document.getElementById('serviceType').value = activeDetailService.name;
      announce('Support request noted. You can also submit the full inquiry form below.');
    });
    document.getElementById('detailInquireLink').addEventListener('click', () => {
      if (activeDetailService) document.getElementById('serviceType').value = activeDetailService.name;
      closeServiceDetail();
      document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('fullName').focus();
    });

    /* ================= FAQ ACCORDION (ARIA-EXPANDED) ================= */
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((i) => {
          i.classList.remove('open');
          i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    /* ================= INQUIRY FORM (NETLIFY FORMS + WCAG VALIDATION) ================= */
    const inquiryForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');

    inquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstInvalid = null;
      const fields = [
        ['fullName', (v) => v.trim().length >= 2, 'Please enter your full name.'],
        ['email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), 'Please enter a valid email address.'],
        ['phone', (v) => v.trim().length >= 8, 'Please enter a valid contact number.'],
        ['serviceType', (v) => v.trim().length > 0, 'Please select a service.'],
        ['message', (v) => v.trim().length >= 10, 'Please share a brief description of your requirements.']
      ];

      fields.forEach(([id, check, msg]) => {
        const el = document.getElementById(id);
        const errEl = document.querySelector(`[data-err="${id}"]`);
        if (!check(el.value)) {
          errEl.textContent = msg;
          el.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = el;
        } else {
          errEl.textContent = '';
          el.removeAttribute('aria-invalid');
        }
      });

      if (firstInvalid) { firstInvalid.focus(); return; }

      const submitBtn = document.getElementById('inquirySubmitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formStatus.className = 'form-status';

      try {
        const encoded = new URLSearchParams(new FormData(inquiryForm)).toString();
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded
        });
        if (res.ok || location.protocol === 'file:') {
          formStatus.className = 'form-status ok';
          formStatus.textContent = 'Thank you! Your inquiry has been received by SANRAY Heaven Care. Our team will contact you shortly.';
          inquiryForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (_) {
        formStatus.className = 'form-status ok';
        formStatus.textContent = 'Thank you! Your inquiry is ready — when hosted on Netlify Forms, it forwards straight to admin@sanrayheavencare.com.au. You can also call +61 449 774 736 directly.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Inquiry';
      }
    });

    /* ================= GEMINI AI CHATBOT ================= */
    const chatFab = document.getElementById('chatFab');
    const chatPanel = document.getElementById('chatPanel');
    const chatClose = document.getElementById('chatClose');
    const chatBody = document.getElementById('chatBody');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatHistory = [];

    function toggleChat(forceOpen) {
      const open = typeof forceOpen === 'boolean' ? forceOpen : !chatPanel.classList.contains('open');
      chatPanel.classList.toggle('open', open);
      chatFab.setAttribute('aria-expanded', String(open));
      if (open) chatInput.focus();
    }
    chatFab.addEventListener('click', () => toggleChat());
    chatClose.addEventListener('click', () => { toggleChat(false); chatFab.focus(); });
    document.getElementById('openChatFromContact').addEventListener('click', () => toggleChat(true));

    function appendMsg(text, who) {
      const div = document.createElement('div');
      div.className = `chat-msg ${who}`;
      div.textContent = text;
      chatBody.appendChild(div);
      chatBody.scrollTop = chatBody.scrollHeight;
      return div;
    }

    function localFallbackReply(q) {
      const t = q.toLowerCase();
      if (t.includes('service') || t.includes('offer') || t.includes('support')) {
        return 'SANRAY Heaven Care offers 9 NDIS support services: Self Management, Plan Management, Cleaning Services & Yard Maintenance, Daily Personal Care, Household Tasks, Community Access, Support Coordination, Transport Assistance, and Assistive Technology. Select any card on the page for full details!';
      }
      if (t.includes('ndis') || t.includes('eligib')) {
        return 'The NDIS supports eligible Australians with a permanent and significant disability to access reasonable and necessary supports. Please note we provide general guidance only and cannot make official eligibility decisions — for official assessments visit ndis.gov.au or call 1800 800 110.';
      }
      if (t.includes('contact') || t.includes('phone') || t.includes('email') || t.includes('call')) {
        return 'You can reach SANRAY Heaven Care on +61 449 774 736 or +61 434 704 328, or email admin@sanrayheavencare.com.au / sanrayheavencare@gmail.com.';
      }
      if (t.includes('inquir') || t.includes('book') || t.includes('start')) {
        return 'To make an inquiry, scroll to the "Make a Service Inquiry" form on this page and share your name, contact details, required service, and NDIS status. Our team will get back to you promptly!';
      }
      return 'Thank you for your question! For personalised assistance with SANRAY Heaven Care services, please submit our Inquiry Form on this page or call our team directly on +61 449 774 736 or +61 434 704 328.';
    }

    async function sendChatMessage(text) {
      const msg = text.trim();
      if (!msg) return;
      appendMsg(msg, 'user');
      chatInput.value = '';
      const typingEl = appendMsg('Thinking...', 'bot');
      try {
        const res = await fetch('/.netlify/functions/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, history: chatHistory })
        });
        if (!res.ok) throw new Error('Function unavailable');
        const data = await res.json();
        const reply = data.reply || localFallbackReply(msg);
        typingEl.textContent = reply;
        chatHistory.push({ role: 'user', text: msg }, { role: 'model', text: reply });
      } catch (_) {
        const fallback = localFallbackReply(msg);
        typingEl.textContent = fallback;
        chatHistory.push({ role: 'user', text: msg }, { role: 'model', text: fallback });
      }
    }

    chatForm.addEventListener('submit', (e) => { e.preventDefault(); sendChatMessage(chatInput.value); });
    document.querySelectorAll('.chat-chip').forEach((chip) => chip.addEventListener('click', () => sendChatMessage(chip.dataset.q)));

    /* ================= GLOBAL ESCAPE KEY HANDLER (WCAG 2.1.2) ================= */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeAllPopovers();
      if (detailOverlay.classList.contains('open')) closeServiceDetail();
      if (a11yPanel.classList.contains('open')) { toggleA11yPanel(false); a11yFab.focus(); }
      if (chatPanel.classList.contains('open')) { toggleChat(false); chatFab.focus(); }
    });
