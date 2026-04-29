(function () {
  const turmaGroup  = document.getElementById('turma-filters');
  const formatGroup = document.getElementById('format-filters');
  const cards       = document.querySelectorAll('.project-card');
  const shownCount  = document.getElementById('shown-count');
  const typeCards   = document.querySelectorAll('.work-type-card[data-filter]');
  const gallerySection = document.querySelector('.gallery-section');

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

  function setFormatFilter(format) {
    activeFormat = format;
    formatGroup.querySelectorAll('.filter-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.format === format);
    });
    applyFilters();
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
    setFormatFilter(btn.dataset.format);
  });

  // Work type cards trigger format filter + scroll to gallery
  typeCards.forEach(function (card) {
    function activate() {
      const format = card.dataset.filter;
      // Toggle off if already active
      if (activeFormat === format) {
        setFormatFilter('all');
        typeCards.forEach(function (c) { c.classList.remove('active'); });
        return;
      }
      typeCards.forEach(function (c) { c.classList.remove('active'); });
      card.classList.add('active');
      setFormatFilter(format);
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    card.addEventListener('click', activate);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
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
