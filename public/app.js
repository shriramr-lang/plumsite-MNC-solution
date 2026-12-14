// Page behaviour. Plain script, loaded with defer. After editing run
// `npm run versions` (the URL carries ?v=<hash>).
(function () {
  window.dataLayer = window.dataLayer || [];
  var PAGE = document.documentElement.getAttribute('data-app') || 'mnc-solution';

  // CTA clicks: every action with data-cta (or data-country on the guide board) pushes
  //   { event: 'cta_click', page, detail: <placement> }
  // GTM needs a Custom Event trigger on `cta_click` with a GA4 event tag
  // passing `detail` before these show in GA4 (see references/04-analytics.md).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cta], .ibsb [data-country]');
    if (!a) return;
    var country = a.getAttribute('data-country');
    var data = { event: 'cta_click', page: PAGE, detail: country ? 'country-' + country : a.getAttribute('data-cta') };
    if (country) {
      data.cta_name = 'mnc_solution_banner';
      data.country = country;
      data.page_path = location.pathname;
    }
    window.dataLayer.push(data);
  });

  // FAQ opens, counted on the reader's click (Enter and Space on a summary
  // fire click too), not on 'toggle', which also fires for answers opened by default.
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('.faq__item > summary');
    if (!s || s.parentElement.open) return;
    var q = s.querySelector('.faq__q');
    window.dataLayer.push({ event: 'faq_open', page: PAGE, detail: q ? q.textContent : '' });
  });

  // Tabbed cards ([data-tabs]): click, or arrow keys / Home / End on a tab,
  // switch the panel and the note that goes with it (data-note).
  [].forEach.call(document.querySelectorAll('[data-tabs]'), function (root) {
    var tabs = [].slice.call(root.querySelectorAll('[role="tab"]'));
    var tablist = root.querySelector('[role="tablist"]');
    if (!tablist || !tabs.length) return;
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.classList.toggle('is-off', !on);
          panel.tabIndex = on ? 0 : -1;
        }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', t.id);
      }
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key;
        var n = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : null;
        if (n === null) return;
        e.preventDefault();
        select(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    select(tabs[0]);
    root.classList.add('gc-cl-ready');
    tablist.hidden = false;
  });

  // Benefits matrix (.gc-mx3[data-mx]): loops FY23 to FY26 while the chart
  // is on screen, holds on FY26, then winds back and plays again. Each
  // square's side follows the square root of its share (as the server draws
  // it), tweened between years; the labels count along. Pause stops the loop
  // (WCAG 2.2.2); a year button pauses on that year. With reduced motion it
  // does not start on its own, and Play steps through the years without
  // tweening. Without script the server's FY26 stays.
  [].forEach.call(document.querySelectorAll('.gc-mx3[data-mx]'), function (fig) {
    var D;
    try { D = JSON.parse(fig.getAttribute('data-mx')); } catch (e) { return; }
    var svg = fig.querySelector('.gc-mx3-panel');
    var gs = [].slice.call(fig.querySelectorAll('.gc-mx3-g'));
    var fy = fig.querySelector('.gc-mx3-fy');
    var steps = fig.querySelector('.gc-mx3-steps');
    if (!svg || gs.length !== D.shares.length || !steps) return;
    var btns = [].slice.call(steps.querySelectorAll('button[data-y]'));
    var play = steps.querySelector('.gc-mx3-play');
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var last = D.years.length - 1;
    var cur = D.shares.map(function (r) { return r[last]; });
    var year = last, raf = 0, timer = 0, token = 0;
    var want = !still, seen = !('IntersectionObserver' in window), running = false;
    var r1 = function (n) { return Math.round(n * 10) / 10; };

    function draw(vals) {
      vals.forEach(function (v, q) {
        var s = r1(Math.max(6, D.k * Math.sqrt(v)));
        var sx = q % 2 === 0 ? -1 : 1, sy = q < 2 ? -1 : 1;
        var cx = D.x + sx * s, cy = D.y + sy * s;
        var g = gs[q];
        var rect = g.querySelector('rect'), hook = g.querySelector('.gc-mx3-hook'), t = g.querySelector('.gc-mx3-v');
        rect.setAttribute('x', sx < 0 ? cx : D.x);
        rect.setAttribute('y', sy < 0 ? cy : D.y);
        rect.setAttribute('width', s);
        rect.setAttribute('height', s);
        hook.setAttribute('d', 'M' + r1(cx - sx * 7) + ' ' + r1(cy + sy * 4) + 'Q' + r1(cx + sx * 4) + ' ' + r1(cy + sy * 4) + ' ' + r1(cx + sx * 4) + ' ' + r1(cy - sy * 7));
        t.setAttribute('x', r1(cx + sx * 8));
        t.setAttribute('y', r1(sy < 0 ? cy - 9 : cy + 20));
        t.textContent = Math.round(v) + '%';
      });
    }
    function mark(i) {
      year = i;
      fy.textContent = D.years[i];
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      gs.forEach(function (g, q) {
        var tt = g.querySelector('title');
        if (tt) tt.textContent = D.names[q] + ': ' + D.reads[q].toLowerCase() + '. ' + D.shares[q][i] + '% in ' + D.years[i] + '.';
      });
    }
    function halt() { token++; cancelAnimationFrame(raf); clearTimeout(timer); running = false; }
    function go(i, ms, done) {
      var from = cur.slice(), to = D.shares.map(function (r) { return r[i]; });
      mark(i);
      if (still || !ms) { cur = to; draw(cur); if (done) done(); return; }
      var t0 = 0, my = token;
      function frame(t) {
        if (my !== token) return;
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / ms);
        var e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        cur = from.map(function (a, q) { return a + (to[q] - a) * e; });
        draw(cur);
        if (p < 1) raf = requestAnimationFrame(frame);
        else { cur = to; draw(cur); if (done) done(); }
      }
      raf = requestAnimationFrame(frame);
    }
    function loop(my) {
      var hold = year === last ? 2400 : year === 0 ? 1100 : 700;
      timer = setTimeout(function () {
        if (my !== token) return;
        var n = year === last ? 0 : year + 1;
        go(n, n === 0 ? 800 : 950, function () { if (my === token) loop(my); });
      }, hold);
    }
    function startLoop(rewind) {
      halt(); running = true;
      var my = token, i = rewind ? 0 : year;
      var settled = cur.every(function (v, q) { return v === D.shares[q][i]; });
      go(i, settled ? 0 : 600, function () { if (my === token) loop(my); });
    }
    function sync() {
      if (want && seen && !running) startLoop(false);
      else if ((!want || !seen) && running) { halt(); if (!want) go(year, 300); }
      if (play) {
        play.setAttribute('aria-label', want ? 'Pause the animation' : 'Play ' + D.years[0] + ' to ' + D.years[last] + ' on a loop');
        play.innerHTML = want
          ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z"/></svg>Pause'
          : '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5v9l8-4.5z"/></svg>Play';
      }
    }

    steps.hidden = false;
    btns.forEach(function (b, i) { b.addEventListener('click', function () { want = false; sync(); halt(); go(i, 650); }); });
    if (play) play.addEventListener('click', function () { want = !want; if (want && seen) startLoop(year === last); sync(); });
    if (want) go(0, 0); // start from FY23 (the chart is off screen at load)
    sync();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        seen = es.some(function (x) { return x.isIntersecting; });
        sync();
      }, { threshold: 0.35 }).observe(svg);
    }
  });
  // Country details: India beside one country picked from the menu. Without
  // script the menu stays hidden and all nine columns show (the table then
  // scrolls sideways, see app.css). Hidden cells stay in the HTML, so search
  // and AI crawlers still read every country.
  [].forEach.call(document.querySelectorAll('[data-adv-pick]'), function (pick) {
    var wrap = document.getElementById(pick.getAttribute('aria-controls'));
    if (!wrap) return;
    var cells = wrap.querySelectorAll('[data-col]');
    function show() {
      [].forEach.call(cells, function (c) {
        var k = c.getAttribute('data-col');
        c.hidden = k !== '0' && k !== pick.value;
      });
    }
    var probe = document.createElement('span');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none';
    pick.parentNode.appendChild(probe);
    function fit() {
      var picked = pick.options[pick.selectedIndex];
      var cs = getComputedStyle(pick);
      probe.style.font = cs.font;
      probe.textContent = picked ? picked.text : '';
      pick.style.width = (probe.offsetWidth + 20) + 'px';
    }
    pick.addEventListener('change', function () { show(); fit(); });
    show();
    wrap.classList.add('is-picked');
    var box = pick.closest('[data-adv-pick-wrap]');
    if (box) box.hidden = false;
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  });
})();
