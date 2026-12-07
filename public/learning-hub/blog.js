
const grid = document.querySelector('.cards');
if (grid) {
  const controls = document.querySelector('.controls');
  controls.hidden = false;
  const search = controls.querySelector('input');
  const sort = controls.querySelector('.hub-sort');
  const cards = [...grid.children];
  function refresh() {
    const query = search.value.toLowerCase().trim();
    const direction = sort.dataset.order === 'old' ? 1 : -1;
    cards.sort((a, b) => {
      if (!a.dataset.date || !b.dataset.date) return Number(!a.dataset.date) - Number(!b.dataset.date);
      return direction * a.dataset.date.localeCompare(b.dataset.date);
    });
    for (const card of cards) {
      card.hidden = !card.textContent.toLowerCase().includes(query);
      grid.append(card);
    }
    document.querySelector('.empty').hidden = cards.some(card => !card.hidden);
  }
  search.addEventListener('input', refresh);
  sort.addEventListener('click', () => {
    const oldest = sort.dataset.order === 'new';
    sort.dataset.order = oldest ? 'old' : 'new';
    sort.querySelector('span').textContent = oldest ? 'Oldest first' : 'Newest first';
    sort.setAttribute('aria-label', oldest ? 'Oldest first. Switch to newest first' : 'Newest first. Switch to oldest first');
    refresh();
  });
}
