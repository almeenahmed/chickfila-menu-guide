(() => {
  const form = document.querySelector('[data-menu-filters]');
  if (!form) return;

  const search = form.elements.namedItem('q');
  const category = form.elements.namedItem('category');
  const priced = form.elements.namedItem('priced');
  const status = form.querySelector('[data-menu-status]');
  const results = form.querySelector('[data-menu-results]');
  const panel = results.parentElement;
  const normalize = (value) => value.toLowerCase().normalize('NFKD')
    .replace(/\p{M}/gu, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  const sections = [...document.querySelectorAll('[data-menu-section]')].map((section) => ({
    section,
    items: [...section.querySelectorAll('[data-menu-item]')].map((row) => ({
      row,
      name: row.querySelector('[data-menu-item-name]').textContent,
      categoryName: section.dataset.menuLabel,
      text: normalize(row.dataset.menuItem + ' ' + section.dataset.menuLabel),
      priced: row.dataset.priced === 'true',
    })),
  }));

  function menuResult({ row, name, categoryName }) {
    const price = row.querySelector('.menu-price');
    const portion = price?.closest('tr') ?? row.rows[0];
    const [size, calories] = portion.querySelectorAll('td');
    const details = calories.textContent === '—' ? [categoryName, size.textContent]
      : [categoryName, size.textContent, calories.textContent];

    const item = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.href = '#' + row.id;

    const summary = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = name;
    const serving = document.createElement('small');
    serving.textContent = details.join(' · ');
    summary.append(title, serving);

    const cost = document.createElement('span');
    cost.className = 'menu-result-price';
    if (price) {
      cost.textContent = price.textContent;
      const label = document.createElement('small');
      label.textContent = 'Sample price';
      cost.append(label);
    } else {
      cost.classList.add('local-price');
      cost.textContent = 'Check locally';
    }

    anchor.append(summary, cost);
    item.append(anchor);
    return item;
  }

  function update() {
    const query = normalize(search.value);
    const terms = query ? query.split(' ') : [];
    const matches = [];
    for (const { section, items } of sections) {
      let visible = 0;
      for (const item of items) {
        const show = (!category.value || category.value === section.id) &&
          (!priced.checked || item.priced) && terms.every((term) => item.text.includes(term));
        item.row.hidden = !show;
        if (show) {
          visible++;
          matches.push(item);
        }
      }
      section.hidden = visible === 0;
    }
    const count = matches.length;
    status.textContent = count === 0 ? 'No items match. Try a different search or clear the filters.'
      : count + (count === 1 ? ' menu item shown.' : ' menu items shown.');

    if (query) {
      const rank = ({ name }) => {
        const title = normalize(name);
        if (title === query) return 0;
        return terms.every((term) => title.includes(term)) ? 1 : 2;
      };
      matches.sort((left, right) => rank(left) - rank(right));
    }
    results.replaceChildren(...(query ? matches.map(menuResult) : []));
    panel.hidden = !results.childElementCount;
  }

  function clearForAnchor(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.closest('[hidden]') || !target.closest('[data-menu-section]')) return;
    form.reset();
    update();
    target.scrollIntoView();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (panel.hidden) update();
    else results.querySelector('a').click();
  });
  search.addEventListener('focus', () => { panel.hidden = !results.childElementCount; });
  form.addEventListener('focusout', (event) => {
    if (!form.contains(event.relatedTarget)) panel.hidden = true;
  });
  form.addEventListener('keydown', (event) => {
    if (panel.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      search.focus();
      panel.hidden = true;
    }
    if (event.key === 'ArrowDown' && event.target === search) {
      event.preventDefault();
      results.querySelector('a').focus();
    }
  });
  results.addEventListener('click', (event) => {
    const anchor = event.target.closest('a');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const row = document.getElementById(anchor.hash.slice(1));
    row.tabIndex = -1;
    panel.hidden = true;
  });
  form.addEventListener('input', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      clearForAnchor(anchor.hash);
    }
  });
  window.addEventListener('hashchange', () => clearForAnchor(location.hash));
  form.hidden = false;
  update();
})();
