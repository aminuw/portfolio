'use strict';

/*=============================================
  MODERN PORTFOLIO - AMINE AGNAOU
  Clean UX/UI without problematic transitions
=============================================*/

// ============================================
// CUSTOM CURSOR WITH TRAIL EFFECT
// ============================================
class CustomCursor {
  constructor() {
    this.cursor = document.createElement('div');
    this.cursorDot = document.createElement('div');
    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;

    this.init();
  }

  init() {
    this.cursor.className = 'custom-cursor';
    this.cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(this.cursor);
    document.body.appendChild(this.cursorDot);

    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .service-item, .project-link, .skills-item, .contact-item, .contact-info-card, .form-input');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
    });


    this.animate();
  }

  animate() {
    this.cursorX += (this.mouseX - this.cursorX) * 0.15;
    this.cursorY += (this.mouseY - this.cursorY) * 0.15;

    this.cursor.style.left = this.cursorX + 'px';
    this.cursor.style.top = this.cursorY + 'px';
    this.cursorDot.style.left = this.mouseX + 'px';
    this.cursorDot.style.top = this.mouseY + 'px';

    requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// MAGNETIC BUTTON EFFECT
// ============================================
class MagneticElements {
  constructor() {
    this.elements = document.querySelectorAll('.cv-download-btn, .social-link, .form-btn:not(:disabled)');
    this.init();
  }


  init() {
    this.elements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }
}

// ============================================
// 3D TILT EFFECT ON CARDS
// ============================================
class TiltEffect {
  constructor() {
    this.cards = document.querySelectorAll('.service-item, .project-link, .skills-item, .timeline-item, .contact-info-card');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
}

// ============================================
// TYPING EFFECT FOR TITLE
// ============================================
class TypingEffect {
  constructor(element, strings, typeSpeed = 100, deleteSpeed = 50, pauseTime = 2000) {
    this.element = element;
    this.strings = strings;
    this.typeSpeed = typeSpeed;
    this.deleteSpeed = deleteSpeed;
    this.pauseTime = pauseTime;
    this.stringIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;

    if (this.element) this.type();
  }

  type() {
    const currentString = this.strings[this.stringIndex];

    if (this.isDeleting) {
      this.element.textContent = currentString.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentString.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    this.element.classList.add('typing-cursor');

    let timeout = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

    if (!this.isDeleting && this.charIndex === currentString.length) {
      timeout = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.stringIndex = (this.stringIndex + 1) % this.strings.length;
    }

    setTimeout(() => this.type(), timeout);
  }
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
class ScrollReveal {
  constructor() {
    this.init();
  }

  init() {
    const elements = document.querySelectorAll('.service-item, .timeline-item, .skills-item, .project-item, .contact-info-card, .contact-form');

    elements.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `all 0.5s ease ${index * 0.1}s`;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
  }
}

// ============================================
// READING PROGRESS BAR
// ============================================
class ReadingProgress {
  constructor() {
    this.bar = document.createElement('div');
    this.bar.className = 'reading-progress-bar';
    document.body.appendChild(this.bar);

    window.addEventListener('scroll', () => this.update());
  }

  update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    this.bar.style.width = progress + '%';
  }
}

// ============================================
// SKILL BARS ANIMATION
// ============================================
class SkillBars {
  constructor() {
    this.init();
  }

  init() {
    const skillItems = document.querySelectorAll('.skills-item');

    skillItems.forEach(item => {
      const progressBar = document.createElement('div');
      progressBar.className = 'skill-progress-bar';
      const progressFill = document.createElement('div');
      progressFill.className = 'skill-progress-fill';
      progressFill.style.width = '0%';
      progressBar.appendChild(progressFill);
      item.appendChild(progressBar);

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const randomProgress = Math.floor(Math.random() * 25) + 75;
            progressFill.style.width = randomProgress + '%';
          }
        });
      }, { threshold: 0.5 });

      observer.observe(item);
    });
  }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
class ToastNotification {
  static show(message, type = 'success', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">
        <ion-icon name="${type === 'success' ? 'checkmark-circle' : 'information-circle'}"></ion-icon>
      </div>
      <div class="toast-message">${message}</div>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}

// ============================================
// THEME TOGGLE
// ============================================
class ThemeToggle {
  constructor() {
    this.createToggle();
    this.loadTheme();
  }

  createToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle';
    toggle.innerHTML = `
      <ion-icon name="moon" class="moon-icon"></ion-icon>
      <ion-icon name="sunny" class="sun-icon"></ion-icon>
    `;
    toggle.setAttribute('aria-label', 'Toggle theme');
    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => this.toggle());
  }

  loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.dataset.theme = savedTheme;
  }

  toggle() {
    const currentTheme = document.body.dataset.theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = newTheme;
    localStorage.setItem('theme', newTheme);

    ToastNotification.show(
      newTheme === 'dark' ? '🌙 Mode sombre' : '☀️ Mode clair',
      'success',
      2000
    );
  }
}

// ============================================
// RIPPLE EFFECT ON CLICK
// ============================================
class RippleEffect {
  constructor() {
    document.addEventListener('click', (e) => {
      const ripple = document.createElement('div');
      ripple.className = 'ripple-effect';
      ripple.style.left = e.clientX + 'px';
      ripple.style.top = e.clientY + 'px';
      document.body.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }
}

// ============================================
// INTERACTIVE PARTICLES BACKGROUND
// ============================================
class ParticleBackground {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 120 };
    this.particleCount = 60;

    this.init();
  }

  init() {
    this.canvas.className = 'particle-canvas';
    document.body.prepend(this.canvas);
    this.resize();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.x;
      this.mouse.y = e.y;
    });

    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      const size = Math.random() * 2 + 1;
      const x = Math.random() * this.canvas.width;
      const y = Math.random() * this.canvas.height;
      const speedX = (Math.random() - 0.5) * 0.3;
      const speedY = (Math.random() - 0.5) * 0.3;
      const hue = Math.random() * 60 + 220;

      this.particles.push({
        x, y, size, speedX, speedY,
        baseX: x,
        baseY: y,
        density: Math.random() * 20 + 1,
        hue
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((p, i) => {
      // Mouse interaction
      if (this.mouse.x && this.mouse.y) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.mouse.radius) {
          const force = (this.mouse.radius - distance) / this.mouse.radius;
          const dirX = dx / distance;
          const dirY = dy / distance;
          p.x -= dirX * force * p.density * 0.5;
          p.y -= dirY * force * p.density * 0.5;
        } else {
          if (p.x !== p.baseX) {
            const dx = p.x - p.baseX;
            p.x -= dx / 30;
          }
          if (p.y !== p.baseY) {
            const dy = p.y - p.baseY;
            p.y -= dy / 30;
          }
        }
      }

      p.baseX += p.speedX;
      p.baseY += p.speedY;

      if (p.baseX < 0 || p.baseX > this.canvas.width) p.speedX *= -1;
      if (p.baseY < 0 || p.baseY > this.canvas.height) p.speedY *= -1;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, 0.5)`;
      this.ctx.fill();

      // Connect particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          this.ctx.beginPath();
          this.ctx.strokeStyle = `hsla(${(p.hue + p2.hue) / 2}, 70%, 60%, ${0.15 - distance / 700})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    });

    requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// ORIGINAL NAVIGATION FUNCTIONALITY
// ============================================
function setupNavigation() {
  const navigationLinks = document.querySelectorAll('[data-nav-link]');
  const pages = document.querySelectorAll('[data-page]');

  navigationLinks.forEach((link, linkIndex) => {
    link.addEventListener('click', function () {
      pages.forEach((page, pageIndex) => {
        if (this.innerHTML.toLowerCase() === page.dataset.page) {
          page.classList.add('active');
          navigationLinks[pageIndex].classList.add('active');
          window.scrollTo(0, 0);
        } else {
          page.classList.remove('active');
          navigationLinks[pageIndex].classList.remove('active');
        }
      });
    });
  });
}

// ============================================
// SIDEBAR TOGGLE
// ============================================
function setupSidebar() {
  const sidebar = document.querySelector('[data-sidebar]');
  const sidebarBtn = document.querySelector('[data-sidebar-btn]');

  if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener('click', function () {
      sidebar.classList.toggle('active');
    });
  }
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================
function setupModal() {
  const modalContainer = document.querySelector('[data-modal-container]');
  const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
  const overlay = document.querySelector('[data-overlay]');

  const closeModal = () => {
    if (modalContainer) modalContainer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================
function setupFilter() {
  const select = document.querySelector('[data-select]');
  const selectItems = document.querySelectorAll('[data-select-item]');
  const selectValue = document.querySelector('[data-selecct-value]');
  const filterBtn = document.querySelectorAll('[data-filter-btn]');
  const filterItems = document.querySelectorAll('[data-filter-item]');

  const filterFunc = (selectedValue) => {
    filterItems.forEach(item => {
      if (selectedValue === 'all' || selectedValue === item.dataset.category) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  };

  if (select) {
    select.addEventListener('click', function () {
      this.classList.toggle('active');
    });
  }

  selectItems.forEach(item => {
    item.addEventListener('click', function () {
      const selectedValue = this.innerText.toLowerCase();
      if (selectValue) selectValue.innerText = this.innerText;
      if (select) select.classList.remove('active');
      filterFunc(selectedValue);
    });
  });

  let lastClickedBtn = filterBtn[0];

  filterBtn.forEach(btn => {
    btn.addEventListener('click', function () {
      const selectedValue = this.innerText.toLowerCase();
      if (selectValue) selectValue.innerText = this.innerText;
      filterFunc(selectedValue);
      if (lastClickedBtn) lastClickedBtn.classList.remove('active');
      this.classList.add('active');
      lastClickedBtn = this;
    });
  });
}

// ============================================
// CONTACT FORM
// ============================================
function setupContactForm() {
  const form = document.querySelector('[data-form]');
  const formInputs = document.querySelectorAll('[data-form-input]');
  const formBtn = document.querySelector('[data-form-btn]');

  // Validation en temps réel
  formInputs.forEach(input => {
    input.addEventListener('input', function () {
      if (form && form.checkValidity()) {
        if (formBtn) formBtn.removeAttribute('disabled');
      } else {
        if (formBtn) formBtn.setAttribute('disabled', '');
      }
    });
  });

  // Gestion de la soumission du formulaire
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Ajouter état de chargement
      if (formBtn) {
        formBtn.classList.add('loading');
        formBtn.disabled = true;
      }

      const formData = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          // Succès - Afficher notification
          ToastNotification.show('✅ Message envoyé avec succès !', 'success', 4000);

          // Réinitialiser le formulaire
          form.reset();

          // Créer un effet confetti
          createConfetti();

          // Réactiver le bouton après un délai
          setTimeout(() => {
            if (formBtn) {
              formBtn.classList.remove('loading');
              formBtn.disabled = true; // Garder désactivé jusqu'à ce que le formulaire soit rempli à nouveau
            }
          }, 1000);
        } else {
          // Erreur de soumission
          ToastNotification.show('❌ Erreur lors de l\'envoi. Veuillez réessayer.', 'error', 4000);

          if (formBtn) {
            formBtn.classList.remove('loading');
            formBtn.disabled = false;
          }
        }
      } catch (error) {
        // Erreur réseau
        ToastNotification.show('❌ Erreur réseau. Vérifiez votre connexion.', 'error', 4000);

        if (formBtn) {
          formBtn.classList.remove('loading');
          formBtn.disabled = false;
        }
      }
    });
  }
}

// ============================================
// CONFETTI EFFECT
// ============================================
function createConfetti() {
  const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '10001';
    document.body.appendChild(confetti);

    const duration = Math.random() * 3 + 2;
    const fallDistance = window.innerHeight + 10;
    const swing = (Math.random() - 0.5) * 200;

    confetti.animate([
      {
        transform: 'translateY(0) translateX(0) rotate(0deg)',
        opacity: 1
      },
      {
        transform: `translateY(${fallDistance}px) translateX(${swing}px) rotate(720deg)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });

    setTimeout(() => confetti.remove(), duration * 1000);
  }
}


// ============================================
// INITIALIZE ALL FEATURES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Core functionality
  setupNavigation();
  setupSidebar();
  setupModal();
  setupFilter();
  setupContactForm();

  // Visual effects
  new ParticleBackground();
  new CustomCursor();
  new TiltEffect();
  new MagneticElements();
  new ScrollReveal();
  new ReadingProgress();
  new SkillBars();
  new RippleEffect();
  new ThemeToggle();

  // Typing effect
  const nameEl = document.querySelector('.info-content .name');
  if (nameEl) {
    const originalName = nameEl.textContent;
    new TypingEffect(nameEl, [
      originalName,
      'Développeur Web 💻',
      'Étudiant BTS SIO 📚',
      'Passionné IT 🚀'
    ], 80, 40, 2500);
  }

  // Welcome toast
  setTimeout(() => {
    ToastNotification.show('Bienvenue sur mon portfolio ! ✨', 'success', 3000);
  }, 1000);

  console.log('%c🚀 Portfolio Amine AGNAOU',
    'background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 10px 20px; border-radius: 5px; font-size: 14px;');
  console.log('%c🎮 Easter Eggs disponibles ! Essaie le Konami Code...',
    'color: #f093fb; font-size: 12px;');
  console.log('%c🏆 Achievements: Explore le portfolio pour débloquer tous les badges !',
    'color: #4facfe; font-size: 12px;');
  console.log('%c🐍 Appuie sur CTRL+G pour jouer à Snake !',
    'color: #764ba2; font-size: 12px;');

  // Initialize Easter Eggs & Games
  new AchievementsSystem();
  new KonamiCode();
  new SnakeGame();
});

// ============================================
// ACHIEVEMENTS SYSTEM
// ============================================
class AchievementsSystem {
  constructor() {
    this.achievements = {
      welcome: {
        name: '👋 Bienvenue',
        description: 'Première visite du portfolio',
        unlocked: false,
        icon: '👋'
      },
      explorer: {
        name: '🗺️ Explorateur',
        description: 'Visiter toutes les sections',
        unlocked: false,
        icon: '🗺️'
      },
      reader: {
        name: '📖 Lecteur assidu',
        description: 'Lire le CV complet',
        unlocked: false,
        icon: '📖'
      },
      networker: {
        name: '💌 Networker',
        description: 'Envoyer un message',
        unlocked: false,
        icon: '💌'
      },
      konami: {
        name: '🎮 Gamer',
        description: 'Découvrir le Konami Code',
        unlocked: false,
        icon: '🎮'
      },
      snake: {
        name: '🐍 Snake Master',
        description: 'Jouer à Snake',
        unlocked: false,
        icon: '🐍'
      },
      speedrun: {
        name: '⚡ Speedrun',
        description: 'Visiter tout en moins de 30s',
        unlocked: false,
        icon: '⚡'
      }
    };

    this.visitedSections = new Set();
    this.startTime = Date.now();
    this.loadProgress();
    this.init();
  }

  init() {
    this.createAchievementUI();
    this.trackSections();
    this.trackFormSubmit();
    this.unlock('welcome');
  }

  createAchievementUI() {
    // Create achievements panel
    const panel = document.createElement('div');
    panel.className = 'achievements-panel';
    panel.innerHTML = `
      <button class="achievements-toggle" id="achievements-toggle">
        <ion-icon name="trophy"></ion-icon>
        <span class="achievement-count">0/7</span>
      </button>
      <div class="achievements-list" id="achievements-list">
        <h3>🏆 Achievements</h3>
        <div class="achievements-grid"></div>
        <button class="reset-achievements" id="reset-achievements">Réinitialiser</button>
      </div>
    `;
    document.body.appendChild(panel);

    // Populate achievements
    const grid = panel.querySelector('.achievements-grid');
    Object.entries(this.achievements).forEach(([key, achievement]) => {
      const item = document.createElement('div');
      item.className = `achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`;
      item.dataset.achievement = key;
      item.innerHTML = `
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-info">
          <h4>${achievement.name}</h4>
          <p>${achievement.description}</p>
        </div>
        ${achievement.unlocked ? '<div class="achievement-checkmark">✓</div>' : ''}
      `;
      grid.appendChild(item);
    });

    // Toggle panel
    const toggle = document.getElementById('achievements-toggle');
    const list = document.getElementById('achievements-list');
    toggle.addEventListener('click', () => {
      list.classList.toggle('open');
    });

    // Reset button
    document.getElementById('reset-achievements').addEventListener('click', () => {
      if (confirm('Réinitialiser tous les achievements ?')) {
        localStorage.removeItem('portfolio_achievements');
        location.reload();
      }
    });

    this.updateCount();
  }

  trackSections() {
    const navLinks = document.querySelectorAll('[data-nav-link]');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const section = link.textContent.toLowerCase();
        this.visitedSections.add(section);

        // Check if all sections visited
        if (this.visitedSections.size >= 4) {
          this.unlock('explorer');

          // Check if speedrun
          const elapsed = (Date.now() - this.startTime) / 1000;
          if (elapsed < 30) {
            this.unlock('speedrun');
          }
        }

        // Check if CV section
        if (section === 'cv') {
          setTimeout(() => this.unlock('reader'), 3000);
        }
      });
    });
  }

  trackFormSubmit() {
    const form = document.querySelector('[data-form]');
    if (form) {
      form.addEventListener('submit', () => {
        this.unlock('networker');
      });
    }
  }

  unlock(achievementKey) {
    const achievement = this.achievements[achievementKey];
    if (!achievement || achievement.unlocked) return;

    achievement.unlocked = true;
    this.saveProgress();
    this.showUnlockNotification(achievement);
    this.updateUI(achievementKey);
    this.updateCount();
  }

  showUnlockNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'achievement-unlock';
    notification.innerHTML = `
      <div class="achievement-unlock-content">
        <div class="achievement-unlock-icon">${achievement.icon}</div>
        <div class="achievement-unlock-text">
          <h4>Achievement Débloqué !</h4>
          <p>${achievement.name}</p>
        </div>
      </div>
    `;
    document.body.appendChild(notification);

    // Play sound effect (optional)
    this.playUnlockSound();

    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }

  playUnlockSound() {
    // Simple beep using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }

  updateUI(achievementKey) {
    const item = document.querySelector(`[data-achievement="${achievementKey}"]`);
    if (item) {
      item.classList.remove('locked');
      item.classList.add('unlocked');
      item.innerHTML += '<div class="achievement-checkmark">✓</div>';
    }
  }

  updateCount() {
    const unlockedCount = Object.values(this.achievements).filter(a => a.unlocked).length;
    const total = Object.keys(this.achievements).length;
    const counter = document.querySelector('.achievement-count');
    if (counter) {
      counter.textContent = `${unlockedCount}/${total}`;
    }
  }

  saveProgress() {
    localStorage.setItem('portfolio_achievements', JSON.stringify(this.achievements));
  }

  loadProgress() {
    const saved = localStorage.getItem('portfolio_achievements');
    if (saved) {
      const savedAchievements = JSON.parse(saved);
      Object.keys(this.achievements).forEach(key => {
        if (savedAchievements[key]?.unlocked) {
          this.achievements[key].unlocked = true;
        }
      });
    }
  }
}

// ============================================
// KONAMI CODE + MATRIX MODE
// ============================================
class KonamiCode {
  constructor() {
    this.sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    this.userSequence = [];
    this.matrixActive = false;
    this.init();
  }

  init() {
    document.addEventListener('keydown', (e) => {
      this.userSequence.push(e.key);
      this.userSequence = this.userSequence.slice(-this.sequence.length);

      if (this.checkSequence()) {
        this.activateMatrixMode();
      }
    });
  }

  checkSequence() {
    return this.sequence.every((key, index) => key === this.userSequence[index]);
  }

  activateMatrixMode() {
    if (this.matrixActive) return;
    this.matrixActive = true;

    // Unlock achievement
    const achievementSystem = window.achievementSystem || new AchievementsSystem();
    achievementSystem.unlock('konami');

    // Create matrix overlay
    const overlay = document.createElement('div');
    overlay.className = 'matrix-overlay';
    overlay.innerHTML = '<canvas id="matrix-canvas"></canvas>';
    document.body.appendChild(overlay);

    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Matrix rain effect
    const columns = Math.floor(canvas.width / 20);
    const drops = Array(columns).fill(1);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()アミネアグナウ';

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = '15px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    // Show message
    ToastNotification.show('🎮 KONAMI CODE ACTIVATED! Matrix Mode ON! 🟢', 'success', 3000);

    // Confetti
    createConfetti();

    // Deactivate after 10 seconds
    setTimeout(() => {
      clearInterval(interval);
      overlay.remove();
      this.matrixActive = false;
      this.userSequence = [];
      ToastNotification.show('Matrix Mode désactivé ✨', 'success', 2000);
    }, 10000);
  }
}

// ============================================
// SNAKE GAME
// ============================================
class SnakeGame {
  constructor() {
    this.isPlaying = false;
    this.snake = [{ x: 10, y: 10 }];
    this.direction = { x: 0, y: 0 };
    this.food = { x: 15, y: 15 };
    this.score = 0;
    this.gridSize = 20;
    this.tileSize = 20;
    this.gameSpeed = 100;
    this.gameLoop = null;
    this.init();
  }

  init() {
    // Listen for CTRL+G
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        this.toggleGame();
      }
    });
  }

  toggleGame() {
    if (this.isPlaying) {
      this.stopGame();
    } else {
      this.startGame();
    }
  }

  startGame() {
    this.isPlaying = true;
    this.score = 0;
    this.snake = [{ x: 10, y: 10 }];
    this.direction = { x: 1, y: 0 };
    this.spawnFood();

    // Unlock achievement
    const achievementSystem = window.achievementSystem || new AchievementsSystem();
    achievementSystem.unlock('snake');

    // Create game UI
    const gameContainer = document.createElement('div');
    gameContainer.className = 'snake-game-container';
    gameContainer.innerHTML = `
      <div class="snake-game-overlay">
        <div class="snake-game">
          <div class="snake-header">
            <h2>🐍 Snake Game</h2>
            <div class="snake-controls">
              <span class="snake-score">Score: <strong>0</strong></span>
              <button class="snake-close" id="snake-close">✕</button>
            </div>
          </div>
          <canvas id="snake-canvas" width="400" height="400"></canvas>
          <div class="snake-instructions">
            <p>🎮 Utilise les flèches pour diriger le serpent</p>
            <p>⚡ Mange la nourriture pour grandir !</p>
          </div>
          <div class="snake-highscore">Meilleur score: <strong>${this.getHighScore()}</strong></div>
        </div>
      </div>
    `;
    document.body.appendChild(gameContainer);

    const canvas = document.getElementById('snake-canvas');
    this.ctx = canvas.getContext('2d');

    // Controls
    document.addEventListener('keydown', this.handleKeyPress.bind(this));
    document.getElementById('snake-close').addEventListener('click', () => this.stopGame());

    // Start game loop
    this.gameLoop = setInterval(() => this.update(), this.gameSpeed);
  }

  stopGame() {
    this.isPlaying = false;
    if (this.gameLoop) {
      clearInterval(this.gameLoop);
    }
    const container = document.querySelector('.snake-game-container');
    if (container) {
      container.remove();
    }
  }

  handleKeyPress(e) {
    if (!this.isPlaying) return;

    switch (e.key) {
      case 'ArrowUp':
        if (this.direction.y === 0) this.direction = { x: 0, y: -1 };
        break;
      case 'ArrowDown':
        if (this.direction.y === 0) this.direction = { x: 0, y: 1 };
        break;
      case 'ArrowLeft':
        if (this.direction.x === 0) this.direction = { x: -1, y: 0 };
        break;
      case 'ArrowRight':
        if (this.direction.x === 0) this.direction = { x: 1, y: 0 };
        break;
    }
  }

  update() {
    // Move snake
    const head = {
      x: this.snake[0].x + this.direction.x,
      y: this.snake[0].y + this.direction.y
    };

    // Check wall collision
    if (head.x < 0 || head.x >= this.gridSize || head.y < 0 || head.y >= this.gridSize) {
      this.gameOver();
      return;
    }

    // Check self collision
    if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
      this.gameOver();
      return;
    }

    this.snake.unshift(head);

    // Check food collision
    if (head.x === this.food.x && head.y === this.food.y) {
      this.score++;
      this.updateScore();
      this.spawnFood();
      this.increaseSpeed();
    } else {
      this.snake.pop();
    }

    this.draw();
  }

  draw() {
    // Clear canvas
    this.ctx.fillStyle = '#0a0a0a';
    this.ctx.fillRect(0, 0, 400, 400);

    // Draw grid
    this.ctx.strokeStyle = '#1a1a1a';
    for (let i = 0; i <= this.gridSize; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i * this.tileSize, 0);
      this.ctx.lineTo(i * this.tileSize, 400);
      this.ctx.stroke();
      this.ctx.beginPath();
      this.ctx.moveTo(0, i * this.tileSize);
      this.ctx.lineTo(400, i * this.tileSize);
      this.ctx.stroke();
    }

    // Draw snake
    this.snake.forEach((segment, index) => {
      const gradient = this.ctx.createLinearGradient(
        segment.x * this.tileSize,
        segment.y * this.tileSize,
        (segment.x + 1) * this.tileSize,
        (segment.y + 1) * this.tileSize
      );

      if (index === 0) {
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
      } else {
        gradient.addColorStop(0, '#4facfe');
        gradient.addColorStop(1, '#00f2fe');
      }

      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(
        segment.x * this.tileSize + 1,
        segment.y * this.tileSize + 1,
        this.tileSize - 2,
        this.tileSize - 2
      );
    });

    // Draw food
    const foodGradient = this.ctx.createRadialGradient(
      this.food.x * this.tileSize + this.tileSize / 2,
      this.food.y * this.tileSize + this.tileSize / 2,
      0,
      this.food.x * this.tileSize + this.tileSize / 2,
      this.food.y * this.tileSize + this.tileSize / 2,
      this.tileSize / 2
    );
    foodGradient.addColorStop(0, '#f093fb');
    foodGradient.addColorStop(1, '#f5576c');

    this.ctx.fillStyle = foodGradient;
    this.ctx.beginPath();
    this.ctx.arc(
      this.food.x * this.tileSize + this.tileSize / 2,
      this.food.y * this.tileSize + this.tileSize / 2,
      this.tileSize / 2 - 2,
      0,
      Math.PI * 2
    );
    this.ctx.fill();
  }

  spawnFood() {
    do {
      this.food = {
        x: Math.floor(Math.random() * this.gridSize),
        y: Math.floor(Math.random() * this.gridSize)
      };
    } while (this.snake.some(segment => segment.x === this.food.x && segment.y === this.food.y));
  }

  increaseSpeed() {
    if (this.score % 5 === 0 && this.gameSpeed > 50) {
      this.gameSpeed -= 5;
      clearInterval(this.gameLoop);
      this.gameLoop = setInterval(() => this.update(), this.gameSpeed);
    }
  }

  updateScore() {
    const scoreElement = document.querySelector('.snake-score strong');
    if (scoreElement) {
      scoreElement.textContent = this.score;
    }
  }

  gameOver() {
    this.stopGame();

    const highScore = this.getHighScore();
    const isNewRecord = this.score > highScore;

    if (isNewRecord) {
      localStorage.setItem('snake_highscore', this.score);
      ToastNotification.show(`🎉 NOUVEAU RECORD ! Score: ${this.score}`, 'success', 4000);
      createConfetti();
    } else {
      ToastNotification.show(`Game Over ! Score: ${this.score} 🐍`, 'success', 3000);
    }
  }

  getHighScore() {
    return parseInt(localStorage.getItem('snake_highscore') || '0');
  }
}

// Store achievement system globally
window.achievementSystem = null;
document.addEventListener('DOMContentLoaded', () => {
  window.achievementSystem = new AchievementsSystem();
});