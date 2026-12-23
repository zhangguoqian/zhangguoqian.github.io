(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ---------- 移动端导航 ---------- */
  var navToggle = doc.getElementById('nav-toggle');
  var siteNav = doc.getElementById('site-nav');
  if (navToggle && siteNav) {
    var setNav = function (open) {
      siteNav.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    };
    navToggle.addEventListener('click', function () {
      setNav(!siteNav.classList.contains('open'));
    });
    siteNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
    doc.addEventListener('click', function (e) {
      if (!siteNav.classList.contains('open')) return;
      if (siteNav.contains(e.target) || navToggle.contains(e.target)) return;
      setNav(false);
    });
  }

  /* ---------- 日间 / 夜间模式 ---------- */
  var themeToggle = doc.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var butterflyBtn = doc.getElementById('darkmode');
      if (butterflyBtn) {
        butterflyBtn.click();
        return;
      }
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', JSON.stringify({ value: next }));
      } catch (e) {}
    });
  }

  /* ---------- 首页分类筛选 ---------- */
  var filterButtons = doc.querySelectorAll('.tag-filter button[data-filter]');
  var cards = doc.querySelectorAll('.post-card');
  if (filterButtons.length && cards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
          var show = filter === '全部' || cats.indexOf(filter) !== -1;
          if (show) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  /* ---------- 文章阅读进度条 ---------- */
  var progress = doc.getElementById('progress-bar');
  if (progress) {
    var updateProgress = function () {
      var scrollTop = window.scrollY || root.scrollTop || doc.body.scrollTop || 0;
      var height = root.scrollHeight - root.clientHeight;
      var pct = height > 0 ? Math.min(100, Math.max(0, (scrollTop / height) * 100)) : 0;
      progress.style.width = pct + '%';
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateProgress();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }
})();
