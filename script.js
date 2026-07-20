/* ─────────────────────────────────────────────────
   PRAXIS AM WALL — Premium Animations & Interactions
   ───────────────────────────────────────────────── */

(function () {
  'use strict';

  /* ── Loader ──────────────────────────────────────── */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader')?.classList.add('loaded');
    }, 1200);
  });

  /* ── Navigation ──────────────────────────────────── */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');

  // Scroll-based nav styling
  const onNavScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();

  // Mobile menu
  burger?.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    burger.classList.toggle('active');
    navLinks?.classList.toggle('open');
    document.body.style.overflow = !expanded ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger?.classList.remove('active');
      burger?.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── Scroll Reveal (IntersectionObserver) ────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  /* ── Smooth Parallax on Hero ─────────────────────── */
  const heroImg = document.querySelector('.hero__img');
  const heroContent = document.querySelector('.hero__content');

  if (heroImg && heroContent) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (scrollY < window.innerHeight) {
            const speed = scrollY * 0.3;
            heroImg.style.transform = `scale(1.06) translateY(${speed}px)`;
            heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
            heroContent.style.opacity = String(1 - scrollY / (window.innerHeight * 0.7));
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Magnetic Hover Buttons ──────────────────────── */
  const magnetBtns = document.querySelectorAll('.btn--hero-primary, .btn--cta-primary, .btn--primary');

  magnetBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ── Counter Animation ───────────────────────────── */
  const animateCounters = () => {
    const counters = document.querySelectorAll('.trust__stat-num');
    counters.forEach(counter => {
      const raw = counter.textContent.trim();
      const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
      const suffix = raw.replace(/[0-9.]/g, '');
      if (isNaN(num)) return;

      let start = 0;
      const duration = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * num;
        counter.textContent = (Number.isInteger(num) ? Math.floor(current) : current.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };

  // Trigger counter when trust section enters viewport
  const trustSection = document.querySelector('.trust');
  if (trustSection && 'IntersectionObserver' in window) {
    let countersAnimated = false;
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    counterObserver.observe(trustSection);
  }

  /* ── Hero Rating Number Roll ─────────────────────── */
  const heroRating = document.querySelector('.hero__rating-num');
  if (heroRating) {
    heroRating.style.opacity = '0';
    heroRating.style.transform = 'translateY(8px)';
    setTimeout(() => {
      heroRating.style.transition = 'opacity .6s ease, transform .6s ease';
      heroRating.style.opacity = '1';
      heroRating.style.transform = 'translateY(0)';
    }, 1400);
  }

  /* ── Gallery Image Reveal Effect ─────────────────── */
  const galleryItems = document.querySelectorAll('.gallery__item');
  if ('IntersectionObserver' in window) {
    const galleryObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.clipPath = 'inset(0% 0% 0% 0%)';
            entry.target.style.opacity = '1';
          }, i * 80);
          galleryObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    galleryItems.forEach(item => {
      item.style.clipPath = 'inset(0% 0% 100% 0%)';
      item.style.opacity = '0';
      item.style.transition = 'clip-path .9s cubic-bezier(.16,1,.3,1), opacity .5s ease';
      galleryObserver.observe(item);
    });
  }

  /* ── Service Tile Hover Line Reveal ──────────────── */
  const serviceTiles = document.querySelectorAll('.service-tile');
  serviceTiles.forEach(tile => {
    const title = tile.querySelector('.service-tile__title');
    if (title) {
      title.style.backgroundImage = 'linear-gradient(var(--primary), var(--primary))';
      title.style.backgroundSize = '0% 1px';
      title.style.backgroundRepeat = 'no-repeat';
      title.style.backgroundPosition = '0 100%';
      title.style.transition = 'background-size .4s ease';
      tile.addEventListener('mouseenter', () => {
        title.style.backgroundSize = '100% 1px';
      });
      tile.addEventListener('mouseleave', () => {
        title.style.backgroundSize = '0% 1px';
      });
    }
  });

  /* ── Why Items: Staggered Reveal ─────────────────── */
  const whyItems = document.querySelectorAll('.why__item');
  if ('IntersectionObserver' in window) {
    const whyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const items = entry.target.closest('.why__list')?.querySelectorAll('.why__item');
          items?.forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('revealed');
            }, i * 70);
          });
          whyObserver.disconnect();
        }
      });
    }, { threshold: 0.2 });
    if (whyItems.length) whyObserver.observe(whyItems[0]);
  }

  /* ── Cursor Trail (Desktop Only) ─────────────────── */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 8px;
      height: 8px;
      background: var(--primary);
      border-radius: 50%;
      pointer-events: none;
      z-index: 99999;
      transform: translate(-50%, -50%);
      transition: width .2s ease, height .2s ease, background .2s ease, opacity .3s ease;
      mix-blend-mode: normal;
    `;
    document.body.appendChild(cursor);

    const cursorRing = document.createElement('div');
    cursorRing.id = 'cursor-ring';
    cursorRing.style.cssText = `
      position: fixed;
      width: 32px;
      height: 32px;
      border: 1px solid rgba(14,90,115,.4);
      border-radius: 50%;
      pointer-events: none;
      z-index: 99998;
      transform: translate(-50%, -50%);
      transition: width .4s ease, height .4s ease, border-color .3s ease, transform .08s linear;
    `;
    document.body.appendChild(cursorRing);

    let cx = 0, cy = 0;
    let rx = 0, ry = 0;

    document.addEventListener('mousemove', (e) => {
      cx = e.clientX;
      cy = e.clientY;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
    });

    // Smooth ring follow
    const followRing = () => {
      rx += (cx - rx) * 0.12;
      ry += (cy - ry) * 0.12;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(followRing);
    };
    followRing();

    // Grow on hover
    const interactiveEls = document.querySelectorAll('a, button, .gallery__item, .review-item, .service-tile');
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
        cursorRing.style.width = '52px';
        cursorRing.style.height = '52px';
        cursorRing.style.borderColor = 'rgba(14,90,115,.6)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '8px';
        cursor.style.height = '8px';
        cursorRing.style.width = '32px';
        cursorRing.style.height = '32px';
        cursorRing.style.borderColor = 'rgba(14,90,115,.4)';
      });
    });

    document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; cursorRing.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; cursorRing.style.opacity = '1'; });
  }

  /* ── Active Nav Link on Scroll ───────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinkEls.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--primary)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => sectionObserver.observe(section));

  /* ── Smooth Scroll for Anchor Links ──────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = nav?.offsetHeight || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Doctor Card 3D Tilt ─────────────────────────── */
  const doctorCards = document.querySelectorAll('.doctor-card');
  doctorCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── Treatment items staggered appear ────────────── */
  const treatmentItems = document.querySelectorAll('.treatment-item');
  if ('IntersectionObserver' in window) {
    const treatObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          treatObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    treatmentItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(30px)';
      item.style.transition = 'opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1)';
      treatObserver.observe(item);
    });
  }

  /* ── Stars Rating Animation ──────────────────────── */
  const starEls = document.querySelectorAll('.review-item__stars');
  starEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-10px)';
    el.style.transition = `opacity .4s ease ${i * .05}s, transform .4s ease ${i * .05}s`;
  });

  if ('IntersectionObserver' in window) {
    const reviewsGrid = document.querySelector('.reviews__grid');
    if (reviewsGrid) {
      const starsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            starEls.forEach(el => {
              el.style.opacity = '1';
              el.style.transform = 'none';
            });
            starsObserver.disconnect();
          }
        });
      }, { threshold: 0.2 });
      starsObserver.observe(reviewsGrid);
    }
  }

  console.log('✦ Praxis am Wall — Premium Dental Website Loaded');
})();
