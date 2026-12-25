/* Lapisan animasi GSAP + ScrollTrigger.
   Kalau pustakanya gagal dimuat, halaman tetap jalan seperti biasa.
   Dilewati untuk "kurangi gerakan" dan mode ringan (HP lemah). */
(function () {
  var gsap = window.gsap, ST = window.ScrollTrigger, root = document.documentElement;
  if (!gsap || !ST || root.classList.contains('lite')) return;
  gsap.registerPlugin(ST);

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {

    /* 1. Little moments: kamera mengejar guliran dengan halus, tidak patah per putaran roda */
    var fly = $('#moments');
    if (fly && fly._tick) {
      var cam = { p: 0 };
      gsap.to(cam, {
        p: 1, ease: 'none',
        scrollTrigger: { trigger: fly, start: 'top top', end: 'bottom bottom', scrub: 0.7 },
        onUpdate: function () { fly._p = cam.p; fly._tick(); }
      });
    }

    /* 2. Hero: kalimat dan tombol masuk bergantian setelah pembuka selesai */
    var masuk = function () {
      if (window.scrollY > 80) return;
      gsap.from(['.hero-actions .motto', '.hero-actions .btns'], {
        y: 34, autoAlpha: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out', delay: 0.35, clearProps: 'all'
      });
    };
    if (root.classList.contains('ready')) masuk();
    else {
      var mo = new MutationObserver(function () {
        if (root.classList.contains('ready')) { mo.disconnect(); masuk(); }
      });
      mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    }

    /* 3. Kunjungi: muncul berurutan saat digulir */
    var muncul = function (sel, pemicu, opsi) {
      var el = $$(sel);
      if (!el.length) return;
      var dasar = {
        y: 36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: pemicu || el[0], start: 'top 88%', once: true }
      };
      for (var k in opsi) dasar[k] = opsi[k];
      gsap.from(el, dasar);
    };
    muncul('.visit p.lead');
    muncul('.visit .facts > div', '.visit .facts');
    muncul('.visit .btns', '.visit .btns');
    muncul('#map', '#map', { y: 70, scale: 0.94, duration: 1.1 });

    /* 4. Menu: daftar harga mengalir masuk, saat pertama terlihat dan tiap ganti kategori */
    var barisMenu = function (panel) { return $$('.mi, .mr', panel); };
    var pertama = $('.chap:not([hidden])');
    if (pertama) muncul('.chap:not([hidden]) .mi, .chap:not([hidden]) .mr', pertama.querySelector('.mi, .mr'), { y: 22, stagger: 0.05 });
    var gantiKategori = function () {
      var panel = $('.chap:not([hidden])');
      if (!panel) return;
      var baris = barisMenu(panel);
      gsap.killTweensOf(baris);
      gsap.fromTo(baris, { y: 22, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.04, ease: 'power3.out', delay: 0.15, clearProps: 'transform,opacity,visibility'
      });
      requestAnimationFrame(function () { ST.refresh(); });
    };
    var tabs = $$('#rail [role=tab]');
    tabs.forEach(function (t) {
      t.addEventListener('click', gantiKategori);
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') requestAnimationFrame(gantiKategori);
      });
    });

    /* 5. Menu lipat di HP: tautan masuk satu per satu */
    var burger = $('#burger');
    var bukaMenu = function () {
      if (burger.getAttribute('aria-expanded') !== 'true') return;
      gsap.fromTo('#drawer a, #drawer small', { x: -40, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.25, clearProps: 'transform,opacity,visibility'
      });
    };
    if (burger) burger.addEventListener('click', bukaMenu);

    return function () {
      if (fly) delete fly._p;
      tabs.forEach(function (t) { t.removeEventListener('click', gantiKategori); });
      if (burger) burger.removeEventListener('click', bukaMenu);
    };
  });
})();
