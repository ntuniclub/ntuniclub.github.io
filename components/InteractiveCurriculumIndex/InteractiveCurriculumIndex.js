(function (global) {
  'use strict';

  function escHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatFocalPct(v) {
    var num = Number(v);
    if (!isFinite(num)) return '50%';
    return Math.round(num * 100) + '%';
  }

  function buildSrcset(basePath, widths, ext) {
    return widths
      .map(function (w) {
        return basePath + '-' + w + '.' + ext + ' ' + w + 'w';
      })
      .join(', ');
  }

  function renderTopicLabel(group) {
    if (Array.isArray(group.titleSegments) && group.titleSegments.length > 0) {
      return group.titleSegments
        .map(function (seg) {
          return '<span class="ntuni-ci__seg">' + escHtml(seg) + '</span>';
        })
        .join('');
    }
    return escHtml(group.title);
  }

  function renderTopicTab(group, data) {
    var iconSvg = (data.icons && data.icons[group.icon]) || '';
    var chevronSvg = (data.icons && data.icons['chevron-right']) || '';

    return (
      '<button type="button"' +
      ' id="tab-' + escHtml(group.id) + '"' +
      ' class="ntuni-ci__tab"' +
      ' data-group-id="' + escHtml(group.id) + '">' +
      '<span class="ntuni-ci__tab-icon" aria-hidden="true">' + iconSvg + '</span>' +
      '<span class="ntuni-ci__tab-label">' + renderTopicLabel(group) + '</span>' +
      '<span class="ntuni-ci__tab-chevron" aria-hidden="true">' + chevronSvg + '</span>' +
      '</button>'
    );
  }

  function renderContextualPhoto(group, data, isDefault) {
    var imgMeta = data.images && data.images[group.imageKey];
    var iconSvg = (data.icons && data.icons[group.icon]) || '';
    if (!imgMeta) {
      return (
        '<div class="ntuni-ci__media is-fallback">' +
        '<div class="ntuni-ci__media-fallback" aria-hidden="true">' + iconSvg + '</div>' +
        '</div>'
      );
    }

    var widths = imgMeta.widths || [480, 768, 1024];
    var maxW = widths[widths.length - 1];
    var sizes = '(min-width: 760px) min(660px, 55vw), calc(100vw - 32px)';
    var avifSrcset = buildSrcset(imgMeta.basePath, widths, 'avif');
    var webpSrcset = buildSrcset(imgMeta.basePath, widths, 'webp');
    var jpgSrcset = buildSrcset(imgMeta.basePath, widths, 'jpg');
    var fallbackSrc = imgMeta.basePath + '-' + maxW + '.jpg';

    var fp = imgMeta.focalPoint || {};
    var dx = formatFocalPct(fp.desktop && fp.desktop.x);
    var dy = formatFocalPct(fp.desktop && fp.desktop.y);
    var mx = formatFocalPct(fp.mobile && fp.mobile.x);
    var my = formatFocalPct(fp.mobile && fp.mobile.y);
    var focalStyle =
      '--focal-desktop-x:' + dx + ';' +
      '--focal-desktop-y:' + dy + ';' +
      '--focal-mobile-x:' + mx + ';' +
      '--focal-mobile-y:' + my + ';';

    return (
      '<div class="ntuni-ci__media">' +
      '<picture class="ntuni-ci__picture">' +
      '<source type="image/avif" srcset="' + escHtml(avifSrcset) + '" sizes="' + escHtml(sizes) + '">' +
      '<source type="image/webp" srcset="' + escHtml(webpSrcset) + '" sizes="' + escHtml(sizes) + '">' +
      '<img class="ntuni-ci__img"' +
      ' src="' + escHtml(fallbackSrc) + '"' +
      ' srcset="' + escHtml(jpgSrcset) + '"' +
      ' sizes="' + escHtml(sizes) + '"' +
      ' width="' + escHtml(imgMeta.width || 1024) + '"' +
      ' height="' + escHtml(imgMeta.height || 576) + '"' +
      ' alt="' + escHtml(imgMeta.alt || '') + '"' +
      ' loading="' + (isDefault ? 'eager' : 'lazy') + '"' +
      ' decoding="async"' +
      ' style="' + focalStyle + '">' +
      '</picture>' +
      '<div class="ntuni-ci__media-fallback" aria-hidden="true">' + iconSvg + '</div>' +
      '</div>'
    );
  }

  function renderCourseList(group) {
    var items = (group.courses || [])
      .map(function (courseName) {
        return (
          '<li class="ntuni-ci__course-item">' +
          '<span class="ntuni-ci__course-dot" aria-hidden="true"></span>' +
          '<span class="ntuni-ci__course-name">' + escHtml(courseName) + '</span>' +
          '</li>'
        );
      })
      .join('');

    return '<ul class="ntuni-ci__course-list">' + items + '</ul>';
  }

  function renderTopicPanel(group, data) {
    var iconSvg = (data.icons && data.icons[group.icon]) || '';
    return (
      '<article' +
      ' id="panel-' + escHtml(group.id) + '"' +
      ' class="ntuni-ci__panel"' +
      ' data-group-id="' + escHtml(group.id) + '">' +
      renderContextualPhoto(group, data, group.id === data.defaultActiveId) +
      '<h3 class="ntuni-ci__fallback-title">' +
      '<span class="ntuni-ci__fallback-icon" aria-hidden="true">' + iconSvg + '</span>' +
      '<span>' + escHtml(group.title) + '</span>' +
      '</h3>' +
      renderCourseList(group) +
      '</article>'
    );
  }

  function renderInteractiveCurriculumIndex(data) {
    var d = data || global.NTUNI_CURRICULUM_DATA;
    if (!d || !Array.isArray(d.groups)) return '';

    var tabsHtml = d.groups
      .map(function (g) {
        return renderTopicTab(g, d, g.id === d.defaultActiveId);
      })
      .join('');

    var panelsHtml = d.groups
      .map(function (g) {
        return renderTopicPanel(g, d);
      })
      .join('');

    return (
      '<section id="' + escHtml(d.sectionId || 'semester-curriculum') + '" class="ntuni-ci" aria-labelledby="curriculum-heading">' +
      '<div class="ntuni-ci__inner">' +
      '<h2 id="curriculum-heading" class="ntuni-ci__heading">' + escHtml(d.title || '學期課程') + '</h2>' +
      '<p class="ntuni-ci__subtitle">' + escHtml(d.subtitle || '2027 春季課程規劃') + '</p>' +
      '<div class="ntuni-ci__layout">' +
      '<div class="ntuni-ci__index">' +
      tabsHtml +
      '</div>' +
      '<div class="ntuni-ci__detail">' +
      panelsHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function bindImageFallbacks(sectionEl) {
    var imgs = sectionEl.querySelectorAll('.ntuni-ci__img');
    imgs.forEach(function (img) {
      var media = img.closest('.ntuni-ci__media');
      if (!media) return;

      function markFallback() {
        media.classList.add('is-fallback');
      }

      function clearFallback() {
        media.classList.remove('is-fallback');
      }

      img.addEventListener('error', markFallback);
      img.addEventListener('load', clearFallback);

      if (img.complete && img.naturalWidth === 0) {
        markFallback();
      }
    });
  }

  function scheduleIdlePreload(sectionEl, data) {
    if (!data || !Array.isArray(data.groups)) return;
    var preloaded = false;

    function runPreload() {
      if (preloaded || !sectionEl.isConnected) return;
      preloaded = true;

      var activeImg = sectionEl.querySelector('.ntuni-ci__panel:not([hidden]) .ntuni-ci__img');
      var chosenSrc = (activeImg && activeImg.currentSrc) || '';
      var widthMatch = chosenSrc.match(/-(\d+)\.(avif|webp|jpg)(?:[?#].*)?$/i);
      var targetWidth = widthMatch ? Number(widthMatch[1]) : (global.innerWidth < 760 ? 480 : 768);
      var targetExt = widthMatch ? widthMatch[2].toLowerCase() : 'webp';

      data.groups.forEach(function (group) {
        var meta = data.images && data.images[group.imageKey];
        if (!meta) return;
        var panel = sectionEl.querySelector('#panel-' + group.id);
        var panelImg = panel && panel.querySelector('.ntuni-ci__img');
        if (panelImg && panelImg.complete && panelImg.naturalWidth > 0) return;
        if (panelImg) panelImg.loading = 'eager';

        var widths = meta.widths || [480, 768, 1024];
        var chosenW = widths.indexOf(targetWidth) >= 0 ? targetWidth : widths[widths.length - 1];
        var preloadUrl = meta.basePath + '-' + chosenW + '.' + targetExt;
        var probe = new global.Image();
        probe.decoding = 'async';
        probe.src = preloadUrl;
      });
    }

    function enqueue() {
      if (typeof global.requestIdleCallback === 'function') {
        global.requestIdleCallback(runPreload, { timeout: 1500 });
      } else {
        global.setTimeout(runPreload, 250);
      }
    }

    if ('IntersectionObserver' in global) {
      var observer = new global.IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              observer.disconnect();
              enqueue();
              break;
            }
          }
        },
        { rootMargin: '320px 0px', threshold: 0 }
      );
      observer.observe(sectionEl);
    } else {
      enqueue();
    }
  }

  function initInteractiveCurriculumIndex(sectionEl, data) {
    if (!sectionEl || sectionEl.dataset.ciInit === '1') return;
    var cfg = data || global.NTUNI_CURRICULUM_DATA;
    var tablist = sectionEl.querySelector('.ntuni-ci__index');
    var tabs = Array.prototype.slice.call(sectionEl.querySelectorAll('.ntuni-ci__tab'));
    var panels = Array.prototype.slice.call(sectionEl.querySelectorAll('.ntuni-ci__panel'));
    if (!tablist || !tabs.length || !panels.length) return;

    sectionEl.dataset.ciInit = '1';
    sectionEl.classList.add('ntuni-ci--enhanced');
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-orientation', 'vertical');
    tablist.setAttribute('aria-labelledby', 'curriculum-heading');

    tabs.forEach(function (tab) {
      var gid = tab.getAttribute('data-group-id');
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'panel-' + gid);
    });

    panels.forEach(function (panel) {
      var gid = panel.getAttribute('data-group-id');
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', 'tab-' + gid);
    });

    var activeId = (cfg && cfg.defaultActiveId) || tabs[0].getAttribute('data-group-id');
    var hasValidDefault = tabs.some(function (t) {
      return t.getAttribute('data-group-id') === activeId;
    });
    if (!hasValidDefault) activeId = tabs[0].getAttribute('data-group-id');

    var animTimer = 0;

    function prefersReducedMotion() {
      return Boolean(
        global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    }

    function syncRovingTabindex(focusedTab) {
      tabs.forEach(function (tab) {
        tab.setAttribute('tabindex', tab === focusedTab ? '0' : '-1');
      });
    }

    function applyState(nextId, animate) {
      var activePanelEl = null;

      tabs.forEach(function (tab) {
        var isMatch = tab.getAttribute('data-group-id') === nextId;
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        tab.setAttribute('tabindex', isMatch ? '0' : '-1');
      });

      panels.forEach(function (panel) {
        var isMatch = panel.getAttribute('data-group-id') === nextId;
        panel.classList.remove('is-switching');
        if (isMatch) {
          panel.removeAttribute('hidden');
          panel.setAttribute('tabindex', '0');
          activePanelEl = panel;
          var img = panel.querySelector('.ntuni-ci__img');
          if (img && img.loading === 'lazy') {
            img.loading = 'eager';
          }
        } else {
          panel.setAttribute('hidden', '');
          panel.setAttribute('tabindex', '-1');
        }
      });

      if (animTimer) {
        global.clearTimeout(animTimer);
        animTimer = 0;
      }

      if (animate && activePanelEl && !prefersReducedMotion()) {
        // Trigger clean transition on latest target only
        void activePanelEl.offsetWidth;
        activePanelEl.classList.add('is-switching');
        animTimer = global.setTimeout(function () {
          if (activePanelEl.isConnected) {
            activePanelEl.classList.remove('is-switching');
          }
          animTimer = 0;
        }, 220);
      }
    }

    function activateGroup(nextId, animate) {
      if (!nextId || nextId === activeId) return;
      var exists = tabs.some(function (t) {
        return t.getAttribute('data-group-id') === nextId;
      });
      if (!exists) return;

      activeId = nextId;
      applyState(activeId, animate);
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        var id = tab.getAttribute('data-group-id');
        activateGroup(id, true);
      });

      tab.addEventListener('keydown', function (e) {
        var targetIdx = -1;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          targetIdx = (idx + 1) % tabs.length;
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          targetIdx = (idx - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          e.preventDefault();
          targetIdx = 0;
        } else if (e.key === 'End') {
          e.preventDefault();
          targetIdx = tabs.length - 1;
        } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          activateGroup(tab.getAttribute('data-group-id'), true);
          return;
        }

        if (targetIdx >= 0) {
          var nextTab = tabs[targetIdx];
          syncRovingTabindex(nextTab);
          nextTab.focus({ preventScroll: true });
        }
      });
    });

    tablist.addEventListener('focusout', function (e) {
      if (e.relatedTarget && tablist.contains(e.relatedTarget)) return;
      tabs.forEach(function (tab) {
        tab.setAttribute(
          'tabindex',
          tab.getAttribute('data-group-id') === activeId ? '0' : '-1'
        );
      });
    });

    bindImageFallbacks(sectionEl);
    applyState(activeId, false);
    scheduleIdlePreload(sectionEl, cfg);
  }

  global.InteractiveCurriculumIndex = {
    render: renderInteractiveCurriculumIndex,
    init: initInteractiveCurriculumIndex
  };
})(typeof window !== 'undefined' ? window : this);
