document.addEventListener('DOMContentLoaded', function () {

  /* Мобильное меню */
  var navToggle = document.querySelector('.nav-toggle');
  var mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('is-open');
      mainNav.classList.toggle('is-open');
      document.body.style.overflow = mainNav.classList.contains('is-open') ? 'hidden' : '';
    });
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navToggle.classList.remove('is-open');
        mainNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Модалка бронирования стола */
  var openers = document.querySelectorAll('[data-open-booking]');
  var overlay = document.getElementById('booking-modal');
  if (overlay) {
    var closeBtn = overlay.querySelector('.modal-close');
    openers.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });
    function closeModal() {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* Табы галереи */
  var galleryTabs = document.querySelectorAll('[data-gallery-tab]');
  if (galleryTabs.length) {
    galleryTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        galleryTabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        var key = tab.getAttribute('data-gallery-tab');
        document.querySelectorAll('[data-gallery-panel]').forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-gallery-panel') !== key;
        });
      });
    });
  }

  /* Табы категорий меню — прокрутка к разделу */
  var tabs = document.querySelectorAll('.menu-tab[data-target]');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        var target = document.querySelector(tab.getAttribute('data-target'));
        if (target) {
          var y = target.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });
  }

  /* Отправка форм — без бэкенда, просто показываем сообщение об успехе.
     Чтобы форма реально отправляла заявки, нужно подключить сервер/сервис рассылки. */
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      if (msg) {
        msg.classList.add('is-visible');
        msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      setTimeout(function () {
        var overlayModal = form.closest('.modal-overlay');
        if (overlayModal) {
          overlayModal.classList.remove('is-open');
          document.body.style.overflow = '';
          if (msg) msg.classList.remove('is-visible');
        }
      }, 2600);
    });
  });

  /* Подсветка активного пункта навигации по имени файла */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .footer-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* Год в подвале */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});
