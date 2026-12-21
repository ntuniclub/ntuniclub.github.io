(function (global) {
  'use strict';

  var ARROW_RIGHT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M5 12h14"/>' +
    '<path d="m12 5 7 7-7 7"/>' +
    '</svg>';

  function renderHomeHero(referenceOnly) {
    return (
      (referenceOnly
        ? '<div class="ntuni-home-hero ntuni-hero-reference" aria-hidden="true" inert>'
        : '<section class="hero ntuni-home-hero" aria-labelledby="home-hero-heading"><div class="bg ntuni-home-hero__bg" aria-hidden="true"></div>') +
      '<div class="ntuni-home-hero__container">' +
      '<div class="ntuni-home-hero__text">' +
      (referenceOnly
        ? '<div class="ntuni-home-hero__heading">臺大社會創新社</div>'
        : '<h1 id="home-hero-heading" class="ntuni-home-hero__heading">用全新的眼光<br>解決社會問題</h1>') +
      (referenceOnly ? '' : '<p class="ntuni-home-hero__desc ntuni-home-hero__positioning">結合社會創新、設計思考與創業實作的跨領域學生社團。</p>') +
      '<ul class="ntuni-home-hero__value" aria-label="社團三大特色">' +
      '<li class="ntuni-home-hero__vline ntuni-home-hero__feature"><span class="ntuni-home-hero__feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><span class="ntuni-home-hero__seg">跨校組隊</span></li>' +
      '<li class="ntuni-home-hero__vline ntuni-home-hero__feature"><span class="ntuni-home-hero__feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 3H6a4 4 0 0 0-4 4v3a4 4 0 0 0 4 4h1l3 3v-3h4a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4Z"/><path d="M22 9v6a4 4 0 0 1-4 4h-1v3l-3-3h-3"/><path d="M7 8h6M7 11h4"/></svg></span><span class="ntuni-home-hero__seg">業師指導</span></li>' +
      '<li class="ntuni-home-hero__vline ntuni-home-hero__feature"><span class="ntuni-home-hero__feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 21h8M12 17v4M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4"/></svg></span><span class="ntuni-home-hero__seg">創業競賽</span></li>' +
      '</ul>' +
      (referenceOnly ? '<p class="ntuni-home-hero__desc">與跨領域夥伴一起探索真實社會議題，運用創業思維與商業模式，創造社會影響力。</p>' : '') +
      '<div class="ntuni-home-hero__cta-group">' +
      '<button type="button" class="ntuni-home-hero__cta ntuni-home-hero__cta--primary ntuni-home-hero__cta--center-reveal" data-hero-scroll="semester-curriculum" aria-label="探索學期課程：2027年春季課程">' +
      '<span class="ntuni-home-hero__cta-label" aria-hidden="true">探索學期課程<span class="ntuni-home-hero__cta-semester">2027 春季</span></span>' +
      '<span class="ntuni-home-hero__cta-icon" aria-hidden="true">' + ARROW_RIGHT_SVG + '</span>' +
      '<span class="ntuni-home-hero__cta-reveal" aria-hidden="true"><span>2027年春季課程</span><span class="ntuni-home-hero__cta-icon">' + ARROW_RIGHT_SVG + '</span></span>' +
      '</button>' +
      '<a class="ntuni-home-hero__cta ntuni-home-hero__cta--secondary" href="#/recruit">加入我們</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      (referenceOnly ? '</div>' : '</section>')
    );
  }

  function scrollToSection(targetId) {
    var target = document.getElementById(targetId);
    if (!target) return;

    var hdr = document.getElementById('hdr');
    var hdrBottom = hdr ? Math.ceil(hdr.getBoundingClientRect().bottom) : 78;
    var startY = global.scrollY || global.pageYOffset || 0;
    var destY = Math.max(0, startY + target.getBoundingClientRect().top - hdrBottom);

    var reducedMotion = Boolean(
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    function instantScroll(y) {
      try {
        global.scrollTo({ left: 0, top: y, behavior: 'instant' });
      } catch (e) {
        global.scrollTo(0, y);
      }
    }

    if (reducedMotion || Math.abs(destY - startY) < 2) {
      instantScroll(destY);
      return;
    }

    var duration = 420;
    var startTime = null;
    var canceled = false;

    function cancel() {
      canceled = true;
      cleanup();
    }

    function cleanup() {
      global.removeEventListener('wheel', cancel);
      global.removeEventListener('touchstart', cancel);
      global.removeEventListener('keydown', cancel);
    }

    var listening = false;

    function step(ts) {
      if (canceled) return;
      if (!listening) {
        // Attach cancel listeners on the first frame so the activating key/click event itself cannot cancel the scroll.
        listening = true;
        global.addEventListener('wheel', cancel, { passive: true, once: true });
        global.addEventListener('touchstart', cancel, { passive: true, once: true });
        global.addEventListener('keydown', cancel, { passive: true, once: true });
      }
      if (startTime === null) startTime = ts;
      var elapsed = ts - startTime;
      var t = Math.min(1, elapsed / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      instantScroll(Math.round(startY + (destY - startY) * eased));
      if (t < 1) {
        global.requestAnimationFrame(step);
      } else {
        cleanup();
      }
    }

    global.requestAnimationFrame(step);
  }

  function initHomeHero(rootEl) {
    if (!rootEl || rootEl.dataset.heroInit === '1') return;
    rootEl.dataset.heroInit = '1';

    var scrollBtn = rootEl.querySelector('[data-hero-scroll]');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = scrollBtn.getAttribute('data-hero-scroll');
        scrollToSection(targetId);
      });
    }
  }

  global.HomeHero = {
    render: function () { return renderHomeHero(false); },
    renderReference: function () { return renderHomeHero(true); },
    init: initHomeHero
  };
})(typeof window !== 'undefined' ? window : this);
