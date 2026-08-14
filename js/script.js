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

const setupReveal = () => {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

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
    if (href === currentHash) link.classList.add('is-active');
    else if (href === '#top' && currentHash === '#top') link.classList.add('is-active');
  });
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

document.addEventListener('DOMContentLoaded', () => {
  setWhatsAppLinks();
  setupMenu();
  setupHeader();
  setupReveal();
  setupYear();
  setupLazyVideos();
  setupActiveNav();
  setupTopLink();
});
