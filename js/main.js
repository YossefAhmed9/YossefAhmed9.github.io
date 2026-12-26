/**
 * Portfolio Main Script
 * Handles dynamic project rendering, 3D phone mockups, image carousels,
 * category filtering, tech stack rendering, particle background,
 * and full-screen lightbox modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  // State management for project screenshot sliders
  const projectSlideIndices = {};

  // DOM Elements
  const productionContainer = document.getElementById('productionContainer');
  const sideContainer = document.getElementById('sideContainer');
  const filterTabsContainer = document.getElementById('filterTabs');
  const skillsGrid = document.getElementById('skillsGrid');
  const navbar = document.getElementById('navbar');

  // Lightbox Modal Elements
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxThumbnails = document.getElementById('lightboxThumbnails');

  let currentActiveProject = null;
  let currentActivePhotoIndex = 0;

  // --------------------------------------------------------------------------
  // 1. PROJECT CARD BUILDER (shared utility)
  // --------------------------------------------------------------------------
  function buildProjectCard(project, isProduction = false, cardIndex = 0) {
    if (projectSlideIndices[project.id] === undefined) {
      projectSlideIndices[project.id] = 0;
    }

    const currentIndex = projectSlideIndices[project.id];
    const initialScreenshot = project.screenshots[currentIndex] || project.screenshots[0];
    const hasMultipleScreenshots = project.screenshots.length > 1;
    const isLcpCandidate = isProduction && cardIndex === 0;
    const imgLoadAttrs = isLcpCandidate ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';

    const productionBadge = isProduction
      ? `<div class="prod-badge">
           <span class="prod-badge-dot"></span>
           ${project.client ? project.client : 'Production App'}
         </div>`
      : '';

    const versionPill = project.version
      ? project.version === 'redesign'
        ? `<div class="version-pill version-pill--redesign">
             <span class="version-pill-dot"></span>
             Rebrand &amp; Redesign
           </div>`
        : `<div class="version-pill version-pill--original">
             <span class="version-pill-dot"></span>
             Original Version
           </div>`
      : '';

    const mockupHTML = `
      <div class="project-mockup-wrapper">
        <div class="phone-mockup ${isProduction ? 'phone-mockup--production' : ''}">
          <!-- Status Bar -->
          <div class="phone-status-bar">
            <span>9:41</span>
            <span>5G ⚡</span>
          </div>
          <!-- Dynamic Island / Notch -->
          <div class="phone-notch"></div>

          <!-- Screen Viewport -->
          <div class="phone-screen" onclick="openLightbox('${project.id}')">
            <img
              id="phone-img-${project.id}"
              src="${initialScreenshot.src}"
              alt="${initialScreenshot.alt}"
              class="phone-screen-img"
              ${imgLoadAttrs}
            />
          </div>

          <!-- Home Bar Indicator -->
          <div class="phone-home-bar"></div>

          <!-- Carousel Nav Controls -->
          ${hasMultipleScreenshots ? `
            <button type="button" class="phone-nav-btn prev" aria-label="Previous screenshot" onclick="navigatePhoneSlide('${project.id}', -1, event)">‹</button>
            <button type="button" class="phone-nav-btn next" aria-label="Next screenshot" onclick="navigatePhoneSlide('${project.id}', 1, event)">›</button>
            <div class="screen-counter-badge" id="phone-counter-${project.id}">${currentIndex + 1} / ${project.screenshots.length}</div>
          ` : ''}
        </div>
      </div>
    `;

    const tagsHTML = project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');

    const hasDetails = project.details &&
      (project.details.overview || project.details.architecture || project.details.flow);

    const repoActionHTML = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
           <svg viewBox="0 0 24 24" fill="currentColor">
             <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
           </svg>
           Source Code
         </a>`
      : isProduction
        ? `<span class="private-repo-badge" title="Client proprietary source code">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13">
               <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
               <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
             </svg>
             Private Client Repo
           </span>`
        : '';

    return `
      <article class="project-card ${isProduction ? 'project-card--production' : 'project-card--side'}" data-category="${project.category}">
        ${mockupHTML}
        <div class="project-info">
          ${productionBadge}
          ${versionPill}
          <span class="project-category-tag">${project.categoryLabel}</span>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="tech-stack-list">
            ${tagsHTML}
          </div>
          <div class="project-actions">
            ${repoActionHTML}
            <button type="button" onclick="openLightbox('${project.id}', 0)" class="btn btn-outline btn-sm">
              View All Screens (${project.screenshots.length})
            </button>
            ${hasDetails ? `
              <button type="button" onclick="openProjectDrawer('${project.id}')" class="btn btn-deep-dive btn-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
                Deep Dive
              </button>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // 2. RENDER PRODUCTION PROJECTS
  // --------------------------------------------------------------------------
  function renderProductionProjects() {
    if (!productionContainer) return;
    const production = projectsData.filter(p => p.type === 'production');
    productionContainer.innerHTML = production.map((p, idx) => buildProjectCard(p, true, idx)).join('');
  }

  // --------------------------------------------------------------------------
  // 3. RENDER SIDE PROJECTS (with dynamic filter support)
  // --------------------------------------------------------------------------
  const CATEGORY_LABELS = {
    medical: 'Medical',
    api: 'API & BLoC',
    ecommerce: 'E-Commerce',
    realtime: 'Real-Time',
    elearning: 'E-Learning',
    news: 'News & Media',
  };

  function setupSideFilterTabs() {
    if (!filterTabsContainer) return;
    const sideProjects = projectsData.filter(p => p.type === 'side');
    const categories = [...new Set(sideProjects.map(p => p.category))];

    if (sideProjects.length <= 1 || categories.length <= 1) {
      filterTabsContainer.hidden = true;
      filterTabsContainer.innerHTML = '';
      return;
    }

    filterTabsContainer.hidden = false;
    filterTabsContainer.innerHTML = [
      `<button type="button" class="filter-btn active" data-filter="all">All</button>`,
      ...categories.map(cat => `<button type="button" class="filter-btn" data-filter="${cat}">${CATEGORY_LABELS[cat] || cat}</button>`)
    ].join('');
  }

  function renderSideProjects(filter = 'all') {
    if (!sideContainer) return;

    const sideProjects = projectsData.filter(p => p.type === 'side');
    const filtered = filter === 'all'
      ? sideProjects
      : sideProjects.filter(p => p.category === filter);

    sideContainer.classList.toggle('side-projects-grid--single', filtered.length === 1);

    if (filtered.length === 0) {
      sideContainer.innerHTML = `
        <div style="text-align: center; padding: 60px; color: var(--text-muted); grid-column: 1/-1;">
          <p>No projects found in this category.</p>
        </div>
      `;
      return;
    }

    sideContainer.innerHTML = filtered.map((p, idx) => buildProjectCard(p, false, idx)).join('');
    observeRevealTargets();
  }

  // --------------------------------------------------------------------------
  // 4. CATEGORY FILTER TABS
  // --------------------------------------------------------------------------
  if (filterTabsContainer) {
    filterTabsContainer.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;

      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      const filterCategory = e.target.getAttribute('data-filter');
      renderSideProjects(filterCategory);
    });
  }

  // --------------------------------------------------------------------------
  // 5. RENDER TECH STACK
  // --------------------------------------------------------------------------
  function renderTechStack() {
    if (!skillsGrid || typeof techStack === 'undefined') return;

    skillsGrid.innerHTML = techStack.map(skill => `
      <div class="skill-card">
        <div class="skill-icon">${skill.icon}</div>
        <div class="skill-info">
          <div class="skill-name-row">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-category-badge">${skill.category}</span>
          </div>
          <div class="skill-bar-track">
            <div
              class="skill-bar-fill"
              style="--skill-color: ${skill.color}; --skill-level: ${skill.level}%"
            ></div>
          </div>
        </div>
      </div>
    `).join('');

    // Animate bars in after a small delay (so transition fires)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.classList.add('animate');
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. GLOBAL: PHONE CAROUSEL NAVIGATION
  // --------------------------------------------------------------------------
  window.navigatePhoneSlide = function(projectId, direction, event) {
    if (event) event.stopPropagation();

    const project = projectsData.find(p => p.id === projectId);
    if (!project || project.screenshots.length <= 1) return;

    let currentIndex = projectSlideIndices[projectId] || 0;
    currentIndex = (currentIndex + direction + project.screenshots.length) % project.screenshots.length;
    projectSlideIndices[projectId] = currentIndex;

    const imgElement = document.getElementById(`phone-img-${projectId}`);
    const counterElement = document.getElementById(`phone-counter-${projectId}`);
    const nextScreenshot = project.screenshots[currentIndex];

    if (imgElement) {
      imgElement.style.opacity = '0';
      setTimeout(() => {
        imgElement.src = nextScreenshot.src;
        imgElement.alt = nextScreenshot.alt;
        imgElement.style.opacity = '1';
      }, 150);
    }

    if (counterElement) {
      counterElement.textContent = `${currentIndex + 1} / ${project.screenshots.length}`;
    }

    // Preload adjacent slides for smoother carousel navigation
    const nextIdx = (currentIndex + 1) % project.screenshots.length;
    const prevIdx = (currentIndex - 1 + project.screenshots.length) % project.screenshots.length;
    [nextIdx, prevIdx].forEach(idx => {
      const preloader = new Image();
      preloader.src = project.screenshots[idx].src;
    });
  };

  // --------------------------------------------------------------------------
  // 7. LIGHTBOX MODAL SHOWCASE
  // --------------------------------------------------------------------------
  window.openLightbox = function(projectId, photoIndex) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    currentActiveProject = project;
    currentActivePhotoIndex = typeof photoIndex === 'number'
      ? photoIndex
      : (projectSlideIndices[projectId] || 0);

    updateLightboxView();

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function updateLightboxView() {
    if (!currentActiveProject) return;
    const screenshot = currentActiveProject.screenshots[currentActivePhotoIndex];

    lightboxImg.src = screenshot.src;
    lightboxImg.alt = screenshot.alt;
    lightboxTitle.textContent = currentActiveProject.title;
    lightboxCaption.textContent = `${screenshot.alt} (${currentActivePhotoIndex + 1} / ${currentActiveProject.screenshots.length})`;

    // Build Thumbnails — inject group separators when label changes (e.g. New → Old)
    let lastLabel = null;
    const thumbsHTML = currentActiveProject.screenshots.map((s, idx) => {
      let separator = '';
      if (s.label && s.label !== lastLabel) {
        separator = `<div class="thumb-group-label thumb-group-label--${s.label.toLowerCase()}">${s.label === 'New' ? '✦ Redesign' : '◈ Original'}</div>`;
        lastLabel = s.label;
      }
      return separator + `
        <div class="thumb-item ${idx === currentActivePhotoIndex ? 'active' : ''}" onclick="switchLightboxThumb(${idx})">
          <img src="${s.src}" alt="${s.alt}" loading="lazy" decoding="async">
          ${s.label ? `<span class="thumb-label thumb-label--${s.label.toLowerCase()}">${s.label}</span>` : ''}
        </div>`;
    }).join('');
    lightboxThumbnails.innerHTML = thumbsHTML;
  }

  window.switchLightboxThumb = function(index) {
    currentActivePhotoIndex = index;
    updateLightboxView();
  };

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      if (!currentActiveProject) return;
      currentActivePhotoIndex = (currentActivePhotoIndex - 1 + currentActiveProject.screenshots.length) % currentActiveProject.screenshots.length;
      updateLightboxView();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      if (!currentActiveProject) return;
      currentActivePhotoIndex = (currentActivePhotoIndex + 1) % currentActiveProject.screenshots.length;
      updateLightboxView();
    });
  }

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
    if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
  });

  // Close when clicking modal backdrop & add touch swipe support
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-body')) {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    lightboxModal.addEventListener('touchstart', (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].screenX;
      }
    }, { passive: true });
    lightboxModal.addEventListener('touchend', (e) => {
      if (!lightboxModal.classList.contains('active') || !e.changedTouches || !e.changedTouches[0]) return;
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        if (deltaX < 0 && lightboxNext) lightboxNext.click();
        if (deltaX > 0 && lightboxPrev) lightboxPrev.click();
      }
    }, { passive: true });
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8. NAVBAR SCROLL EFFECT
  // --------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 9. SCROLL-REVEAL ANIMATIONS (Intersection Observer)
  // --------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  // Observe sections after render
  function observeRevealTargets() {
    document.querySelectorAll('.project-card, .skill-card, .section-header').forEach(el => {
      if (el.classList.contains('revealed')) return;
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    });
  }

  // --------------------------------------------------------------------------
  // 10. PARTICLE CANVAS ANIMATION (respects reduced motion + pauses hidden tab)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('particles');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = null;
    let resizeTimer = null;

    const particles = [];
    const particleCount = width < 768 ? 28 : Math.min(Math.floor(width / 18), 65);
    const maxDist = 110;
    const maxDistSq = maxDist * maxDist;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.7;
        this.speedY = (Math.random() - 0.5) * 0.7;
        this.opacity = Math.random() * 0.45 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }

      draw() {
        ctx.fillStyle = `rgba(0, 245, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Connect near particles (check squared distance before sqrt)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            ctx.strokeStyle = `rgba(0, 245, 255, ${0.14 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animateParticles);
    }

    function startAnimation() {
      if (rafId === null) rafId = requestAnimationFrame(animateParticles);
    }

    function stopAnimation() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    startAnimation();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    });

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 11. PROJECT DEEP DIVE DRAWER
  // --------------------------------------------------------------------------
  const drawerOverlay  = document.getElementById('projectDrawerOverlay');
  const drawerPanel    = document.getElementById('projectDrawer');
  const drawerClose    = document.getElementById('drawerClose');
  const drawerTitle    = document.getElementById('drawerTitle');
  const drawerCategory = document.getElementById('drawerCategory');
  const drawerTabs     = document.querySelectorAll('.drawer-tab');
  const drawerPanels   = document.querySelectorAll('.drawer-panel');

  window.openProjectDrawer = function(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project || !project.details) return;

    // Populate header
    drawerTitle.textContent    = project.title;
    drawerCategory.textContent = project.categoryLabel;

    // Populate tab panels
    document.getElementById('drawerOverview').innerHTML      = formatDrawerText(project.details.overview, 'No overview added yet.');
    document.getElementById('drawerArchitecture').innerHTML  = formatDrawerText(project.details.architecture, 'Architecture details coming soon.');
    document.getElementById('drawerFlow').innerHTML          = formatDrawerText(project.details.flow, 'App flow description coming soon.');

    // Activate first tab
    drawerTabs.forEach(t => t.classList.remove('active'));
    drawerPanels.forEach(p => p.classList.remove('active'));
    drawerTabs[0] && drawerTabs[0].classList.add('active');
    drawerPanels[0] && drawerPanels[0].classList.add('active');

    drawerOverlay.classList.add('active');
    drawerPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function formatDrawerText(text, fallback) {
    if (!text || text.trim() === '') {
      return `<p class="drawer-empty">${fallback}</p>`;
    }
    // Convert newlines to paragraphs, preserve line breaks
    return text
      .split(/\n\s*\n/)
      .map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function closeProjectDrawer() {
    drawerOverlay.classList.remove('active');
    drawerPanel.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (drawerClose)   drawerClose.addEventListener('click', closeProjectDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) closeProjectDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOverlay && drawerOverlay.classList.contains('active')) {
      closeProjectDrawer();
    }
  });

  // Drawer tab switching
  drawerTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      drawerTabs.forEach(t => t.classList.remove('active'));
      drawerPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetPanel = document.getElementById(target);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // --------------------------------------------------------------------------
  // INIT — render everything
  // --------------------------------------------------------------------------
  renderProductionProjects();
  setupSideFilterTabs();
  renderSideProjects('all');
  renderTechStack();
  renderPackages('all', '');
  initPackagesInteractivity();
  observeRevealTargets();
});

// --------------------------------------------------------------------------
// 12. PACKAGES SECTION — render + live search + filter
// --------------------------------------------------------------------------
const PKG_CATEGORY_COLORS = {
  state:      { color: '#00f5ff', bg: 'rgba(0,245,255,0.08)',    border: 'rgba(0,245,255,0.25)'  },
  networking: { color: '#00f5a0', bg: 'rgba(0,245,160,0.08)',    border: 'rgba(0,245,160,0.25)'  },
  firebase:   { color: '#ffca28', bg: 'rgba(255,202,40,0.08)',   border: 'rgba(255,202,40,0.25)' },
  storage:    { color: '#3a86ff', bg: 'rgba(58,134,255,0.08)',   border: 'rgba(58,134,255,0.25)' },
  security:   { color: '#ff007f', bg: 'rgba(255,0,127,0.08)',    border: 'rgba(255,0,127,0.25)'  },
  media:      { color: '#a259ff', bg: 'rgba(162,89,255,0.08)',   border: 'rgba(162,89,255,0.25)' },
  ui:         { color: '#ff9f1c', bg: 'rgba(255,159,28,0.08)',   border: 'rgba(255,159,28,0.25)' },
  utils:      { color: '#94a3b8', bg: 'rgba(148,163,184,0.08)',  border: 'rgba(148,163,184,0.2)' },
};

function renderPackages(activeFilter, query) {
  const grid      = document.getElementById('packagesGrid');
  const emptyEl   = document.getElementById('packagesEmpty');
  const termEl    = document.getElementById('packagesEmptyTerm');
  const countEl   = document.getElementById('packagesCount');
  if (!grid || typeof packagesData === 'undefined') return;

  const q = (query || '').trim().toLowerCase();

  const filtered = packagesData.filter(pkg => {
    const matchesFilter = activeFilter === 'all' || pkg.category === activeFilter;
    if (!matchesFilter) return false;
    if (!q) return true;
    return (
      pkg.name.toLowerCase().includes(q) ||
      pkg.description.toLowerCase().includes(q) ||
      pkg.categoryLabel.toLowerCase().includes(q) ||
      pkg.usedIn.some(p => p.toLowerCase().includes(q))
    );
  });

  countEl && (countEl.textContent = filtered.length);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) { emptyEl.style.display = 'flex'; }
    if (termEl)  { termEl.textContent = q || activeFilter; }
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';

  grid.innerHTML = filtered.map(pkg => {
    const palette = PKG_CATEGORY_COLORS[pkg.category] || PKG_CATEGORY_COLORS.utils;
    const projectChips = pkg.usedIn.map(p =>
      `<span class="pkg-project-chip">${p}</span>`
    ).join('');

    // Highlight matching text in name if query exists
    let displayName = pkg.name;
    if (q && pkg.name.toLowerCase().includes(q)) {
      const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      displayName = pkg.name.replace(regex, '<mark class="pkg-highlight">$1</mark>');
    }

    return `
      <div class="pkg-card" style="--pkg-color:${palette.color};--pkg-bg:${palette.bg};--pkg-border:${palette.border};">
        <div class="pkg-card-top">
          <div class="pkg-name-row">
            <code class="pkg-name">${displayName}</code>
            <a href="${pkg.pub}" target="_blank" rel="noopener noreferrer" class="pkg-pub-link" title="View on pub.dev">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              pub.dev
            </a>
          </div>
          <span class="pkg-category-label">${pkg.categoryLabel}</span>
        </div>
        <p class="pkg-description">${pkg.description}</p>
        <div class="pkg-projects">
          <span class="pkg-projects-label">Used in:</span>
          <div class="pkg-project-chips">${projectChips}</div>
        </div>
      </div>
    `;
  }).join('');
}

function initPackagesInteractivity() {
  const searchInput  = document.getElementById('packagesSearch');
  const clearBtn     = document.getElementById('packagesSearchClear');
  const filterTabs   = document.getElementById('packagesFilterTabs');

  let activeFilter = 'all';
  let searchQuery  = '';

  function refresh() {
    renderPackages(activeFilter, searchQuery);
    // Show/hide clear button
    if (clearBtn) clearBtn.style.opacity = searchQuery ? '1' : '0';
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      refresh();
    });
  }

  if (clearBtn) {
    clearBtn.style.opacity = '0';
    clearBtn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      refresh();
    });
  }

  if (filterTabs) {
    filterTabs.addEventListener('click', e => {
      const btn = e.target.closest('.pkg-filter-btn');
      if (!btn) return;
      filterTabs.querySelectorAll('.pkg-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-pkg-filter');
      refresh();
    });
  }

  // Initial count
  const countEl = document.getElementById('packagesCount');
  if (countEl && typeof packagesData !== 'undefined') {
    countEl.textContent = packagesData.length;
  }
}

