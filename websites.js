const key = 'toolbox-language';
let lang = localStorage.getItem(key) === 'en' ? 'en' : 'ar';
const search = document.querySelector('#search');
const toggle = document.querySelector('#language');
const normalize = (text = "") => text.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[^\p{L}\p{N}]/gu,'');
const jump = document.querySelector('#jump');
jump.onchange = () => {
  if (jump.value) location.hash = jump.value;
  jump.selectedIndex = 0;
};
const grid = document.querySelector('#gridView');
const list = document.querySelector('#listView');
const tiles = document.querySelector('#tiles');
const back = document.querySelector('#back');
const directory = document.querySelector('.directory');
const slug = label => label.toLowerCase().replace(/[^a-z]+/g,'-');
const viewKey = 'websites-view';
let mode = localStorage.getItem(viewKey) === 'list' ? 'list' : 'grid';
function filterSites() {
  const selected = location.hash.startsWith('#browse/') ? location.hash.slice(8) : '';
  const browsing = selected || (!location.hash && mode === 'grid');
  const querying = !!search.value.trim();
  const overview = browsing && !selected && !querying;
  tiles.hidden = !overview;
  directory.hidden = !!overview;
  directory.classList.toggle('focused', !!browsing);
  back.hidden = !browsing || overview;
  grid.setAttribute('aria-pressed', String(!!browsing));
  list.setAttribute('aria-pressed', String(!browsing));
  if (overview) {
    tiles.innerHTML = categories.map(c => `<a href="#browse/${slug(c.en)}" style="--tone:${c.color}">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${c.icon}"/></svg>
      <h2>${c[lang]}</h2><p>${c.summary[lang]}</p></a>`).join('');
    document.querySelector('#results').replaceChildren();
    return;
  }
  const terms = search.value.trim().split(/\s+/).map(normalize);
  const links = [], sections = [];
  const prompt = lang === 'ar' ? 'انتقل إلى تصنيف' : 'Jump to category';
  jump.setAttribute('aria-label', prompt);
  jump.replaceChildren(new Option(prompt, ''));

  categories.forEach(category => {
    const id = slug(category.en);
    if (selected && selected !== id && !querying) return;
    const groups = [];
    for (const group of category.groups) {
      const matches = group.sites.filter(site => {
        const words = [category.en, category.ar, group.en, group.ar, site.name, site.aliases || '',
          new URL(site.url).hostname, site.en, site.ar].map(normalize);
        return terms.every(term => words.some(word => word.includes(term)));
      });
      if (!matches.length) continue;
      const cards = matches.map(site => `<a href="${site.url}" target="_blank" rel="noopener noreferrer">
        <strong><bdi>${site.name}</bdi></strong>${site[lang] ? '<p>' + site[lang] + '</p>' : ''}</a>`);
      const heading = category.groups.length > 1 ? `<h3 id="${slug(group.en)}">${group[lang]}</h3>` : '';
      groups.push(`${heading}<div class="sites${matches.every(s => !s[lang]) ? ' compact' : ''}">${cards.join('')}</div>`);
    }
    if (!groups.length) return;
    jump.add(new Option(category[lang], id));
    const number = String(links.length + 1).padStart(2,'0');
    links.push(`<a href="#${id}">${category[lang]}</a>`);
    sections.push(`<section id="${id}"><h2><small>${number}</small>${category[lang]}</h2>${groups.join('')}</section>`);
  });
  jump.disabled = !links.length;
  document.querySelector('#links').scrollTop = 0;
  document.querySelector('#links').innerHTML = links.join('');
  document.querySelector('#results').innerHTML = sections.join('') || (lang==='ar'?'لا توجد نتائج':'No websites found');
}
function render() {
  const ar = lang==='ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = ar?'rtl':'ltr';
  const labels = ar?['التطبيقات','إعدادات ويندوز','المواقع']:['Apps','Windows settings','Websites'];
  document.querySelectorAll('.site-nav a').forEach((a,i)=>a.textContent=labels[i]);
  document.querySelector('h1').textContent = labels[2];
  document.title = labels[2]+' — My Little Toolbox';
  grid.textContent = ar ? 'التصنيفات' : 'Categories';
  list.textContent = ar ? 'الدليل الكامل' : 'Directory';
  back.textContent = ar ? 'كل التصنيفات' : 'All categories';
  toggle.textContent = ar?'English':'العربية';
  search.placeholder = ar?'ابحث عن موقع أو مهمة':'Search websites or tasks';
  search.setAttribute('aria-label',search.placeholder);
  filterSites();
}
toggle.onclick = () => {
  lang = lang==='en'?'ar':'en';
  localStorage.setItem(key,lang);
  render();
};
function chooseView(next) {
  mode = next;
  localStorage.setItem(viewKey, mode);
  search.value = '';
  history.replaceState(null, '', location.pathname + location.search);
  filterSites();
}
grid.onclick = back.onclick = () => chooseView('grid');
list.onclick = () => chooseView('list');
search.oninput = () => {
  if (location.hash) history.replaceState(null,'',location.pathname + location.search);
  filterSites();
};
window.addEventListener('hashchange', () => {
  if (location.hash && !location.hash.startsWith('#browse/') && !directory.hidden) return;
  filterSites();
  if (location.hash.startsWith('#browse/')) {
    back.focus({preventScroll:true});
    document.querySelector('.viewbar').scrollIntoView();
  }
});
render();
