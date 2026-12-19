(function () {
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var i18n = window.HobarticsI18n;
  function t(en) { return i18n ? i18n.t(en) : en; }

  // Tell screen reader users when a link opens in a new tab
  Array.prototype.slice.call(document.querySelectorAll('a[target="_blank"]')).forEach(function (a) {
    var hint = document.createElement('span');
    hint.className = 'sr-only';
    hint.textContent = ' ' + t('(opens in a new tab)');
    a.appendChild(hint);
  });

  function showVisible() {
    var limit = window.innerHeight * 0.94;
    for (var i = items.length - 1; i >= 0; i--) {
      if (items[i].getBoundingClientRect().top < limit) {
        items[i].classList.add('in');
        items.splice(i, 1);
      }
    }
  }

  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
    items = [];
  }

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    doc.style.setProperty('--p', p.toFixed(4));
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 650);
    if (!reduce) showVisible();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', function () { onScroll(); showVisible(); });
  onScroll();
  showVisible();
  window.setTimeout(showVisible, 400);

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // Highlight the nav link for the section in view
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var homeLink = document.querySelector('.nav a[href="index.html"]');
  var homeWasActive = !!(homeLink && homeLink.classList.contains('active'));
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var setActive = function (id) {
      spyLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      if (homeLink && homeWasActive) {
        homeLink.classList.toggle('active', !id);
        if (id) homeLink.removeAttribute('aria-current');
        else homeLink.setAttribute('aria-current', 'page');
      }
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id || '');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    var hero = document.querySelector('.hero');
    if (hero) spy.observe(hero);
    spyLinks.forEach(function (a) {
      var el = document.getElementById(a.getAttribute('href').slice(1));
      if (el) spy.observe(el);
    });
  }

  // Copy email address buttons
  function copyFallback(text, done) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(field);
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-copy]')).forEach(function (btn) {
    var label = btn.querySelector('.copy-label');
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.classList.add('copied');
        if (label) label.textContent = t('Copied!'); else btn.textContent = t('Copied!');
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          btn.classList.remove('copied');
          if (label) label.textContent = t('Copy email address'); else btn.textContent = t('Copy email address');
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { copyFallback(text, done); });
      } else {
        copyFallback(text, done);
      }
    });
  });

  // Settings panel
  var gear = document.querySelector('.gear');
  var panel = document.getElementById('settings-panel');
  var darkToggle = document.getElementById('set-dark');
  var motionToggle = document.getElementById('set-motion');
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  if (gear && panel) {
    if (darkToggle) darkToggle.checked = root.getAttribute('data-theme') === 'dark';
    if (motionToggle) motionToggle.checked = !root.classList.contains('no-motion');

    function setOpen(open) {
      panel.hidden = !open;
      gear.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    gear.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(panel.hidden);
    });
    document.addEventListener('click', function (event) {
      if (!panel.hidden && !panel.contains(event.target) && event.target !== gear) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) { setOpen(false); gear.focus(); }
    });

    if (darkToggle) {
      darkToggle.addEventListener('change', function () {
        if (darkToggle.checked) {
          root.setAttribute('data-theme', 'dark');
          store('hobartics-theme', 'dark');
        } else {
          root.removeAttribute('data-theme');
          store('hobartics-theme', 'light');
        }
      });
    }
    if (motionToggle) {
      motionToggle.addEventListener('change', function () {
        if (motionToggle.checked) {
          root.classList.remove('no-motion');
          store('hobartics-motion', 'on');
        } else {
          root.classList.add('no-motion');
          store('hobartics-motion', 'off');
        }
      });
    }
  }
  // Language select in the settings panel
  var langSelect = document.getElementById('set-lang');
  if (langSelect) {
    langSelect.value = i18n ? i18n.lang() : 'en';
    langSelect.addEventListener('change', function () {
      if (i18n) i18n.setLang(langSelect.value);
    });
  }

  // Hide the loading screen after the page is ready, with a short minimum time so it does not blink.
  var loader = document.getElementById('site-loader');
  if (loader) {
    var started = window.__hbStart || Date.now();
    var hideLoader = function () {
      if (loader.__hidden) return;
      loader.__hidden = true;
      var wait = Math.max(0, 450 - (Date.now() - started));
      window.setTimeout(function () {
        loader.classList.add('done');
        document.documentElement.classList.remove('is-loading');
        window.setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 400);
      }, wait);
    };
    if (document.readyState === 'complete') hideLoader();
    else window.addEventListener('load', hideLoader);
    window.setTimeout(hideLoader, 4000);
  }
})();
