/* =======================================================
   TRAILHEAD — interactions
   ======================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- element refs ---------- */
  const menuToggle   = document.getElementById('menuToggle');
  const navWrap      = document.querySelector('.nav-wrap');
  const navLinks     = document.querySelectorAll('.nav-links a');

  const searchToggle = document.getElementById('searchToggle');
  const searchForm   = document.getElementById('searchForm');
  const searchBox    = document.getElementById('searchBox');

  const themeToggle  = document.getElementById('themeToggle');

  const greeting     = document.getElementById('greeting');
  const timeDisplay  = document.getElementById('timeDisplay');
  const liveStatus   = document.getElementById('liveStatus');

  const typedEl      = document.getElementById('typedLocation');

  const progressFill = document.getElementById('progressFill');
  const waypoints     = document.querySelectorAll('.waypoint');

  const counters     = document.querySelectorAll('.stat-number');
  const revealEls    = document.querySelectorAll('.reveal');

  const reportCards  = document.querySelectorAll('.report-card');
  const reportDotsWrap = document.getElementById('reportDots');
  const prevReport   = document.getElementById('prevReport');
  const nextReport   = document.getElementById('nextReport');

  const contactForm  = document.getElementById('contactForm');
  const formMessage  = document.getElementById('formMessage');

  const backToTop    = document.getElementById('backToTop');
  const heroContours = document.getElementById('heroContours');

  const sections     = document.querySelectorAll('main section[id], .sidebar #about');

  /* ---------- mobile menu ---------- */
  if (menuToggle && navWrap) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navWrap.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navWrap.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  /* ---------- search toggle ---------- */
  if (searchToggle && searchForm) {
    searchToggle.addEventListener('click', () => {
      const isOpen = searchForm.classList.toggle('active');
      searchToggle.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) searchBox.focus();
    });

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (searchBox.value.trim()) {
        searchToggle.innerHTML = '<i class="fa-solid fa-check"></i>';
        setTimeout(() => {
          searchToggle.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i>';
        }, 1200);
        searchForm.reset();
        searchForm.classList.remove('active');
      }
    });
  }

  /* ---------- day / night theme ---------- */
  const applyTheme = (mode) => {
    document.body.classList.toggle('day', mode === 'day');
    themeToggle.innerHTML = mode === 'day'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  };

  const savedTheme = localStorage.getItem('trailhead-theme') || 'night';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = document.body.classList.contains('day') ? 'night' : 'day';
    applyTheme(next);
    localStorage.setItem('trailhead-theme', next);
  });

  /* ---------- live field clock ---------- */
  function updateClock() {
    const now = new Date();
    const timeFormatter = new Intl.DateTimeFormat('en', {
      hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true,
    });
    const hour = now.getHours();
    const dayGreeting = hour < 5 ? 'still dark out here'
      : hour < 12 ? 'good morning from the trailhead'
      : hour < 18 ? 'good afternoon from the trailhead'
      : hour < 22 ? 'good evening from camp'
      : 'quiet hours at camp';

    greeting.textContent = dayGreeting;
    timeDisplay.textContent = timeFormatter.format(now);

    const onTrail = hour >= 6 && hour < 21;
    liveStatus.textContent = onTrail ? 'on trail' : 'off grid';
    liveStatus.classList.toggle('on', onTrail);
    liveStatus.classList.toggle('off', !onTrail);
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------- typing effect ---------- */
  const locations = [
    'a canvas tent, Kilimanjaro',
    'a stone bothy, the Faroes',
    'a teahouse, Annapurna',
    'a dry riverbed, Atacama',
    'a bus shelter, Patagonia',
  ];
  let locIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = locations[locIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        locIndex = (locIndex + 1) % locations.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  /* ---------- hero contour parallax ---------- */
  if (heroContours && window.matchMedia('(hover: hover)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 12;
      heroContours.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ---------- scroll progress + waypoints ---------- */
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressFill.style.width = `${Math.min(pct, 100)}%`;
  }
  window.addEventListener('scroll', updateProgress);
  updateProgress();

  waypoints.forEach((wp) => {
    wp.addEventListener('click', () => {
      const target = document.getElementById(wp.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- scrollspy (nav + waypoints) ---------- */
  function setActiveSection() {
    const scrollPosition = window.scrollY + 160;
    sections.forEach((section) => {
      const id = section.getAttribute('id');
      if (!id) return;
      const inView = section.offsetTop <= scrollPosition &&
        section.offsetTop + section.offsetHeight > scrollPosition;
      if (inView) {
        navLinks.forEach((item) => item.classList.remove('active'));
        document.querySelector(`.nav-links a[href="#${id}"]`)?.classList.add('active');

        waypoints.forEach((wp) => wp.classList.remove('is-active'));
        document.querySelector(`.waypoint[data-section="${id}"]`)?.classList.add('is-active');
      }
    });
  }
  window.addEventListener('scroll', setActiveSection);
  setActiveSection();

  /* ---------- reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- counters ---------- */
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const suffix = counter.dataset.suffix || '';
      const duration = 1400;
      const stepTime = Math.max(16, Math.floor(duration / target));
      let current = 0;

      const timer = setInterval(() => {
        current += Math.max(1, Math.floor(target / 80));
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = `${current}${suffix}`;
      }, stepTime);

      observer.unobserve(counter);
    });
  }, { threshold: 0.5 });
  counters.forEach((counter) => counterObserver.observe(counter));

  /* ---------- reader reports carousel ---------- */
  let reportIndex = 0;

  reportCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show report ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showReport(i));
    reportDotsWrap.appendChild(dot);
  });
  const reportDots = reportDotsWrap.querySelectorAll('button');

  function showReport(index) {
    reportCards.forEach((card, i) => card.classList.toggle('active', i === index));
    reportDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    reportIndex = index;
  }

  prevReport?.addEventListener('click', () => {
    showReport((reportIndex - 1 + reportCards.length) % reportCards.length);
  });
  nextReport?.addEventListener('click', () => {
    showReport((reportIndex + 1) % reportCards.length);
  });

  let reportTimer = setInterval(() => {
    showReport((reportIndex + 1) % reportCards.length);
  }, 6000);

  const reportsCarousel = document.querySelector('.reports-carousel');
  reportsCarousel?.addEventListener('mouseenter', () => clearInterval(reportTimer));
  reportsCarousel?.addEventListener('mouseleave', () => {
    reportTimer = setInterval(() => {
      showReport((reportIndex + 1) % reportCards.length);
    }, 6000);
  });

  /* ---------- contact form ---------- */
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const message = document.getElementById('cMessage').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !message) {
      formMessage.textContent = 'A name, a real email and a message get your report to camp.';
      formMessage.classList.add('error');
      return;
    }

    formMessage.classList.remove('error');
    formMessage.textContent = `Logged. Thanks, ${name.split(' ')[0]} — expect a reply once there's signal.`;
    contactForm.reset();
  });

  /* ---------- back to top ---------- */
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 600);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});