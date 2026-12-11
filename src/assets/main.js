// Writings topic filter
(function () {
  var chips = document.querySelectorAll('.chip[data-filter]');
  var cards = document.querySelectorAll('#cards .card');
  var empty = document.getElementById('emptyNote');
  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = filter === 'all' || (card.getAttribute('data-topics') || '').split(' ').indexOf(filter) !== -1;
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    if (empty) empty.style.display = shown === 0 ? 'block' : 'none';
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { apply(chip.getAttribute('data-filter')); });
  });
  document.querySelectorAll('[data-topic-link]').forEach(function (link) {
    link.addEventListener('click', function () { apply(link.getAttribute('data-topic-link')); });
  });
})();

// Light / dark mode toggle (default: system preference; choice remembered)
(function () {
  var btn = document.getElementById('themeToggle');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function current() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function sync() { if (btn) btn.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false'); }
  sync();
  if (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('onuronon-theme', next); } catch (e) {}
      sync();
    });
  }
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function (e) {
      var saved = null;
      try { saved = localStorage.getItem('onuronon-theme'); } catch (err) {}
      if (saved !== 'light' && saved !== 'dark') {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        sync();
      }
    });
  }
})();

// Join form (Netlify Forms) — submit without leaving the page
(function () {
  var form = document.getElementById('joinForm');
  if (!form) return;
  var status = document.getElementById('joinStatus');
  var btn = form.querySelector('button[type="submit"]');
  function show(msg, ok) {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form-status ' + (ok ? 'success' : 'error');
    status.hidden = false;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new URLSearchParams(new FormData(form)).toString();
    if (btn) { btn.disabled = true; btn.textContent = 'পাঠানো হচ্ছে…'; }
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: data
    }).then(function (res) {
      if (!res.ok) throw new Error('submit failed');
      form.reset();
      show('ধন্যবাদ! আপনার তথ্য আমাদের কাছে পৌঁছেছে।', true);
    }).catch(function () {
      show('দুঃখিত, তথ্য পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন, অথবা onuronondu.bd@gmail.com-এ ইমেইল করুন।', false);
    }).finally(function () {
      if (btn) { btn.disabled = false; btn.textContent = 'জমা দিন'; }
    });
  });
})();
