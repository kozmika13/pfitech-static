/* PFI – Access Way Solutions */
(function () {
  'use strict';

  // Sticky header
  var header = document.getElementById('site-header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Hamburger
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobile-nav');
  hamburger.addEventListener('click', function () {
    var open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
  });

  // Mobile dropdown toggles
  document.querySelectorAll('.mobile-dropdown-toggle').forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      var dd = this.nextElementSibling;
      if (dd && dd.classList.contains('mobile-dropdown')) {
        dd.classList.toggle('open');
        var c = this.querySelector('.caret');
        if (c) c.innerHTML = dd.classList.contains('open') ? '&#9652;' : '&#9662;';
      }
    });
  });

  // Counter animation — ease-out cubic, 2 seconds
  function animateCounter(el, target) {
    var useDot = el.hasAttribute('data-sep');
    var start = performance.now();
    var duration = 2000;

    function tick(now) {
      var t = Math.min((now - start) / duration, 1);
      var ease = 1 - Math.pow(1 - t, 3);
      var val = Math.round(target * ease);
      el.textContent = useDot
        ? val.toLocaleString('de-DE')   // 22.500
        : val.toLocaleString('en-US');  // 130
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Intersection Observer — counters + fade-in-up
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;

      // Counter
      if (el.classList.contains('counter-number') && !el.dataset.done) {
        el.dataset.done = '1';
        animateCounter(el, parseInt(el.dataset.target, 10));
      }
      // Fade
      if (el.classList.contains('fade-in-up')) {
        el.classList.add('visible');
      }
      obs.unobserve(el);
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.15 });

  document.querySelectorAll('.counter-number[data-target]').forEach(function (el) { obs.observe(el); });
  document.querySelectorAll('.fade-in-up').forEach(function (el, i) {
    var sibs = el.parentElement ? Array.from(el.parentElement.querySelectorAll(':scope > .fade-in-up')) : [];
    var idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = (idx * 0.12) + 's';
    obs.observe(el);
  });

  // Video thumbnail — click to replace with iframe
  var thumb = document.getElementById('video-thumbnail');
  if (thumb) {
    thumb.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/22QpSPZKvN8?autoplay=1';
      iframe.title = 'PFI Video';
      iframe.frameBorder = '0';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%';
      thumb.innerHTML = '';
      thumb.appendChild(iframe);
      thumb.classList.remove('video-thumbnail');
      thumb.style.cursor = 'default';
    });
  }

})();
