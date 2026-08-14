const whatsappMessage = "Olá! Gostaria de conversar sobre um projeto da Editorial44.";

const setWhatsAppLinks = () => {
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    const existingHref = link.getAttribute('href');
    if (existingHref && existingHref.includes('wa.me')) {
      const baseUrl = existingHref.split('?')[0];
      link.setAttribute('href', `${baseUrl}?text=${encodeURIComponent(whatsappMessage)}`);
    }
  });
};

const setupMenu = () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (!menuToggle || !siteNav) return;

  const closeMenu = () => {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      siteNav.classList.add('is-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
    }
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 860) closeMenu();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
};

const setupHeader = () => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
};

const setupProgressIndicator = () => {
  const progressBar = document.getElementById('progressBar');
  if (!progressBar) return;

  const updateProgress = () => {
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = totalScrollable > 0 ? (window.scrollY / totalScrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
};

const setupReveal = () => {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  revealItems.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index * 90, 420)}ms`);
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
};

const setupYear = () => {
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();
};

const setupLazyVideos = () => {
  const videos = document.querySelectorAll('.lazy-video');
  if (!videos.length) return;

  const loadVideo = (video) => {
    if (!video.dataset.src || video.dataset.loaded === 'true') return;

    video.src = video.dataset.src;
    video.load();
    video.dataset.loaded = 'true';
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadVideo(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '220px 0px' }
  );

  videos.forEach((video) => {
    observer.observe(video);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      videos.forEach((video) => video.pause());
    } else {
      videos.forEach((video) => {
        if (video.dataset.loaded === 'true' && video.readyState >= 2) {
          video.play().catch(() => {});
        }
      });
    }
  });
};

const setupActiveNav = () => {
  const currentHash = window.location.hash || '#top';
  const links = document.querySelectorAll('.site-nav a');

  links.forEach((link) => {
    const href = link.getAttribute('href');
    const normalizedHref = href && href.includes('#') ? href.split('#')[1] : '';
    link.classList.toggle('is-active', href === currentHash || (href === 'index.html#top' && currentHash === '#top'));
    if (href && href.startsWith('#')) {
      link.dataset.section = href;
    }
  });

  const sectionTargets = [...document.querySelectorAll('main section[id], .page-top-anchor')].filter((section) => section.id || section.classList.contains('page-top-anchor'));
  if (!sectionTargets.length) return;

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;

    const activeId = visible.target.id || '#top';
    const targetLink = document.querySelector(`.site-nav a[href$="${activeId}"]`);

    if (targetLink) {
      links.forEach((link) => link.classList.toggle('is-active', link === targetLink));
    }
  }, { threshold: [0.2, 0.45, 0.7] });

  sectionTargets.forEach((section) => observer.observe(section));
};

const setupTopLink = () => {
  const topLinks = document.querySelectorAll('a[href*="#top"], a[href*="index.html#top"]');

  topLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetUrl = new URL(link.href, window.location.href);
      const isSamePage = targetUrl.pathname === window.location.pathname;
      const isTopAnchor = targetUrl.hash === '#top';

      if (!isSamePage || !isTopAnchor) return;

      event.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      history.replaceState(null, '', window.location.pathname + '#top');
      window.setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }, 200);
    });
  });
};

const setupScrollTopButton = () => {
  const scrollTopButton = document.querySelector('.scroll-top');
  if (!scrollTopButton) return;

  const toggleVisibility = () => {
    const shouldShow = window.scrollY > 420;
    scrollTopButton.classList.toggle('is-visible', shouldShow);
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });
};

const setupContextCursor = () => {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-follower';
  cursor.textContent = 'ver';
  document.body.appendChild(cursor);

  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.remove();
    return;
  }

  const interactiveTargets = document.querySelectorAll('a, button, .service-item, .team-card, .blog-card, .metric-box, .btn');

  const moveCursor = (event) => {
    cursor.style.opacity = '1';
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  };

  document.addEventListener('pointermove', moveCursor, { passive: true });
  document.addEventListener('pointerleave', () => {
    cursor.style.opacity = '0';
  }, { passive: true });

  interactiveTargets.forEach((target) => {
    target.addEventListener('pointerenter', () => {
      cursor.classList.add('is-active');
      cursor.textContent = 'ver';
    });

    target.addEventListener('pointerleave', () => {
      cursor.classList.remove('is-active');
      cursor.textContent = 'ver';
    });
  });
};

const setupHeroInteractions = () => {
  const hero = document.querySelector('.hero');
  const heroVisual = document.querySelector('.hero-visual');
  const heroVideo = document.querySelector('.hero-video-frame');
  const hero44 = document.querySelector('.hero-44');
  const cursorFollower = document.querySelector('.hero-cursor-follower');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const heroCopy = document.querySelector('.hero-copy');
  const buttons = document.querySelectorAll('.btn');

  if (!hero || !heroVisual || !heroVideo) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const state = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    rotateX: 0,
    rotateY: 0,
    targetRotateX: 0,
    targetRotateY: 0,
    scrollY: 0,
    frameId: null,
  };

  const updateMagneticButton = (button, event) => {
    const rect = button.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const x = ((offsetX / rect.width) - 0.5) * 8;
    const y = ((offsetY / rect.height) - 0.5) * 8;
    button.style.setProperty('--mag-x', `${x}px`);
    button.style.setProperty('--mag-y', `${y}px`);
  };

  buttons.forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      updateMagneticButton(button, event);
    });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--mag-x', '0px');
      button.style.setProperty('--mag-y', '0px');
    });
  });

  const render = () => {
    state.currentX += (state.targetX - state.currentX) * 0.12;
    state.currentY += (state.targetY - state.currentY) * 0.12;
    state.rotateX += (state.targetRotateX - state.rotateX) * 0.08;
    state.rotateY += (state.targetRotateY - state.rotateY) * 0.08;

    state.currentX = Math.max(-6, Math.min(6, state.currentX));
    state.currentY = Math.max(-6, Math.min(6, state.currentY));

    const scrollFactor = Math.min(window.scrollY / 420, 1);
    const scale = 1 + scrollFactor * 0.04;
    const borderRadius = 26 - scrollFactor * 8;
    const offsetY = Math.min(window.scrollY * 0.08, 24);

    heroVideo.style.transform = `translate3d(${state.currentX}px, ${state.currentY}px, 0) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) scale(${scale})`;
    heroVideo.style.borderRadius = `${borderRadius}px`;

    if (hero44) {
      hero44.style.transform = `translate3d(${state.currentX * -0.9}px, ${state.currentY * -0.7 + offsetY * 0.5}px, 0)`;
    }

    if (heroCopy) {
      heroCopy.style.transform = `translate3d(0, ${offsetY * 0.18}px, 0)`;
    }

    if (scrollIndicator) {
      const shouldHide = window.scrollY > 40;
      scrollIndicator.style.opacity = shouldHide ? '0' : '1';
      scrollIndicator.style.transform = `translateY(${shouldHide ? '10px' : '0px'})`;
    }

    state.frameId = requestAnimationFrame(render);
  };

  const updatePointer = (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) - 0.5;
    const y = ((event.clientY - rect.top) / rect.height) - 0.5;

    state.targetX = Math.max(-6, Math.min(6, x * 6));
    state.targetY = Math.max(-6, Math.min(6, y * -6));
    state.targetRotateX = y * -2;
    state.targetRotateY = x * 1.8;

    if (cursorFollower) {
      cursorFollower.style.left = `${event.clientX - rect.left}px`;
      cursorFollower.style.top = `${event.clientY - rect.top}px`;
    }
  };

  hero.addEventListener('pointermove', updatePointer, { passive: true });
  hero.addEventListener('pointerleave', () => {
    state.targetX = 0;
    state.targetY = 0;
    state.targetRotateX = 0;
    state.targetRotateY = 0;
    if (cursorFollower) {
      cursorFollower.style.opacity = '0';
    }
  }, { passive: true });
  hero.addEventListener('pointerenter', () => {
    if (cursorFollower) {
      cursorFollower.style.opacity = '1';
    }
  }, { passive: true });

  window.addEventListener('scroll', () => {
    state.scrollY = window.scrollY;
  }, { passive: true });

  render();
};

const setupEditorialHighlights = () => {
  const words = document.querySelectorAll('.accent-words span');
  if (!words.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        words.forEach((item) => item.classList.toggle('is-active', item === entry.target));
      }
    });
  }, { threshold: 0.7 });

  words.forEach((word) => observer.observe(word));
};

const setupPillarInteraction = () => {
  const pillars = document.querySelectorAll('.pillar');
  if (!pillars.length) return;

  pillars.forEach((pillar) => {
    pillar.addEventListener('pointerenter', () => {
      pillars.forEach((item) => item.classList.toggle('is-active', item === pillar));
    });

    pillar.addEventListener('pointerleave', () => {
      pillars.forEach((item) => item.classList.remove('is-active'));
    });
  });
};

const setupServiceInteraction = () => {
  const services = document.querySelectorAll('.service-item');
  if (!services.length) return;

  services.forEach((service) => {
    service.addEventListener('pointerenter', () => {
      services.forEach((item) => item.classList.toggle('is-active', item === service));
    });

    service.addEventListener('pointerleave', () => {
      services.forEach((item) => item.classList.remove('is-active'));
    });
  });
};
const setupParallax = () => {
  const elements = document.querySelectorAll('[data-parallax]');
  if (!elements.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const updateParallax = () => {
    elements.forEach((element) => {
      const speed = Number(element.dataset.speed || 0.12);
      const rect = element.getBoundingClientRect();
      const offset = (window.innerHeight - rect.top) * speed;
      const translateY = Math.min(60, Math.max(-60, (offset - window.innerHeight * 0.35) * 0.12));
      element.style.transform = `translate3d(0, ${translateY}px, 0)`;
    });
  };

  updateParallax();
  window.addEventListener('scroll', updateParallax, { passive: true });
  window.addEventListener('resize', updateParallax, { passive: true });
};
const setupProcessTimeline = () => {
  const steps = document.querySelectorAll('.process-item');
  if (!steps.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeStep = entry.target;
        steps.forEach((step) => step.classList.toggle('is-active', step === activeStep));
      }
    });
  }, { threshold: 0.7 });

  steps.forEach((step) => observer.observe(step));
};

const setupFinalCtaHighlight = () => {
  const cta = document.querySelector('.cta-box');
  if (!cta) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      cta.classList.toggle('is-highlighted', entry.isIntersecting);
    });
  }, { threshold: 0.5 });

  observer.observe(cta);
};

document.addEventListener('DOMContentLoaded', () => {
  setWhatsAppLinks();
  setupMenu();
  setupHeader();
  setupProgressIndicator();
  setupReveal();
  setupYear();
  setupLazyVideos();
  setupActiveNav();
  setupTopLink();
  setupScrollTopButton();
  setupContextCursor();
  setupHeroInteractions();
  setupParallax();
  setupEditorialHighlights();
  setupPillarInteraction();
  setupServiceInteraction();
  setupProcessTimeline();
  setupFinalCtaHighlight();
});
