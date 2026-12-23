/* XinCarve site logic — reads window.SITE_DATA from data.js */
(function () {
  'use strict';
  var D = window.SITE_DATA;
  var cfg = D.config;
  var products = D.products;
  var categories = D.categories;
  var base = D.imageBase;

  var LABELS = {
    model: 'Model', dimension: 'Dimension (mm)', weight: 'Net Weight', pressure: 'Pressure',
    blows: 'Blows / min', air: 'Air Consumption', item: 'Item', value: 'Specification',
    type: 'Type', jaw: 'Jaw Opening', load: 'Load', holes: 'Fork Holes', capacity: 'Capacity',
    fork: 'Fork Slot', steel: 'Steel Thickness', wheels: 'Wheels', slot: 'Slot (mm)', size: 'Size'
  };

  var waLink = 'https://wa.me/' + cfg.whatsapp + '?text=' +
    encodeURIComponent("Hello XinCarve, I'm interested in your stone tools. Please send me more information.");

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* ---------- Static bindings ---------- */
  $('heroVisual').innerHTML = '<div class="hero-photo"><img src="' + base + 'pneumatic-hammer-A1.webp" alt="XinCarve pneumatic hammer"><span>PNEUMATIC HAMMER · SERIES 01</span></div>';
  $('aboutVisual').innerHTML = '<svg viewBox="0 0 400 320" aria-hidden="true"><circle cx="200" cy="160" r="120" fill="rgba(255,255,255,.08)"/><path d="M90 235L310 85M160 70l170 130-45 59L115 129z" fill="none" stroke="#f59e0b" stroke-width="16" stroke-linecap="round"/><text x="200" y="285" text-anchor="middle" fill="#ffd479" font-size="22" font-weight="800" letter-spacing="4">XINCARVE</text></svg>';
  $('brandStory').textContent = D.brand.story;
  $('contactEmail').innerHTML = '<a href="mailto:' + cfg.email + '">' + cfg.email + '</a>';
  $('contactWa').textContent = cfg.whatsappDisplay;
  $('contactAddr').textContent = cfg.address;
  $('footerContact').innerHTML = 'Email: ' + cfg.email + '<br>WhatsApp: ' + cfg.whatsappDisplay;
  $('footerOrigin').textContent = D.brand.origin;
  $('year').textContent = new Date().getFullYear();

  ['ctaWhatsapp', 'sideWhatsapp', 'footerWa', 'waFloat'].forEach(function (id) {
    var el = $(id); if (el) { el.href = waLink; if (id === 'waFloat') el.target = '_blank'; }
  });
  // 二维码与社交媒体
  if ($('qrWhatsapp') && cfg.whatsappQr) $('qrWhatsapp').src = cfg.whatsappQr;
  if ($('qrInstagram') && cfg.instagramQr) $('qrInstagram').src = cfg.instagramQr;
  [['linkYoutube', 'footerYoutube', cfg.youtube], ['linkInstagram', 'footerInstagram', cfg.instagram]].forEach(function (tuple) {
    tuple.slice(0, 2).forEach(function (id) {
      var el = $(id);
      if (el && tuple[2]) { el.href = tuple[2]; el.style.display = ''; }
      else if (el) { el.style.display = 'none'; }
    });
  });
  if (cfg.isDemo === false) { var dn = $('demoNotice'); if (dn) dn.style.display = 'none'; }

  /* ---------- Product rendering ---------- */
  var activeCat = 'all';

  function cardHtml(p) {
    var cat = categories.filter(function (c) { return c.id === p.category; })[0];
    return '<article class="product-card" data-cat="' + p.category + '">' +
      '<div class="product-thumb"><span class="tag">SERIES ' + p.series + '</span>' +
      '<img src="' + base + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
      '<div class="product-body"><h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p>' +
      '<div class="product-meta"><span>' + esc(cat ? cat.name : '') + '</span><span><b>' + p.specs.length + '</b> specs</span></div>' +
      '<div class="product-actions"><button class="btn btn-dark btn-sm" onclick="window.XCOpenModal(\'' + p.id + '\')">View Details</button>' +
      '<button class="btn btn-primary btn-sm" onclick="window.XCQuote(\'' + p.id + '\')">Get Quote</button></div></div></article>';
  }

  function renderProducts() {
    var list = products.filter(function (p) { return activeCat === 'all' || p.category === activeCat; });
    $('productGrid').innerHTML = list.map(cardHtml).join('');
  }

  var filterHtml = '<button data-cat="all" class="active">All Products</button>' +
    categories.map(function (c) { return '<button data-cat="' + c.id + '">' + esc(c.name) + '</button>'; }).join('');
  $('filterBar').innerHTML = filterHtml;
  $('filterBar').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    activeCat = b.dataset.cat;
    Array.prototype.forEach.call($('filterBar').children, function (x) { x.classList.toggle('active', x === b); });
    renderProducts();
  });
  $('productSelect').innerHTML += products.map(function (p) {
    return '<option value="' + esc(p.name) + '">' + esc(p.name) + '</option>';
  }).join('');
  renderProducts();

  /* ---------- Modal ---------- */
  function specTable(specs) {
    var keys = [];
    specs.forEach(function (s) { Object.keys(s).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var h = '<table class="spec-table"><thead><tr>' + keys.map(function (k) {
      return '<th style="text-align:left;padding:10px 14px;border-bottom:2px solid var(--navy);color:var(--navy);font-size:13px">' + (LABELS[k] || k) + '</th>';
    }).join('') + '</tr></thead><tbody>';
    specs.forEach(function (s) {
      h += '<tr>' + keys.map(function (k) { return '<td>' + esc(s[k] || '—') + '</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table>';
  }

  window.XCOpenModal = function (id) {
    var p = products.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var thumbs = p.images.map(function (im, i) {
      return '<img src="' + base + im + '" class="' + (i === 0 ? 'active' : '') + '" alt="view">';
    }).join('');
    var notes = p.notes ? '<ul style="margin:0 0 22px;padding-left:18px;color:var(--muted);font-size:13.5px">' +
      p.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '';
    // 视频区：有素材显示播放器，缺素材显示占位
    var videoHtml = '';
    if (p.video) {
      videoHtml = '<div class="modal-video-wrap">' +
        '<div class="video-label"><span class="play-ico">▶</span> Usage Video <span class="video-hint">— Watch it in action</span></div>' +
        '<video class="modal-video" controls playsinline preload="metadata" ' +
        'poster="' + (p.videoPoster ? p.videoPoster : '') + '" src="' + p.video + '"></video></div>';
    } else {
      videoHtml = '<div class="modal-video-empty">' +
        '<div class="empty-ico">▶</div><div>Usage video coming soon</div>' +
        '<span>Video material for this series is being prepared.</span></div>';
    }
    $('modalBody').innerHTML =
      '<h2>' + esc(p.name) + ' <span style="font-size:13px;color:var(--muted);font-weight:600">· Series ' + p.series + '</span></h2>' +
      '<p class="modal-desc">' + esc(p.desc) + '</p>' +
      '<div class="modal-thumb"><img id="modalMainImg" src="' + base + p.images[0] + '" alt="' + esc(p.name) + '"></div>' +
      '<div class="thumb-strip">' + thumbs + '</div>' +
      videoHtml +
      '<h3 style="font-size:16px;color:var(--navy);margin-bottom:10px">Specifications</h3>' + specTable(p.specs) + notes +
      '<div class="modal-actions"><button class="btn btn-primary" onclick="window.XCQuote(\'' + p.id + '\')">Get a Quote</button>' +
      '<a class="btn btn-wa" href="' + waLink + '" target="_blank">Ask on WhatsApp</a></div>';
    Array.prototype.forEach.call(document.querySelectorAll('.thumb-strip img'), function (img) {
      img.addEventListener('click', function () {
        $('modalMainImg').src = img.src;
        Array.prototype.forEach.call(document.querySelectorAll('.thumb-strip img'), function (x) { x.classList.remove('active'); });
        img.classList.add('active');
      });
    });
    $('modalOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  };
  function closeModal() {
    var v = document.querySelector('.modal-video');
    if (v) { try { v.pause(); v.currentTime = 0; } catch (e) {} }
    $('modalOverlay').classList.remove('show');
    document.body.style.overflow = '';
  }
  $('modalClose').addEventListener('click', closeModal);
  $('modalOverlay').addEventListener('click', function (e) { if (e.target === $('modalOverlay')) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  window.XCQuote = function (id) {
    var p = products.filter(function (x) { return x.id === id; })[0];
    closeModal();
    if (p) {
      $('productSelect').value = p.name;
      var msg = document.querySelector('[name="message"]');
      if (msg && !msg.value) msg.value = 'Hello, I would like a quote for ' + p.name + '. Please send specifications, price and lead time.';
    }
    $('contact').scrollIntoView({ behavior: 'smooth' });
  };

  /* ---------- Inquiry form ---------- */
  var form = $('inquiryForm');
  var subject = document.createElement('input'); subject.type = 'hidden'; subject.name = '_subject'; subject.value = 'New inquiry from XinCarve website'; form.appendChild(subject);
  var captcha = document.createElement('input'); captcha.type = 'hidden'; captcha.name = '_captcha'; captcha.value = 'false'; form.appendChild(captcha);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var status = $('formStatus');
    btn.textContent = 'Sending...'; btn.disabled = true;
    status.style.display = 'none';
    fetch(cfg.formEndpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      status.textContent = '✓ Thank you! Your inquiry has been sent. We will reply within one business day.';
      status.style.color = '#1da851';
      form.reset();
    }).catch(function () {
      status.innerHTML = 'Could not send automatically. Please email <b>' + cfg.email + '</b> or contact us on WhatsApp.';
      status.style.color = '#a8071a';
    }).finally(function () {
      btn.textContent = 'Send Inquiry →'; btn.disabled = false;
      status.style.display = 'block';
    });
  });

  /* ---------- FAQ, mobile menu, reveal ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.faq-q'), function (q) {
    q.addEventListener('click', function () { q.parentNode.classList.toggle('open'); });
  });
  $('menuToggle').addEventListener('click', function () { $('mainNav').classList.toggle('open'); });
  Array.prototype.forEach.call(document.querySelectorAll('.main-nav a'), function (a) {
    a.addEventListener('click', function () { $('mainNav').classList.remove('open'); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
  }

  /* ---------- Deep link: #product/<id> opens the detail modal ---------- */
  function openFromHash() {
    if (location.hash.indexOf('#product/') !== 0) return;
    var pid = decodeURIComponent(location.hash.slice('#product/'.length));
    var found = products.filter(function (p) { return p.id === pid; })[0];
    if (found) window.XCOpenModal(pid);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
