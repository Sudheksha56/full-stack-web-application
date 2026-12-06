/**
 * Sudheksha P. — Personal Portfolio Script (Vanilla ES6+)
 * Handles navigation, active section highlighting, scroll reveal,
 * skill category filtering, project detail modal, resume download,
 * GitHub link placeholders, clipboard copy, and contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initActiveSectionObserver();
  initScrollReveal();
  initProfileImageFallback();
  initMediaImageFallbacks();
  initSkillFilter();
  initProjectModals();
  initGitHubPlaceholders();
  initResumeDownload();
  initCopyEmail();
  initContactForm();
  updateCopyrightYear();
});

/* ==========================================================================
   1. Sticky Header Shadow
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ==========================================================================
   2. Responsive Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const mobileItems = drawer.querySelectorAll('.mobile-nav-link, .mobile-resume-btn');

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  mobileItems.forEach((item) => {
    item.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080 && !drawer.hidden) {
      setMenuOpen(false);
    }
  });
}

/* ==========================================================================
   3. Active Section Highlighting
   ========================================================================== */
function initActiveSectionObserver() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-nav') === sectionId);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   4. Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. Image Fallbacks (Zero-Broken-Image Resilience)
   ========================================================================== */
function initProfileImageFallback() {
  const photo = document.getElementById('profile-photo');
  const fallback = document.getElementById('profile-fallback');
  if (!photo || !fallback) return;

  const showPhoto = () => {
    photo.hidden = false;
    fallback.hidden = true;
  };

  const showFallback = () => {
    photo.hidden = true;
    fallback.hidden = false;
  };

  if (photo.complete) {
    if (photo.naturalWidth > 0) showPhoto();
    else showFallback();
  }

  photo.addEventListener('load', showPhoto);
  photo.addEventListener('error', showFallback);
}

function initMediaImageFallbacks() {
  document.querySelectorAll('.media-card').forEach((card) => {
    const img = card.querySelector('.media-img');
    const fallback = card.querySelector('.media-fallback');
    if (!img || !fallback) return;

    img.addEventListener('error', () => {
      img.hidden = true;
      fallback.hidden = false;
    });
  });
}

/* ==========================================================================
   6. Skill Category Filter
   ========================================================================== */
function initSkillFilter() {
  const buttons = document.querySelectorAll('[data-skill-filter]');
  const cards = document.querySelectorAll('#skills-grid .skill-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.getAttribute('data-skill-filter');

      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      cards.forEach((card) => {
        const category = card.getAttribute('data-skill-category');
        const show = selected === 'all' || category === selected;
        card.hidden = !show;
        if (show) card.classList.add('is-visible');
      });
    });
  });
}

/* ==========================================================================
   7. Modal System & Featured Project Details
   ========================================================================== */
const PROJECT_DETAILS = {
  portfolio: {
    kicker: 'Web Design · Frontend',
    title: 'Personal Portfolio Website',
    summary:
      'A responsive corporate portfolio website engineered with semantic HTML5, modern CSS3 grids and custom properties, and modular vanilla JavaScript.',
    stack: 'HTML5 · CSS3 · JavaScript',
    highlights: [
      'Dark navy, white, and electric blue corporate visual system',
      'Sticky navigation with active section highlighting and mobile hamburger drawer',
      'Interactive skill filtering, project preview modal, and form validation',
    ],
  },
  registration: {
    kicker: 'Web Application · Validation',
    title: 'Student Registration App',
    summary:
      'A structured student enrollment web application designed for clean multi-section data entry, real-time input validation, and accessible error feedback.',
    stack: 'HTML5 · CSS3 · JavaScript',
    highlights: [
      'Clear personal, contact, and academic input field organization',
      'Client-side validation rules with inline field-level error prompts',
      'Responsive desktop, tablet, and mobile layout support',
    ],
  },
  'rest-api': {
    kicker: 'Backend Service · REST API',
    title: 'Student Management REST API',
    summary:
      'A RESTful backend API designed to handle student record creation, retrieval, updates, and deletion with structured JSON payloads and database queries.',
    stack: 'Node.js · REST Architecture · MySQL',
    highlights: [
      'Resource-oriented endpoints (GET, POST, PUT, DELETE) for student records',
      'Consistent JSON response structure and HTTP status codes',
      'Relational MySQL schema integration for persistent record storage',
    ],
  },
  fullstack: {
    kicker: 'Full Stack · End-to-End',
    title: 'Full Stack Student Management System',
    summary:
      'An end-to-end web platform connecting a React.js student directory frontend with a Node.js REST API and MySQL database.',
    stack: 'React.js · Node.js · MySQL',
    highlights: [
      'Unified frontend dashboard for browsing and managing student records',
      'REST API integration between React components and Node.js backend',
      'Structured MySQL database persistence and clean data presentation',
    ],
  },
};

let lastFocusedElement = null;

function openModal({ kicker, title, bodyHtml, footerHtml }) {
  const backdrop = document.getElementById('portfolio-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');
  const closeBtn = document.getElementById('modal-close');

  if (!backdrop || !modalKicker || !modalTitle || !modalBody || !modalFooter) return;

  lastFocusedElement = document.activeElement;
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalFooter.innerHTML = footerHtml;

  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const backdrop = document.getElementById('portfolio-modal');
  if (!backdrop || backdrop.hidden) return;

  backdrop.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initProjectModals() {
  const backdrop = document.getElementById('portfolio-modal');
  const closeBtn = document.getElementById('modal-close');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-id');
      const project = PROJECT_DETAILS[id];
      if (!project) return;

      const listHtml = project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

      openModal({
        kicker: project.kicker,
        title: project.title,
        bodyHtml: `
          <p>${escapeHtml(project.summary)}</p>
          <div>
            <h4>Technology Stack</h4>
            <p><code>${escapeHtml(project.stack)}</code></p>
          </div>
          <div>
            <h4>Key Architectural Highlights</h4>
            <ul class="modal-list">${listHtml}</ul>
          </div>
        `,
        footerHtml: `<button type="button" class="btn btn-navy btn-sm" id="modal-close-project">Close</button>`,
      });

      const doneBtn = document.getElementById('modal-close-project');
      if (doneBtn) doneBtn.addEventListener('click', closeModal);
    });
  });
}

function initGitHubPlaceholders() {
  document.querySelectorAll('.github-placeholder-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      showToast('Add your GitHub profile or repository URL in index.html to link directly.');
    });
  });
}

/* ==========================================================================
   8. Resume Download Functionality (assets/Sudheksha_P_Resume.html)
   ========================================================================== */
function initResumeDownload() {
  const triggers = document.querySelectorAll('[data-resume-trigger]');
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal({
        kicker: 'Resume Document',
        title: 'Sudheksha P. — Resume',
        bodyHtml: `
          <p>
            Download the formatted resume file from the <code>assets/</code> folder or open the printable version to
            save as PDF. Replace placeholders with your latest details or swap in your own PDF file anytime.
          </p>
          <div>
            <h4>Verified Academic Summary</h4>
            <ul class="modal-list">
              <li>Sudheksha P. — B.E. Computer and Communication Engineering</li>
              <li>V.S.B Engineering College, Karur &middot; Second Year &middot; CGPA: 7.75</li>
              <li>Email: sudheksha7@gmail.com</li>
            </ul>
          </div>
        `,
        footerHtml: `
          <a href="/assets/Sudheksha_P_Resume.html" target="_blank" rel="noopener noreferrer" class="btn btn-outline-navy btn-sm">Open Printable View</a>
          <a href="/assets/Sudheksha_P_Resume.html" download="Sudheksha_P_Resume.html" class="btn btn-electric btn-sm" id="confirm-resume-dl">Download Resume</a>
        `,
      });

      const confirmDl = document.getElementById('confirm-resume-dl');
      if (confirmDl) {
        confirmDl.addEventListener('click', () => {
          showToast('Downloading Sudheksha_P_Resume.html from assets/.');
          window.setTimeout(closeModal, 350);
        });
      }
    });
  });
}

/* ==========================================================================
   9. Copy Email to Clipboard
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email') || 'sudheksha7@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied!';
      showToast(`Copied ${email} to clipboard.`);
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2400);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

/* ==========================================================================
   10. Contact Form JavaScript Validation
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const counter = document.getElementById('message-counter');
  const statusBox = document.getElementById('form-status');
  const resetBtn = document.getElementById('reset-btn');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorId, message) => {
    const field = input.closest('.form-field');
    const errorEl = document.getElementById(errorId);
    if (!field || !errorEl) return;

    if (message) {
      field.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      field.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, 'error-name', 'Please enter your full name.');
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, 'error-name', 'Name must be at least 2 characters.');
      return false;
    }
    setFieldError(nameInput, 'error-name', '');
    return true;
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) {
      setFieldError(emailInput, 'error-email', 'Please enter your email address.');
      return false;
    }
    if (!emailPattern.test(val)) {
      setFieldError(emailInput, 'error-email', 'Please enter a valid email address (e.g., name@example.com).');
      return false;
    }
    setFieldError(emailInput, 'error-email', '');
    return true;
  };

  const validateSubject = () => {
    const val = subjectInput.value.trim();
    if (!val) {
      setFieldError(subjectInput, 'error-subject', 'Please enter a subject.');
      return false;
    }
    if (val.length < 3) {
      setFieldError(subjectInput, 'error-subject', 'Subject must be at least 3 characters.');
      return false;
    }
    setFieldError(subjectInput, 'error-subject', '');
    return true;
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) {
      setFieldError(messageInput, 'error-message', 'Please enter your message.');
      return false;
    }
    if (val.length < 15) {
      setFieldError(messageInput, 'error-message', 'Message must be at least 15 characters.');
      return false;
    }
    setFieldError(messageInput, 'error-message', '');
    return true;
  };

  const updateCounter = () => {
    if (counter) counter.textContent = `${messageInput.value.length} / 500`;
  };

  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  subjectInput.addEventListener('blur', validateSubject);
  messageInput.addEventListener('blur', validateMessage);

  nameInput.addEventListener('input', () => {
    if (nameInput.hasAttribute('aria-invalid')) validateName();
  });
  emailInput.addEventListener('input', () => {
    if (emailInput.hasAttribute('aria-invalid')) validateEmail();
  });
  subjectInput.addEventListener('input', () => {
    if (subjectInput.hasAttribute('aria-invalid')) validateSubject();
  });
  messageInput.addEventListener('input', () => {
    updateCounter();
    if (messageInput.hasAttribute('aria-invalid')) validateMessage();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const valid =
      validateName() & validateEmail() & validateSubject() & validateMessage();

    if (!valid) {
      statusBox.className = 'form-status is-error';
      statusBox.textContent = 'Please correct the highlighted fields above before sending.';
      statusBox.hidden = false;
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const bodyText = messageInput.value.trim();

    const mailtoHref = `mailto:sudheksha7@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Contact] ${subject}`
    )}&body=${encodeURIComponent(`From: ${senderName} (${senderEmail})\n\n${bodyText}`)}`;

    statusBox.className = 'form-status is-success';
    statusBox.innerHTML = `
      <strong>Thank you, ${escapeHtml(senderName)}! Your message has been validated.</strong>
      <div class="form-status-actions">
        <a href="${mailtoHref}" class="mailto-draft-link">Open pre-filled email to sudheksha7@gmail.com</a>
      </div>
    `;
    statusBox.hidden = false;
    showToast('Message validated and email draft ready.');
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      window.requestAnimationFrame(() => {
        setFieldError(nameInput, 'error-name', '');
        setFieldError(emailInput, 'error-email', '');
        setFieldError(subjectInput, 'error-subject', '');
        setFieldError(messageInput, 'error-message', '');
        updateCounter();
        statusBox.hidden = true;
      });
    });
  }

  updateCounter();
}

/* ==========================================================================
   11. Utilities
   ========================================================================== */
let toastTimeoutId = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimeoutId) window.clearTimeout(toastTimeoutId);
  toastTimeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

function updateCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
