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
