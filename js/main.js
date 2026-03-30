/* ============================================
   GLOW UP WITH VIVIAN — Main JavaScript
   ============================================ */

// ── DOM Ready ──
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initScrollReveal();
  initSearch();
  initNewsletterForm();
  initContactForm();
  initBlogFilters();
  initMobileMenu();
  setActiveNavLink();
});

// ── Theme Toggle ──
function initThemeToggle() {
  // Apply saved theme immediately (before paint)
  const savedTheme = localStorage.getItem('glow-up-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  // Bind all toggle buttons on the page
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      // Add transition class for smooth switching
      document.body.classList.add('theme-transitioning');

      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('glow-up-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('glow-up-theme', 'dark');
      }

      // Remove transition class after animation completes
      setTimeout(() => {
        document.body.classList.remove('theme-transitioning');
      }, 500);
    });
  });
}

// ── Navbar Scroll Effect ──
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

// ── Mobile Menu ──
function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ── Set Active Nav Link ──
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ── Scroll Reveal Animations ──
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ── Search Functionality ──
function initSearch() {
  const searchBtn = document.querySelector('.nav-search-btn');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchClose = document.querySelector('.search-close');
  const searchInput = document.querySelector('.search-overlay-input');

  if (!searchBtn || !searchOverlay) return;

  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput?.focus(), 300);
    document.body.style.overflow = 'hidden';
  });

  searchClose?.addEventListener('click', () => {
    closeSearch();
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
  });

  // Search logic
  searchInput?.addEventListener('input', debounce((e) => {
    performSearch(e.target.value);
  }, 300));

  function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (searchInput) searchInput.value = '';
    const results = document.querySelector('.search-results');
    if (results) results.innerHTML = '';
  }
}

// ── Blog Posts Data (for search) ──
const blogPosts = [
  {
    title: "10 Morning Habits That Changed My Life",
    category: "Self-Improvement",
    description: "Start your day right with these simple but powerful morning habits.",
    url: "blog-post.html"
  },
  {
    title: "How I Save 50% of My Student Income",
    category: "Money & Side Hustles",
    description: "Practical money-saving tips that actually work for students.",
    url: "blog-post.html"
  },
  {
    title: "The Ultimate Glow Up Checklist",
    category: "Lifestyle & Glow Up",
    description: "Everything you need for a complete physical and mental glow up.",
    url: "blog-post.html"
  },
  {
    title: "How to Build Confidence From Scratch",
    category: "Mindset",
    description: "Step-by-step guide to becoming more confident in any situation.",
    url: "blog-post.html"
  },
  {
    title: "5 Side Hustles for University Students",
    category: "Money & Side Hustles",
    description: "Real ways to make money while studying full-time.",
    url: "blog-post.html"
  },
  {
    title: "How to Stop Procrastinating — For Real",
    category: "Student Life",
    description: "Proven strategies to beat procrastination and actually get things done.",
    url: "blog-post.html"
  },
  {
    title: "Building a Productive Study Routine",
    category: "Student Life",
    description: "Create a study schedule that actually works for your lifestyle.",
    url: "blog-post.html"
  },
  {
    title: "Mindset Shifts That Will Change Everything",
    category: "Self-Improvement",
    description: "Powerful mental shifts that changed how I see the world.",
    url: "blog-post.html"
  },
  {
    title: "Self-Care on a Budget: Student Edition",
    category: "Lifestyle & Glow Up",
    description: "You don't need to be rich to take care of yourself properly.",
    url: "blog-post.html"
  }
];

function performSearch(query) {
  const results = document.querySelector('.search-results');
  if (!results) return;

  if (!query.trim()) {
    results.innerHTML = '';
    return;
  }

  const filtered = blogPosts.filter(post =>
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.category.toLowerCase().includes(query.toLowerCase()) ||
    post.description.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    results.innerHTML = `
      <div style="text-align: center; padding: 2rem 0; color: var(--color-gray-light);">
        <p>No results found for "${query}"</p>
      </div>
    `;
    return;
  }

  results.innerHTML = filtered.map(post => `
    <div class="search-result-item">
      <a href="${post.url}">
        <h4>${highlightText(post.title, query)}</h4>
        <p>${post.category} · ${post.description}</p>
      </a>
    </div>
  `).join('');
}

function highlightText(text, query) {
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(regex, '<mark style="background: var(--color-pink-soft); padding: 0 2px; border-radius: 2px;">$1</mark>');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ── Newsletter Form ──
function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('.newsletter-input')?.value;
    if (email) {
      showToast('✨ Welcome to the glow up fam! Check your inbox.');
      form.reset();
    }
  });
}

// ── Contact Form ──
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.querySelector('#contact-name')?.value.trim();
    const email = form.querySelector('#contact-email')?.value.trim();
    const message = form.querySelector('#contact-message')?.value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.');
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    showToast('💌 Message sent! I\'ll get back to you soon.');
    form.reset();
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Blog Filters ──
function initBlogFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const blogCards = document.querySelectorAll('.article-card[data-category]');

  if (filterTabs.length === 0) return;

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.filter;

      // Filter cards with animation
      blogCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ── Toast Notification ──
function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto dismiss
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// ── Utility: Debounce ──
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
