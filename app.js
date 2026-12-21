const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
let projects = [];
let activeCategory = 'All';

document.querySelector('#year-now').textContent = new Date().getFullYear();

function render() {
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  filters.innerHTML = categories.map(category =>
    `<button class="filter ${category === activeCategory ? 'active' : ''}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
  ).join('');

  const shown = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);
  if (!shown.length) {
    gallery.innerHTML = '<p class="empty">Your projects will appear here. Add the first one in the admin panel.</p>';
    return;
  }
  gallery.innerHTML = shown.map((p, index) => `
    <article class="project" tabindex="0" role="button" data-index="${projects.indexOf(p)}" aria-label="View ${escapeHtml(p.title || 'project')}">
      <div class="image-wrap"><img class="project-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title || 'Portfolio project')}" loading="lazy"></div>
      <div class="project-meta"><strong>${escapeHtml(p.title || 'Untitled project')}</strong><span>${escapeHtml(p.category || '')}${p.year ? ' · ' + escapeHtml(p.year) : ''}</span></div>
    </article>`).join('');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  render();
});

function openProject(index) {
  const p = projects[index];
  if (!p) return;
  lightboxImage.src = p.image;
  lightboxImage.alt = p.title || 'Portfolio project';
  document.querySelector('#lightbox-title').textContent = p.title || '';
  document.querySelector('#lightbox-category').textContent = [p.category, p.year].filter(Boolean).join(' · ');
  dialog.showModal();
}

gallery.addEventListener('click', event => {
  const card = event.target.closest('.project');
  if (card) openProject(Number(card.dataset.index));
});
gallery.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.project')) {
    event.preventDefault();
    openProject(Number(event.target.dataset.index));
  }
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

fetch('/data/projects.json')
  .then(response => { if (!response.ok) throw new Error('No project data'); return response.json(); })
  .then(data => { projects = Array.isArray(data) ? data : []; render(); })
  .catch(() => { gallery.innerHTML = '<p class="empty">Projects will appear here once the portfolio is set up.</p>'; });
