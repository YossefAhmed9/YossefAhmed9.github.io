/**
 * Portfolio Main Script
 * Handles dynamic project rendering, 3D phone mockups, image carousels,
 * category filtering, particle background, and full-screen lightbox modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  // State management for project screenshot sliders
  const projectSlideIndices = {};

  // DOM Elements
  const projectsContainer = document.getElementById('projectsContainer');
  const filterTabsContainer = document.getElementById('filterTabs');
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
  // 1. DYNAMIC PROJECTS RENDERER
  // --------------------------------------------------------------------------
  function renderProjects(filter = 'all') {
    if (!projectsContainer) return;
    projectsContainer.innerHTML = '';

    const filteredProjects = filter === 'all' 
      ? projectsData 
      : projectsData.filter(p => p.category === filter);

    if (filteredProjects.length === 0) {
      projectsContainer.innerHTML = `
        <div style="text-align: center; padding: 60px; color: var(--text-muted);">
          <p>No projects found in this category.</p>
        </div>
      `;
      return;
    }

    filteredProjects.forEach(project => {
      // Initialize active slide index for this project
      if (projectSlideIndices[project.id] === undefined) {
        projectSlideIndices[project.id] = 0;
      }

      const currentIndex = projectSlideIndices[project.id];
      const initialScreenshot = project.screenshots[currentIndex] || project.screenshots[0];
      const hasMultipleScreenshots = project.screenshots.length > 1;

      // Build Phone Mockup Container
      const mockupHTML = `
        <div class="project-mockup-wrapper">
          <div class="phone-mockup">
            <!-- Status Bar -->
            <div class="phone-status-bar">
              <span>9:41</span>
              <span>5G ⚡</span>
            </div>
            <!-- Dynamic Island / Notch -->
            <div class="phone-notch"></div>
            
            <!-- Screen Viewport -->
            <div class="phone-screen" onclick="openLightbox('${project.id}', ${currentIndex})">
              <img 
                id="phone-img-${project.id}" 
                src="${initialScreenshot.src}" 
                alt="${initialScreenshot.alt}" 
                class="phone-screen-img"
              />
            </div>

            <!-- Home Bar Indicator -->
            <div class="phone-home-bar"></div>

            <!-- Carousel Nav Controls -->
            ${hasMultipleScreenshots ? `
              <button class="phone-nav-btn prev" onclick="navigatePhoneSlide('${project.id}', -1, event)">‹</button>
              <button class="phone-nav-btn next" onclick="navigatePhoneSlide('${project.id}', 1, event)">›</button>
              <div class="screen-counter-badge" id="phone-counter-${project.id}">
                Screen ${currentIndex + 1} of ${project.screenshots.length}
              </div>
            ` : ''}
          </div>
        </div>
      `;

      // Build Tech Stack Tags
      const tagsHTML = project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');

      // Build Card Content
      const cardHTML = `
        <article class="project-card" data-category="${project.category}">
          ${mockupHTML}
          <div class="project-info">
            <span class="project-category-tag">${project.categoryLabel}</span>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="tech-stack-list">
              ${tagsHTML}
            </div>
            <div class="project-actions">
              ${project.github ? `
                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  Source Code
                </a>
              ` : ''}
              <button onclick="openLightbox('${project.id}', 0)" class="btn btn-outline btn-sm">
                View All Screens (${project.screenshots.length})
              </button>
            </div>
          </div>
        </article>
      `;

      projectsContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
  }

  // Global function for phone mockup slide navigation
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
      counterElement.textContent = `Screen ${currentIndex + 1} of ${project.screenshots.length}`;
    }
  };

  // --------------------------------------------------------------------------
  // 2. CATEGORY FILTER TABS
  // --------------------------------------------------------------------------
  if (filterTabsContainer) {
    filterTabsContainer.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;

      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      const filterCategory = e.target.getAttribute('data-filter');
      renderProjects(filterCategory);
    });
  }

  // --------------------------------------------------------------------------
  // 3. LIGHTBOX MODAL SHOWCASE
  // --------------------------------------------------------------------------
  window.openLightbox = function(projectId, photoIndex = 0) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    currentActiveProject = project;
    currentActivePhotoIndex = photoIndex;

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
    lightboxCaption.textContent = `Screen ${currentActivePhotoIndex + 1} of ${currentActiveProject.screenshots.length}: ${screenshot.alt}`;

    // Build Thumbnails
    lightboxThumbnails.innerHTML = currentActiveProject.screenshots.map((s, idx) => `
      <div class="thumb-item ${idx === currentActivePhotoIndex ? 'active' : ''}" onclick="switchLightboxThumb(${idx})">
        <img src="${s.src}" alt="${s.alt}">
      </div>
    `).join('');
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

  // Close when clicking modal backdrop
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-body')) {
        closeLightbox();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. NAVBAR SCROLL EFFECT
  // --------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --------------------------------------------------------------------------
  // 5. PARTICLE CANVAS ANIMATION
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 15), 80);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.5 + 0.2;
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

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Connect near particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.strokeStyle = `rgba(0, 245, 255, ${0.15 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  // Initial render
  renderProjects('all');
});
