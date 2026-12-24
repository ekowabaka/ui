/* Fahodzi UI Static Documentation Runtime */
(function () {
  'use strict';

  var DOCS_SEARCH_INDEX = [
  {
    "url": "index.html",
    "title": "Fahodzi UI",
    "category": "Overview",
    "summary": "A lightweight, framework-agnostic UI library combining modular SCSS styles and 28 Shadow-DOM Web Components for fast, accessible web interfaces.",
    "tags": "index install quick start npm composer cdn initialization fzui.initialize bundles overview @ekowabaka/ui v0.2.0 28 Custom Elements 24 CSS Bundles MIT License"
  },
  {
    "url": "architecture.html",
    "title": "Architecture & Component Relations",
    "category": "Overview",
    "summary": "Understand how Fahodzi UI layers design tokens, CSS utilities, Shadow-DOM Web Components, form-associated controls, and programmatic overlay helpers into one coherent system.",
    "tags": "architecture architecture diagram relationships composition z-index stack layers mini app workspace 4-Layer Stack Composition Maps Live Mini-App"
  },
  {
    "url": "foundations.html",
    "title": "Design Foundations",
    "category": "Overview",
    "summary": "Shared visual tokens from sass/_colors.scss, _sizes.scss, _modifiers.scss, and _typography.scss that power consistent modifiers across every fzui component.",
    "tags": "foundations colors palette gray typography font size corner radius layer elevation shadow modifier syntax css variables sass/_colors.scss sass/_sizes.scss sass/_modifiers.scss sass/_typography.scss dist/css/core.css"
  },
  {
    "url": "layout-utilities.html",
    "title": "Layout Utilities",
    "category": "Overview",
    "summary": "Lightweight pure-CSS primitives for horizontal/vertical dividers, flex stacks/toolbars with spacers, and responsive auto-fit or explicit grids.",
    "tags": "layout-utilities divider stack grid toolbar spacer cols col-span layout utilities flex responsive .fz-divider .fz-stack .fz-grid dist/css/layout.css"
  },
  {
    "url": "app-frame.html",
    "title": "App Frame & Sidebar",
    "category": "Shell & Navigation",
    "summary": "A responsive application shell (<fz-app-frame>) paired with a themable, nestable navigation sidebar (<fz-sidebar> and <fz-sidebar-item>).",
    "tags": "app-frame app frame sidebar sidebar-item layout shell drawer mobile responsive navigation subitems nested <fz-app-frame> <fz-sidebar> <fz-sidebar-item> dist/css/sidebar.css"
  },
  {
    "url": "breadcrumbs.html",
    "title": "Breadcrumbs",
    "category": "Shell & Navigation",
    "summary": "Semantic navigation trails with preset or custom separators, plain/bar/pills variants, icon slots, pure-CSS support, and automatic current-page marking.",
    "tags": "breadcrumbs breadcrumb breadcrumb-item separator chevron slash arrow dot bar pills href current <fz-breadcrumb> <fz-breadcrumb-item> .fz-breadcrumb dist/css/breadcrumbs.css"
  },
  {
    "url": "tabs.html",
    "title": "Tabs",
    "category": "Shell & Navigation",
    "summary": "WAI-ARIA tab containers supporting boxed (default), pills, and vertical layouts with roving tabindex, automatic/manual keyboard activation, icons, badges, closable tabs, and cancelable switch events.",
    "tags": "tabs tabs tab tab-panel boxed pills vertical stretch manual automatic closable badge before-tab-change tab-change tab-close <fz-tabs> <fz-tab> <fz-tab-panel> .fz-tabs dist/css/tabs.css"
  },
  {
    "url": "pagination.html",
    "title": "Pagination",
    "category": "Shell & Navigation",
    "summary": "Accessible page navigation with smart ellipsis truncation, item-range summary, page-size selector, joined/pills/minimal visual variants, and cancelable page-change events.",
    "tags": "pagination pagination page total-items page-size page-sizes siblings boundaries compact joined pills minimal page-change <fz-pagination> .fz-pagination dist/css/pagination.css"
  },
  {
    "url": "dropdown-menu.html",
    "title": "Dropdown & Menu",
    "category": "Shell & Navigation",
    "summary": "Contextual popup triggers (<fz-dropdown>) composed with action menus (<fz-menu>, <fz-menu-item>, and <fz-menu-separator>).",
    "tags": "dropdown-menu dropdown menu menu-item menu-separator dropup right no-arrow caret open close toggle <fz-dropdown> <fz-menu> <fz-menu-item> <fz-menu-separator> dist/css/dropdowns.css dist/css/menus.css"
  },
  {
    "url": "buttons.html",
    "title": "Buttons",
    "category": "Actions & Forms",
    "summary": "Pure-CSS styled buttons and button groups supporting all 26 palette colors, outline mode, 5 sizes, 2 elevation layers, and automatic submit button integration.",
    "tags": "buttons button buttons button-group outline colors sizes mini small normal large mega layer submit button .button .button-group dist/css/buttons.css"
  },
  {
    "url": "forms.html",
    "title": "Forms",
    "category": "Actions & Forms",
    "summary": "Pure-CSS form layouts (standard stacked and 30/70 horizontal .form-grid) with size modifiers, fieldsets, inline rows, and validation state classes shared by custom form-associated Web Components.",
    "tags": "forms form form-grid form-element form-error form-warning form-success fieldset legend elements-inline check-group input-wrapper submit form / .form .form-grid .form-element dist/css/forms.css"
  },
  {
    "url": "switch.html",
    "title": "Switch",
    "category": "Actions & Forms",
    "summary": "A form-associated, accessible toggle switch (role=\"switch\") supporting loading spinners, readonly/disabled states, inline track labels, sizes, corners, layers, and colors.",
    "tags": "switch switch toggle checked disabled readonly required loading on-label off-label label-left form <fz-switch> formAssociated .fz-switch dist/css/switches.css"
  },
  {
    "url": "combobox.html",
    "title": "Combobox",
    "category": "Actions & Forms",
    "summary": "A form-associated searchable select supporting declarative <option>/<optgroup> markup, single or multi-select chips, clearable button, keyboard navigation, and dynamic JS .options binding.",
    "tags": "combobox combobox select searchable autocomplete multiple chips optgroup clearable keyboard listbox <fz-combobox> formAssociated dist/css/comboboxes.css"
  },
  {
    "url": "file-upload.html",
    "title": "File Upload",
    "category": "Actions & Forms",
    "summary": "A form-associated drag-and-drop file uploader with MIME/extension validation, max-size and max-files limits, automatic image thumbnails, compact layout, and event hooks.",
    "tags": "file-upload file upload dropzone drag drop accept max-size max-files multiple compact thumbnail file-add file-remove file-error <fz-file-upload> formAssociated .fz-file-upload dist/css/file-upload.css"
  },
  {
    "url": "cards.html",
    "title": "Cards",
    "category": "Content & Data Display",
    "summary": "Flexible content containers supporting auto-contrasting palette colors, 4 elevation layers, 4 corner radii, and padded or flush image layouts on any side.",
    "tags": "cards card cards image-position flush padded title layer corner color luminance <fz-card> .fz-card dist/css/cards.css"
  },
  {
    "url": "tables.html",
    "title": "Tables",
    "category": "Content & Data Display",
    "summary": "Pure-CSS data tables with solid row dividers, sparse dotted column guides, rounded corner clipping, striping, hover states, 5 sizes, 4 elevation layers, and 26 color themes.",
    "tags": "tables table fz-table striped hover sharp subtle curved colors sizes layer caption .fz-table dist/css/tables.css"
  },
  {
    "url": "avatars.html",
    "title": "Avatars",
    "category": "Content & Data Display",
    "summary": "Displays circular user profile images paired with name and optional subname in 5 responsive layout sizes from compact inline rows (mini, small) to stacked profile headers (large, mega).",
    "tags": "avatars avatar profile image name subname mini small normal default large mega slot <fz-avatar> Shadow DOM only"
  },
  {
    "url": "badges.html",
    "title": "Badges",
    "category": "Content & Data Display",
    "summary": "Compact status labels, numeric counters with max capping, pulsing status dots, dismissible chips, and anchored overlays for buttons and avatars.",
    "tags": "badges badge chip counter dot pulse overlay anchor closable dismiss soft outline hide-zero max <fz-badge> .fz-badge .fz-badge-anchor dist/css/badges.css"
  },
  {
    "url": "callouts.html",
    "title": "Callouts & Notifications",
    "category": "Overlays & Feedback",
    "summary": "Semantic alert banners (<fz-callout> and its subclass <fz-notification>) plus the programmatic toast manager fzui.notify().",
    "tags": "callouts callout notification notify toast alert error warning success info danger neutral closable dismiss filled no-icon <fz-callout> <fz-notification> fzui.notify() .fz-callout dist/css/callouts.css"
  },
  {
    "url": "dialogs.html",
    "title": "Dialogs",
    "category": "Overlays & Feedback",
    "summary": "Accessible modal and non-modal dialogs built on the native <dialog> element, featuring top-layer focus trapping, scroll lock, <form method=\"dialog\">, declarative close triggers, and Promise-based fzui.dialog() helpers.",
    "tags": "dialogs dialog modal alert confirm non-modal persistent static form method dialog data-dialog-close before-close cancel close <fz-dialog> fzui.dialog() dialog.alert / .confirm .fz-dialog dist/css/dialogs.css"
  },
  {
    "url": "drawers.html",
    "title": "Drawers",
    "category": "Overlays & Feedback",
    "summary": "Edge-anchored slide-over sheets (right, left, top, bottom) built on native <dialog>, mirroring <fz-dialog>’s lifecycle, scroll lock, and event API.",
    "tags": "drawers drawer sheet slide-over right left top bottom placement persistent non-modal data-drawer-close <fz-drawer> dialog.fz-drawer dist/css/drawers.css"
  },
  {
    "url": "tooltips.html",
    "title": "Tooltips",
    "category": "Overlays & Feedback",
    "summary": "Accessible hover, focus, or click micro-hints (role=\"tooltip\") with directional placement, optional arrows, light/dark themes, rich content slots, and a zero-JS pure-CSS variant.",
    "tags": "tooltips tooltip hover focus click placement top bottom left right arrow light color delay no-arrow <fz-tooltip> .fz-tooltip dist/css/tooltips.css"
  },
  {
    "url": "popovers.html",
    "title": "Popovers",
    "category": "Overlays & Feedback",
    "summary": "Rich interactive anchored overlays (role=\"dialog\") with 8 placements, header/title/close button/footer slots, Escape focus restoration, and declarative [data-popover-close] triggers.",
    "tags": "popovers popover overlay anchored dialog placement bottom-start top-end closable heading data-popover-close <fz-popover> .fz-popover dist/css/popovers.css"
  },
  {
    "url": "spinners.html",
    "title": "Spinners",
    "category": "Loading States",
    "summary": "Accessible indeterminate loading indicators with ring, dots, and bars variants, 5 sizes, speed controls, inline or stacked labels, and currentColor inheritance for buttons.",
    "tags": "spinners spinner loading ring dots bars slow fast current stacked label <fz-spinner> .fz-spinner dist/css/spinners.css"
  },
  {
    "url": "progress.html",
    "title": "Progress",
    "category": "Loading States",
    "summary": "Determinate and indeterminate progress bars (role=\"progressbar\") with buffer tracks, striped/animated styles, header or inside value labels, custom value-text, and semantic classifications.",
    "tags": "progress progress bar progressbar value buffer indeterminate striped animated show-value value-position value-text <fz-progress> .fz-progress dist/css/progress.css"
  },
  {
    "url": "skeletons.html",
    "title": "Skeletons",
    "category": "Loading States",
    "summary": "Animated loading placeholders (text, rect, circle/avatar, button) that also work in wrapper mode to toggle between placeholder bones and real content.",
    "tags": "skeletons skeleton placeholder shimmer pulse static loading lines avatar rect button dark wrapper <fz-skeleton> .fz-skeleton dist/css/skeletons.css"
  },
  {
    "url": "reference.html",
    "title": "Master Reference Index",
    "category": "Reference",
    "summary": "One-page index of all 28 registered custom elements, all 24 modular CSS bundles, JS root exports vs module-only exports, CSS variable prefixes, and custom events.",
    "tags": "reference reference index master table custom elements css bundles exports events prefix white 28 Custom Elements 24 CSS Bundles 2 Programmatic Helpers"
  },
  {
    "url": "llms.html",
    "title": "LLM / AI-Friendly Docs",
    "category": "Reference",
    "summary": "Token-efficient Markdown docs, a standard llms.txt index, a single-file llms-full.txt reference, and a machine-readable llms-api.json catalog for AI coding assistants, agents, and IDE tools.",
    "tags": "llms llms llm ai agent markdown json llms.txt llms-full.txt llms-api.json prompt cursor claude gemini chatgpt llms.txt llms-full.txt llms-api.json 27 Markdown files"
  }
];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightHtml(src) {
    var out = '';
    var i = 0;
    var len = src.length;
    while (i < len) {
      if (src.slice(i, i + 4) === '<!--') {
        var endC = src.indexOf('-->', i + 4);
        var chunk = endC === -1 ? src.slice(i) : src.slice(i, endC + 3);
        out += '<span class="tok-comment">' + escapeHtml(chunk) + '</span>';
        i += chunk.length;
        continue;
      }
      if (src[i] === '<') {
        var endT = -1;
        var quote = '';
        for (var j = i + 1; j < len; j++) {
          var ch = src[j];
          if (quote) {
            if (ch === quote) quote = '';
          } else if (ch === '"' || ch === "'") {
            quote = ch;
          } else if (ch === '>') {
            endT = j;
            break;
          }
        }
        if (endT !== -1) {
          var tag = src.slice(i, endT + 1);
          out += highlightTag(tag);
          i = endT + 1;
          continue;
        }
      }
      var nextLt = src.indexOf('<', i);
      var text = nextLt === -1 ? src.slice(i) : src.slice(i, nextLt);
      out += escapeHtml(text);
      i += text.length;
    }
    return out;
  }

  function highlightTag(tag) {
    var m = tag.match(/^(<\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?>)$/);
    if (!m) return escapeHtml(tag);
    var open = escapeHtml(m[1]);
    var name = '<span class="tok-tag">' + escapeHtml(m[2]) + '</span>';
    var rest = m[3];
    var close = escapeHtml(m[4]);
    var restOut = '';
    var re = /(\s+)([@:a-zA-Z0-9_\-]+)(?:(=)("[^"]*"|'[^']*'|[^\s"'>]+))?/g;
    var last = 0;
    var match;
    while ((match = re.exec(rest)) !== null) {
      if (match.index > last) restOut += escapeHtml(rest.slice(last, match.index));
      restOut += match[1] + '<span class="tok-attr">' + escapeHtml(match[2]) + '</span>';
      if (match[3]) {
        restOut += '=' + '<span class="tok-str">' + escapeHtml(match[4]) + '</span>';
      }
      last = match.index + match[0].length;
    }
    if (last < rest.length) restOut += escapeHtml(rest.slice(last));
    return open + name + restOut + close;
  }

  function highlightJs(src) {
    var pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|import|export|from|if|else|for|of|in|new|async|await|true|false|null|undefined|try|catch|class|extends)\b|\b\d+(?:\.\d+)?\b)/g;
    var out = '';
    var last = 0;
    var m;
    while ((m = pattern.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      var tok = m[0];
      if (tok.startsWith('//') || tok.startsWith('/*')) {
        out += '<span class="tok-comment">' + escapeHtml(tok) + '</span>';
      } else if (tok.startsWith("'") || tok.startsWith('"') || tok.startsWith('`')) {
        out += '<span class="tok-str">' + escapeHtml(tok) + '</span>';
      } else if (/^\d/.test(tok)) {
        out += '<span class="tok-num">' + escapeHtml(tok) + '</span>';
      } else {
        out += '<span class="tok-kw">' + escapeHtml(tok) + '</span>';
      }
      last = m.index + tok.length;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function highlightCss(src) {
    var pattern = /(\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|--[a-zA-Z0-9-]+|@[a-zA-Z-]+|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|dvh|%|ms|s)?\b)/g;
    var out = '';
    var last = 0;
    var m;
    while ((m = pattern.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      var tok = m[0];
      if (tok.startsWith('/*')) {
        out += '<span class="tok-comment">' + escapeHtml(tok) + '</span>';
      } else if (tok.startsWith("'") || tok.startsWith('"')) {
        out += '<span class="tok-str">' + escapeHtml(tok) + '</span>';
      } else if (tok.startsWith('--')) {
        out += '<span class="tok-attr">' + escapeHtml(tok) + '</span>';
      } else if (tok.startsWith('@')) {
        out += '<span class="tok-kw">' + escapeHtml(tok) + '</span>';
      } else {
        out += '<span class="tok-num">' + escapeHtml(tok) + '</span>';
      }
      last = m.index + tok.length;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function applySyntaxHighlighting() {
    document.querySelectorAll('pre code[class*="language-"]').forEach(function (el) {
      var raw = el.textContent || '';
      if (el.classList.contains('language-html')) {
        el.innerHTML = highlightHtml(raw);
      } else if (el.classList.contains('language-js')) {
        el.innerHTML = highlightJs(raw);
      } else if (el.classList.contains('language-css') || el.classList.contains('language-scss')) {
        el.innerHTML = highlightCss(raw);
      }
    });
  }

  function initCopyButtons() {
    document.querySelectorAll('.doc-copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wrap = btn.closest('.doc-code-wrap');
        var code = wrap ? wrap.querySelector('code') : null;
        if (!code) return;
        var text = code.textContent || '';
        function done() {
          btn.textContent = 'Copied!';
          btn.classList.add('is-copied');
          setTimeout(function () {
            btn.textContent = 'Copy';
            btn.classList.remove('is-copied');
          }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
        function fallbackCopy() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  function initSidebar() {
    var btn = document.getElementById('doc-menu-btn');
    var sidebar = document.getElementById('doc-sidebar');
    var backdrop = document.getElementById('doc-sidebar-backdrop');
    if (!btn || !sidebar || !backdrop) return;

    function setOpen(open) {
      sidebar.classList.toggle('is-open', open);
      backdrop.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () {
      setOpen(!sidebar.classList.contains('is-open'));
    });
    backdrop.addEventListener('click', function () {
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function initSearch() {
    var input = document.getElementById('doc-search-input');
    var resultsEl = document.getElementById('doc-search-results');
    if (!input || !resultsEl) return;

    var selectedIndex = -1;
    var currentMatches = [];

    function render(matches) {
      currentMatches = matches;
      selectedIndex = matches.length ? 0 : -1;
      if (!matches.length) {
        resultsEl.innerHTML = '<div class="doc-search-empty">No matching documentation pages.</div>';
        resultsEl.hidden = false;
        return;
      }
      resultsEl.innerHTML = matches
        .map(function (item, idx) {
          return (
            '<a class="doc-search-item' + (idx === 0 ? ' is-selected' : '') + '" role="option" href="' + escapeHtml(item.url) + '" data-idx="' + idx + '">' +
            '<div class="doc-search-item-head">' +
            '<span class="doc-search-item-title">' + escapeHtml(item.title) + '</span>' +
            '<span class="doc-search-item-cat">' + escapeHtml(item.category) + '</span>' +
            '</div>' +
            '<div class="doc-search-item-desc">' + escapeHtml(item.summary) + '</div>' +
            '</a>'
          );
        })
        .join('');
      resultsEl.hidden = false;
    }

    function updateSelected() {
      resultsEl.querySelectorAll('.doc-search-item').forEach(function (el, idx) {
        el.classList.toggle('is-selected', idx === selectedIndex);
        if (idx === selectedIndex) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function runSearch() {
      var q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.hidden = true;
        currentMatches = [];
        return;
      }
      var terms = q.split(/\s+/);
      var scored = DOCS_SEARCH_INDEX.map(function (entry) {
        var hay = (entry.title + ' ' + entry.category + ' ' + entry.tags + ' ' + entry.summary).toLowerCase();
        var matchAll = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        if (!matchAll) return null;
        var score = 0;
        if (entry.title.toLowerCase().indexOf(q) !== -1) score += 10;
        if (entry.tags.toLowerCase().indexOf(q) !== -1) score += 5;
        if (entry.title.toLowerCase().startsWith(q)) score += 6;
        return { entry: entry, score: score };
      })
        .filter(Boolean)
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 10)
        .map(function (x) { return x.entry; });
      render(scored);
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', function () {
      if (input.value.trim()) runSearch();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        resultsEl.hidden = true;
        input.blur();
      } else if (e.key === 'ArrowDown' && currentMatches.length) {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % currentMatches.length;
        updateSelected();
      } else if (e.key === 'ArrowUp' && currentMatches.length) {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + currentMatches.length) % currentMatches.length;
        updateSelected();
      } else if (e.key === 'Enter' && selectedIndex >= 0 && currentMatches[selectedIndex]) {
        e.preventDefault();
        window.location.href = currentMatches[selectedIndex].url;
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.doc-search-wrap')) {
        resultsEl.hidden = true;
      }
    });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  function initTocScrollSpy() {
    var links = Array.from(document.querySelectorAll('.doc-toc-link'));
    if (!links.length || typeof IntersectionObserver === 'undefined') return;
    var map = new Map();
    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) map.set(sec, link);
    });
    if (!map.size) return;

    function setActive(link) {
      links.forEach(function (l) { l.classList.remove('is-active'); });
      if (link) link.classList.add('is-active');
    }

    var obs = new IntersectionObserver(
      function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (visible.length) {
          visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
          setActive(map.get(visible[0].target));
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    );
    map.forEach(function (_, sec) { obs.observe(sec); });
    setActive(links[0]);
  }

  function init() {
    applySyntaxHighlighting();
    initCopyButtons();
    initSidebar();
    initSearch();
    initTocScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
