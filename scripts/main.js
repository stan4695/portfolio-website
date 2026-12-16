/* ==========================================================================
   Catalin Stan — Portfolio Interactive Logic
   Theme, Scroll-Spy, Animations, Project Filter & Modal, Functional Contact
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initScrollEffects();
  initRoleRotator();
  initScrollReveal();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initCurrentYear();
});

/* ---------- 1. Dark / Light Theme ---------- */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage may be unavailable in strict privacy modes
    }

    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#070b14' : '#f8fafc');
    }
  };

  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}

/* ---------- 2. Navigation & Mobile Drawer ---------- */
function initNavigation() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const toggleIcon = document.getElementById('mobileMenuIcon');
  const drawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

  const setDrawerOpen = (isOpen) => {
    if (!drawer || !toggleBtn || !toggleIcon) return;
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
  }

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (
      drawer &&
      drawer.classList.contains('is-open') &&
      !drawer.contains(e.target) &&
      toggleBtn &&
      !toggleBtn.contains(e.target)
    ) {
      setDrawerOpen(false);
    }
  });
}

/* ---------- 3. Scroll Progress, Navbar Shadow, Scroll-Spy & Back to Top ---------- */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const mobileLinks = document.querySelectorAll('[data-mobile-link]');

  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 18);
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 480);
    }

    // Active section scroll-spy
    let activeId = '';
    const offset = 150;
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        activeId = section.id;
      }
    });

    // If scrolled right to bottom, highlight contact
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navLink === activeId);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.mobileLink === activeId);
    });

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ---------- 4. Subtle Typing Role Rotator ---------- */
function initRoleRotator() {
  const el = document.getElementById('roleRotator');
  if (!el) return;

  const roles = [
    'Android & Kotlin Developer',
    'AI & Computer Vision Builder',
    'Embedded Systems & IoT Engineer',
    'Networking & Full-Stack Enthusiast'
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    el.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  const tick = () => {
    const currentRole = roles[roleIdx];
    let delay = 70;

    if (!isDeleting) {
      charIdx++;
      el.textContent = currentRole.slice(0, charIdx);
      if (charIdx === currentRole.length) {
        isDeleting = true;
        delay = 2200;
      }
    } else {
      charIdx--;
      el.textContent = currentRole.slice(0, charIdx);
      delay = 36;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 380;
      }
    }

    setTimeout(tick, delay);
  };

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2400);
}

/* ---------- 5. Scroll Reveal Animations ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- 6. Project Category Filters ---------- */
function initProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card');
  const grid = document.getElementById('projectsGrid');
  const countEl = document.getElementById('projectsCount');
  const total = cards.length;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (grid) {
        grid.classList.toggle('is-filtered', filter !== 'all');
      }

      let visible = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
          visible++;
        }
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${total} projects`;
      }
    });
  });
}

/* ---------- 7. Interactive Project Details Modal ---------- */
const PROJECT_DETAILS = {
  parkmate: {
    category: 'Native Android Application • 2026',
    title: 'ParkMate — Smart Android Parking Assistant',
    image: 'images/projects/parkmate.jpg',
    description:
      'A privacy-first native Android application built with Kotlin, Jetpack Compose, and Material 3 that removes the stress of finding your parked vehicle in dense cities or multi-level garages.',
    highlights: [
      'Automatic spot capture via BluetoothDisconnectReceiver when turning off your car ignition.',
      'Interactive OpenStreetMap view (osmdroid) with live walking route overlay and reverse-geocoded street addresses — no proprietary API keys required.',
      'Built-in CameraX capture & interactive Photo Review canvas supporting Arrow, Circle, and Text annotations for garage pillars and floors.',
      'Paid parking countdown timer with circular Material 3 indicator and exact AlarmManager 10-minute pre-expiry notifications.',
      'Live walking compass ("Guide to Car") using Haversine bearing math and Rotation Vector sensor fusion, plus full English & Romanian localization.'
    ],
    tech: ['Kotlin 2.0', 'Jetpack Compose', 'Material 3', 'Dagger Hilt', 'Room SQLite', 'DataStore', 'CameraX', 'osmdroid'],
    repoUrl: 'https://github.com/stan4695/ParkMate'
  },
  ainavassist: {
    category: "Bachelor's Thesis • AI & Android • 2025",
    title: 'AINavAssist — Assistive Obstacle Detection System',
    image: 'images/projects/ainavassist.jpg',
    description:
      'Developed as my Bachelor\'s thesis at ETTI Bucharest to help visually impaired pedestrians navigate urban environments safely through real-time computer vision, hardware distance telemetry, and multimodal guidance.',
    highlights: [
      'Custom-trained YOLOv10n model exported to TensorFlow Lite for real-time on-device detection of benches, trash bins, tree trunks, bushes, fences, and pillars.',
      'Directional spatial awareness classifying detected obstacles relative to the user (left, right, or straight ahead).',
      'Live ultrasonic distance telemetry streamed over Bluetooth from an external ESP32 sensor module.',
      'Multimodal feedback combining Android Text-to-Speech (TTS) audio alerts with distance-adaptive haptic vibration intensity.',
      'Configurable confidence threshold, toggleable TTS/vibration modes, and optional GPU delegate acceleration.'
    ],
    tech: ['Kotlin', 'YOLOv10n', 'PyTorch', 'TFLite', 'OpenCV', 'ESP32', 'Bluetooth', 'Android TTS', 'CVAT'],
    repoUrl: 'https://github.com/stan4695/AINavAssist'
  },
  'music-store': {
    category: 'Full-Stack Web Dashboard • 2025',
    title: 'Music Store Admin Web',
    image: 'images/projects/music-store.jpg',
    description:
      'A responsive web administration suite built with JavaServer Pages (JSP), Apache Tomcat 10, and MySQL for end-to-end management of a music store\'s catalog, customers, and orders.',
    highlights: [
      'Secure user registration and login system with hashed password storage (no plain-text credentials).',
      'Role-based access control separating Administrator management privileges from standard customer views.',
      'Full CRUD workflows for albums, client profiles, customer orders, and transaction/sales history.',
      'Interactive clickable table headers allowing ascending/descending column sorting across datasets.'
    ],
    tech: ['Java', 'JSP', 'Apache Tomcat 10', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap'],
    repoUrl: 'https://github.com/stan4695/music_store_admin_web'
  },
  'obstacle-avoidance': {
    category: 'Embedded Robotics • 2024',
    title: 'Autonomous Obstacle Detection & Avoidance System',
    image: 'images/projects/obstacle-avoidance.jpg',
    description:
      'An autonomous robotic chassis engineered around an Intel Galileo Gen 2 board and three HC-SR04 ultrasonic sensors to detect nearby barriers and dynamically calculate collision-free maneuvers.',
    highlights: [
      'Three-directional ultrasonic sensing array (front and sides) continuously measuring obstacle distance via time-of-flight.',
      'Custom transistor-switched DC motor control circuitry with diode protection and noise-filtering capacitors.',
      'Reactive steering algorithm that pivots away from blocked corridors and executes a 180° turnaround when boxed in.',
      'Complete engineering documentation including functional block diagrams, electrical schematics, and firmware flowcharts.'
    ],
    tech: ['C++', 'Intel Galileo Gen 2', 'Arduino IDE', 'HC-SR04 Ultrasonic', 'NPN Transistors', 'DC Motors'],
    repoUrl: 'https://github.com/stan4695/Obstacle-Detection-Avoidance-System'
  },
  'esp32-iot': {
    category: 'IoT & Wireless Communication • 2024',
    title: 'ESP32 Wi-Fi & Bluetooth Communication Bridge',
    image: 'images/projects/esp32-iot.jpg',
    description:
      'Dual-mode embedded firmware on an ESP32 microcontroller demonstrating seamless cloud-to-edge wireless bridging between a remote HTTP REST API over Wi-Fi and a mobile companion client over Bluetooth.',
    highlights: [
      'Connects securely to local Wi-Fi networks and queries remote REST API endpoints for structured episode datasets.',
      'Parses incoming responses on-chip and transmits formatted payloads to a paired Android phone via Bluetooth Serial.',
      'Designed as a modular IoT communication gateway pattern applicable to remote telemetry and smart-device relays.'
    ],
    tech: ['C++', 'ESP32', 'Wi-Fi HTTP Client', 'Bluetooth Serial', 'Arduino IDE', 'REST API'],
    repoUrl: 'https://github.com/stan4695/ESP32_Bluetooth_Wi-Fi_Communication',
    demoUrl: 'https://youtube.com/shorts/0N3MIIEZQ2g'
  },
  'crud-app': {
    category: 'Desktop Application • 2025',
    title: 'Telecom CRUD Management App (JavaFX)',
    image: 'images/projects/crud-app.jpg',
    description:
      'A desktop database management system built with JavaFX, FXML, and MySQL to model and manage a Many-to-Many relational schema connecting telecom subscribers, providers, and active subscriptions.',
    highlights: [
      'Clean relational schema with foreign-key integrity linking subscribers, telecom companies, and a junction subscriptions table.',
      'Structured MVC architecture separating database operations (DBOperations), view controllers, and domain model classes.',
      'Complete Create, Read, Update, and Delete workflows with an intuitive Scene Builder FXML graphical interface.'
    ],
    tech: ['Java', 'JavaFX', 'FXML', 'Scene Builder', 'MySQL', 'JDBC'],
    repoUrl: 'https://github.com/stan4695/CRUD-App'
  },
  'web-database': {
    category: 'Web & Relational Database • 2024',
    title: 'Web Database Interface',
    image: 'images/projects/web-database.jpg',
    description:
      'A server-rendered relational database interface built on JavaServer Pages (JSP), modular JavaBeans, and MySQL running on Apache Tomcat 10.',
    highlights: [
      'Dedicated JavaBean data-access layer encapsulating MySQL JDBC connectivity and full CRUD SQL operations.',
      'Multi-view JSP web interface styled with clean HTML5 and CSS3 for viewing, inserting, updating, and deleting records.',
      'Includes structured academic documentation covering database modeling and server deployment.'
    ],
    tech: ['Java', 'JSP', 'JavaBeans', 'HTML5', 'CSS3', 'MySQL', 'Apache Tomcat 10'],
    repoUrl: 'https://github.com/stan4695/Web-Database-Interface'
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTech = document.getElementById('modalTech');
  const modalActions = document.getElementById('modalActions');

  if (!modal) return;

  let lastTrigger = null;

  const createActionLink = (href, className, iconClass, label) => {
    const link = document.createElement('a');
    try {
      const parsed = new URL(href);
      if (parsed.protocol !== 'https:') return null;
      link.href = parsed.href;
    } catch {
      return null;
    }
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = className;

    const icon = document.createElement('i');
    icon.className = iconClass;
    icon.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = label;
    link.append(icon, span);
    return link;
  };

  const openModal = (projectId, triggerEl) => {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;

    lastTrigger = triggerEl || null;

    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalHighlights.replaceChildren();
    project.highlights.forEach((item) => {
      const li = document.createElement('li');
      const icon = document.createElement('i');
      icon.className = 'fa-solid fa-circle-check';
      icon.setAttribute('aria-hidden', 'true');
      const span = document.createElement('span');
      span.textContent = item;
      li.append(icon, span);
      modalHighlights.appendChild(li);
    });

    modalTech.replaceChildren();
    project.tech.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    modalActions.replaceChildren();
    const repoLink = createActionLink(
      project.repoUrl,
      'btn btn--primary',
      'fa-brands fa-github',
      'View Source on GitHub'
    );
    if (repoLink) modalActions.appendChild(repoLink);

    if (project.demoUrl) {
      const demoLink = createActionLink(
        project.demoUrl,
        'btn btn--secondary',
        'fa-brands fa-youtube',
        'Watch Video Demo'
      );
      if (demoLink) modalActions.appendChild(demoLink);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openProject, btn);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ---------- 8. Copy Email & Toast Utility ---------- */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2800);
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || 'scatalin800@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    const setCopyButtonContent = (iconClass, text) => {
      const icon = document.createElement('i');
      icon.className = iconClass;
      icon.setAttribute('aria-hidden', 'true');
      const span = document.createElement('span');
      span.textContent = text;
      btn.replaceChildren(icon, span);
    };

    btn.classList.add('is-copied');
    setCopyButtonContent('fa-solid fa-check', 'Copied');
    showToast('Email copied: scatalin800@gmail.com');

    setTimeout(() => {
      btn.classList.remove('is-copied');
      setCopyButtonContent('fa-regular fa-copy', 'Copy');
    }, 2400);
  });
}

/* ---------- 9. Fully Functional Contact Me Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const formContainer = document.getElementById('contactFormContainer');
  const successPanel = document.getElementById('formSuccessPanel');
  const successSummary = document.getElementById('successSummary');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');
  const errorBanner = document.getElementById('formErrorBanner');

  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const subjectInput = document.getElementById('subjectInput');
  const messageInput = document.getElementById('messageInput');
  const botField = document.getElementById('botField');
  const charCount = document.getElementById('charCount');

  const submitBtn = document.getElementById('submitBtn');
  const submitIcon = document.getElementById('submitIcon');
  const submitText = document.getElementById('submitText');
  const topicChips = document.querySelectorAll('.topic-chip');

  const TARGET_EMAIL = 'scatalin800@gmail.com';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  const FORM_LOADED_AT = Date.now();
  const COOLDOWN_MS = 30 * 60 * 1000; // 30 minutes (mirrors server-side Edge Function limit)
  const COOLDOWN_KEY = 'portfolio-last-submit';

  const sanitizeText = (value, maxLen) =>
    String(value || '')
      .replace(CONTROL_CHARS_REGEX, '')
      .trim()
      .slice(0, maxLen);

  // Quick topic selection
  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      topicChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      subjectInput.value = chip.dataset.topic;
      validateField(subjectInput);
      messageInput.focus();
    });
  });

  // Character counter
  const updateCharCount = () => {
    if (charCount) {
      charCount.textContent = `${messageInput.value.length} / 2000`;
    }
  };
  messageInput.addEventListener('input', updateCharCount);
  updateCharCount();

  // Field validation helper
  const validateField = (input) => {
    const group = input.closest('.form-group');
    const val = input.value.trim();
    let valid = true;

    if (input === nameInput) {
      valid = val.length >= 2;
    } else if (input === emailInput) {
      valid = EMAIL_REGEX.test(val);
    } else if (input === subjectInput) {
      valid = val.length >= 3;
    } else if (input === messageInput) {
      valid = val.length >= 10;
    }

    if (group) {
      group.classList.toggle('has-error', !valid);
    }
    input.classList.toggle('is-invalid', !valid);
    input.classList.toggle('is-valid', valid);
    return valid;
  };

  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim().length > 0 || input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
  });

  const setLoading = (isLoading) => {
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitIcon.className = 'fa-solid fa-spinner fa-spin';
      submitText.textContent = 'Sending Message...';
    } else {
      submitIcon.className = 'fa-solid fa-paper-plane';
      submitText.textContent = 'Send Message';
    }
  };

  const hideErrorBanner = () => {
    errorBanner.classList.remove('is-visible');
    errorBanner.replaceChildren();
  };

  const showSimpleError = (titleText, descText) => {
    const wrapper = document.createElement('div');
    const strong = document.createElement('strong');
    const warnIcon = document.createElement('i');
    warnIcon.className = 'fa-solid fa-triangle-exclamation';
    warnIcon.setAttribute('aria-hidden', 'true');
    strong.append(warnIcon, document.createTextNode(` ${titleText}`));

    const desc = document.createElement('p');
    desc.className = 'form-status__desc';
    desc.textContent = descText;

    wrapper.append(strong, desc);
    errorBanner.replaceChildren(wrapper);
    errorBanner.classList.add('is-visible');
  };

  const showFallbackError = (payload) => {
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
    const mailtoBody = encodeURIComponent(
      `Hi Catalin,\n\n${payload.message}\n\nBest regards,\n${payload.name} (${payload.email})`
    );
    const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

    const wrapper = document.createElement('div');

    const strong = document.createElement('strong');
    const warnIcon = document.createElement('i');
    warnIcon.className = 'fa-solid fa-triangle-exclamation';
    warnIcon.setAttribute('aria-hidden', 'true');
    strong.append(warnIcon, document.createTextNode(' Could not reach the mail service right now.'));

    const desc = document.createElement('p');
    desc.className = 'form-status__desc';
    desc.textContent =
      'You can send your pre-filled message immediately via your email app or copy it to clipboard.';

    const actions = document.createElement('div');
    actions.className = 'form-status__actions';

    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoHref;
    mailtoLink.className = 'btn btn--primary btn--sm';
    const mailIcon = document.createElement('i');
    mailIcon.className = 'fa-solid fa-envelope-open-text';
    mailIcon.setAttribute('aria-hidden', 'true');
    mailtoLink.append(mailIcon, document.createTextNode(' Open Pre-Filled Email'));

    const copyDraftBtn = document.createElement('button');
    copyDraftBtn.type = 'button';
    copyDraftBtn.className = 'btn btn--secondary btn--sm';
    const copyIcon = document.createElement('i');
    copyIcon.className = 'fa-regular fa-copy';
    copyIcon.setAttribute('aria-hidden', 'true');
    copyDraftBtn.append(copyIcon, document.createTextNode(' Copy Message'));

    copyDraftBtn.addEventListener('click', async () => {
      const draft = `To: ${TARGET_EMAIL}\nSubject: ${payload.subject}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.message}`;
      try {
        await navigator.clipboard.writeText(draft);
        showToast('Message draft copied to clipboard!');
      } catch {
        showToast('Please select and copy your message manually.');
      }
    });

    actions.append(mailtoLink, copyDraftBtn);
    wrapper.append(strong, desc, actions);
    errorBanner.replaceChildren(wrapper);
    errorBanner.classList.add('is-visible');
  };

  const isLocalhost = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);

  const sendViaNetlifyForms = async (payload) => {
    if (isLocalhost) return { ok: false, status: 0, data: null };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': '',
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
        signal: controller.signal
      });
      clearTimeout(timer);

      let data = null;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        try {
          data = await res.json();
        } catch {
          data = null;
        }
      }

      const retryAfterHeader = Number(res.headers.get('retry-after') || 0);
      return { ok: res.ok, status: res.status, data, retryAfterHeader };
    } catch {
      clearTimeout(timer);
      return { ok: false, status: 0, data: null, retryAfterHeader: 0 };
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideErrorBanner();

    // Anti-spam honeypot & instant bot-submission timing guard
    if (botField && botField.value.trim() !== '') {
      return;
    }
    if (Date.now() - FORM_LOADED_AT < 1500) {
      showSimpleError('Please wait a moment.', 'Take a second to review your message before sending.');
      return;
    }

    // Friendly client-side hint (authoritative 30-minute limit is enforced server-side on Netlify Edge)
    try {
      const lastSent = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      const remainingMs = COOLDOWN_MS - (Date.now() - lastSent);
      if (lastSent > 0 && remainingMs > 0) {
        const mins = Math.ceil(remainingMs / 60000);
        showSimpleError(
          'Rate limit active (30-minute cooldown).',
          `You have already sent a message recently. Please wait about ${mins} minute${mins === 1 ? '' : 's'} before sending another.`
        );
        return;
      }
    } catch {
      // localStorage may be disabled in strict privacy modes
    }

    const vName = validateField(nameInput);
    const vEmail = validateField(emailInput);
    const vSubject = validateField(subjectInput);
    const vMessage = validateField(messageInput);

    if (!vName || !vEmail || !vSubject || !vMessage) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const payload = {
      name: sanitizeText(nameInput.value, 100),
      email: sanitizeText(emailInput.value, 150),
      subject: sanitizeText(subjectInput.value, 160),
      message: sanitizeText(messageInput.value, 2000)
    };

    setLoading(true);
    const result = await sendViaNetlifyForms(payload);
    setLoading(false);

    if (result.ok) {
      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
      formContainer.classList.add('is-hidden-panel');
      if (successSummary) {
        successSummary.textContent = `Thanks, ${payload.name}! Your message regarding "${payload.subject}" has been sent to Catalin. Expect a reply at ${payload.email} soon.`;
      }
      successPanel.classList.add('is-visible');
      showToast('Message delivered successfully!');
    } else if (result.status === 429) {
      const retrySeconds =
        (result.data && Number(result.data.retryAfterSeconds)) ||
        result.retryAfterHeader ||
        1800;
      const retryMinutes = Math.max(1, Math.ceil(retrySeconds / 60));
      try {
        const syntheticLastSent = Date.now() - Math.max(0, COOLDOWN_MS - retrySeconds * 1000);
        localStorage.setItem(COOLDOWN_KEY, String(syntheticLastSent));
      } catch {
        // ignore storage errors
      }
      showSimpleError(
        'Too many messages — 30-minute cooldown active.',
        `For spam protection, only one message every 30 minutes is allowed. Please try again in ${retryMinutes} minute${retryMinutes === 1 ? '' : 's'}.`
      );
    } else if (result.status === 400 || result.status === 403 || result.status === 413) {
      showSimpleError(
        'Submission could not be accepted.',
        (result.data && result.data.message) || 'Please review your inputs and try again.'
      );
    } else {
      showFallbackError(payload);
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      form.reset();
      updateCharCount();
      topicChips.forEach((c) => c.classList.remove('is-selected'));
      form.querySelectorAll('.form-input').forEach((input) => {
        input.classList.remove('is-valid', 'is-invalid');
      });
      form.querySelectorAll('.form-group').forEach((group) => {
        group.classList.remove('has-error');
      });
      hideErrorBanner();
      successPanel.classList.remove('is-visible');
      formContainer.classList.remove('is-hidden-panel');
      nameInput.focus();
    });
  }
}

/* ---------- 10. Dynamic Year ---------- */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
