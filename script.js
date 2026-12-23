/* ComicLingo v2 - shared interactions */
(function () {
  'use strict';

  function showToast(message) {
    var container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }

    var existing = container.querySelector('.toast');
    if (existing) {
      existing.remove();
    }

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    // Force reflow so transition can run.
    void toast.offsetWidth;
    toast.classList.add('show');

    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove('show');
      window.setTimeout(function () {
        if (toast && toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 200);
    }, 2500);
  }

  window.showToast = showToast;

  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav-main');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 900) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href === '#') return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        history.pushState(null, '', href);
      });
    });
  }

  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        answer.hidden = expanded;
        var icon = btn.querySelector('.faq-icon');
        if (icon) {
          icon.textContent = expanded ? '+' : '−';
        }
      });
    });
  }

  function initScrollReveal() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    elements.forEach(function (el) { el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(function (el) { observer.observe(el); });
  }

  function initPricing() {
    var options = document.querySelectorAll('.plan-option');
    var priceEl = document.getElementById('pro-price');
    if (!options.length) return;

    function selectOption(option) {
      options.forEach(function (opt) {
        opt.classList.remove('active');
        opt.setAttribute('aria-pressed', 'false');
      });
      option.classList.add('active');
      option.setAttribute('aria-pressed', 'true');

      if (priceEl) {
        var harga = option.getAttribute('data-harga');
        var periode = option.getAttribute('data-periode');
        if (harga && periode) {
          priceEl.textContent = harga + ' ' + periode;
        } else if (harga) {
          priceEl.textContent = harga;
        }
        // If missing attributes, keep existing text.
      }
    }

    options.forEach(function (option) {
      option.addEventListener('click', function () {
        selectOption(option);
      });
    });
  }

  function initActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    var hash = window.location.hash;
    var links = document.querySelectorAll('[data-nav]');
    links.forEach(function (link) {
      var linkPath = link.getAttribute('data-nav');
      if (!linkPath) return;
      var isMatch = false;
      if (linkPath.indexOf('#') > -1) {
        // For section links like index.html#fitur, only mark active on exact hash match when on index.
        var parts = linkPath.split('#');
        isMatch = (path === parts[0] && hash === '#' + parts[1]);
      } else {
        isMatch = (path === linkPath);
        // Special case: root/empty -> index
        if ((path === '' || path === '/') && linkPath === 'index.html') isMatch = true;
      }
      if (isMatch) {
        link.classList.add('active');
      }
    });
  }

  function initPlaceholderLinks() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href="#"]');
      if (!link) return;
      // Let pricing/other handlers use data attributes if needed; generic placeholder shows toast.
      if (link.classList.contains('guide-link')) {
        e.preventDefault();
        showToast('Segera hadir');
        return;
      }
      if (link.getAttribute('data-placeholder') === 'buy') {
        e.preventDefault();
        showToast('Pemesanan akan segera tersedia');
        return;
      }
      // Generic hash placeholder (not smooth-scroll target)
      e.preventDefault();
      showToast('Segera hadir');
    });
  }

  function initLoginPage() {
    var form = document.getElementById('login-form');
    var emailInput = document.getElementById('email');
    var passwordInput = document.getElementById('password');
    var errorEl = document.getElementById('login-error');
    if (!form || !emailInput) return;

    var existing = null;
    try { existing = localStorage.getItem('comiclingo_user'); } catch (err) { existing = null; }
    if (existing) {
      window.location.replace('workspace.html');
      return;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (emailInput.value || '').trim();
      var valid = email.length > 0 && email.indexOf('@') > -1;
      if (!valid) {
        if (errorEl) errorEl.textContent = 'Masukkan email yang valid.';
        emailInput.focus();
        return;
      }
      if (errorEl) errorEl.textContent = '';
      try {
        localStorage.setItem('comiclingo_user', email);
      } catch (err) {
        // If storage is blocked, still allow the simulated flow.
      }
      window.location.href = 'workspace.html';
    });

    // Clear error on input
    emailInput.addEventListener('input', function () {
      if (errorEl) errorEl.textContent = '';
    });
    if (passwordInput) {
      passwordInput.addEventListener('input', function () {
        if (errorEl && errorEl.textContent) errorEl.textContent = '';
      });
    }
  }

  function initWorkspacePage() {
    var workspace = document.querySelector('[data-page="workspace"]');
    if (!workspace) return;

    var user = null;
    try { user = localStorage.getItem('comiclingo_user'); } catch (err) { user = null; }
    if (!user) {
      window.location.replace('login.html');
      return;
    }

    var userLabel = document.getElementById('workspace-user-email');
    if (userLabel) {
      userLabel.textContent = user;
    }

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        try { localStorage.removeItem('comiclingo_user'); } catch (err) { /* ignore */ }
        window.location.href = 'index.html';
      });
    }

    var toastButtons = document.querySelectorAll('[data-toast]');
    toastButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var msg = btn.getAttribute('data-toast') || 'Fitur dalam pengembangan';
        showToast(msg);
      });
    });
  }

  function initEditorPage() {
    var editor = document.querySelector('[data-page="editor"]');
    if (!editor) return;

    var user = null;
    try { user = localStorage.getItem('comiclingo_user'); } catch (err) { user = null; }
    if (!user) {
      window.location.replace('login.html');
      return;
    }

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        try { localStorage.removeItem('comiclingo_user'); } catch (err) { /* ignore */ }
        window.location.href = 'index.html';
      });
    }

    var pageItems = document.querySelectorAll('.page-item[data-page-num]');
    var pageIndicator = document.getElementById('editor-page-indicator');
    var canvasPageNum = document.getElementById('canvas-page-num');
    pageItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var num = item.getAttribute('data-page-num') || '01';
        pageItems.forEach(function (el) { el.classList.remove('active'); });
        item.classList.add('active');
        if (pageIndicator) { pageIndicator.textContent = 'Hal. ' + num + ' / 08'; }
        if (canvasPageNum) { canvasPageNum.textContent = num; }
      });
    });

    var tabs = document.querySelectorAll('[data-panel-tab]');
    var panels = document.querySelectorAll('[data-panel-content]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-panel-tab');
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        panels.forEach(function (panel) {
          var match = panel.getAttribute('data-panel-content') === target;
          panel.classList.toggle('active', match);
          if (match) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', '');
          }
        });
      });
    });

    var actionButtons = document.querySelectorAll('[data-editor-action]');
    actionButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var msg = btn.getAttribute('data-toast') || 'Fitur dalam pengembangan';
        showToast(msg);
      });
    });
  }

  function initCaraPenggunaanPage() {
    var page = document.querySelector('[data-page="cara-penggunaan"]');
    if (!page) return;

    var user = null;
    try { user = localStorage.getItem('comiclingo_user'); } catch (err) { user = null; }

    var authLink = document.getElementById('nav-auth-link');
    var authCta = document.getElementById('nav-auth-cta');

    if (user) {
      if (authLink) {
        authLink.textContent = 'Logout';
        authLink.setAttribute('href', '#');
        authLink.removeAttribute('data-nav');
        authLink.addEventListener('click', function (e) {
          e.preventDefault();
          try { localStorage.removeItem('comiclingo_user'); } catch (err) { /* ignore */ }
          window.location.href = 'index.html';
        });
      }
      if (authCta) {
        authCta.textContent = 'Buka Workspace';
        authCta.setAttribute('href', 'workspace.html');
      }
    } else {
      if (authLink) {
        authLink.textContent = 'Masuk';
        authLink.setAttribute('href', 'login.html');
      }
      if (authCta) {
        authCta.textContent = 'Coba Gratis';
        authCta.setAttribute('href', 'login.html');
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initSmoothScroll();
    initFaq();
    initScrollReveal();
    initPricing();
    initActiveNav();
    initPlaceholderLinks();
    initLoginPage();
    initWorkspacePage();
    initEditorPage();
    initCaraPenggunaanPage();
  });
})();
