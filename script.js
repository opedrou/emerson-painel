(function () {
  const turmaGroup  = document.getElementById('turma-filters');
  const formatGroup = document.getElementById('format-filters');
  const cards       = document.querySelectorAll('.project-card');
  const shownCount  = document.getElementById('shown-count');

  if (!turmaGroup || !formatGroup) return;

  let activeTurma  = 'all';
  let activeFormat = 'all';

  function applyFilters() {
    let visible = 0;
    cards.forEach(function (card) {
      const t = card.dataset.turma;
      const f = card.dataset.format;
      const show =
        (activeTurma  === 'all' || t === activeTurma) &&
        (activeFormat === 'all' || f === activeFormat);
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    if (shownCount) shownCount.textContent = visible;
  }

  turmaGroup.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    turmaGroup.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    activeTurma = btn.dataset.turma;
    applyFilters();
  });

  formatGroup.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    formatGroup.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    activeFormat = btn.dataset.format;
    applyFilters();
  });

  const loadMore = document.querySelector('.btn-load-more');
  if (loadMore) {
    loadMore.addEventListener('click', function () {
      loadMore.textContent = 'Todos os trabalhos foram carregados!';
      loadMore.disabled = true;
      loadMore.style.opacity = '.6';
      loadMore.style.cursor = 'default';
    });
  }
})();
