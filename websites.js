const key = 'toolbox-language';
let lang = localStorage.getItem(key) === 'en' ? 'en' : 'ar';
const search = document.querySelector('#search');
const toggle = document.querySelector('#language');
const normalize = text => text.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[^\p{L}\p{N}]/gu,'');
const jump = document.querySelector('#jump');
jump.onchange = () => {
  if (jump.value) location.hash = jump.value;
  jump.selectedIndex = 0;
};
function filterSites() {
  const terms = search.value.trim().split(/\s+/).map(normalize);
  const links = [], sections = [];
  const prompt = lang === 'ar' ? 'انتقل إلى تصنيف' : 'Jump to category';
  jump.setAttribute('aria-label', prompt);
  jump.replaceChildren(new Option(prompt, ''));
  const slug = label => label.toLowerCase().replace(/[^a-z]+/g,'-');
  categories.forEach(category => {
    const id = slug(category.en);
    const groups = [];
    for (const group of category.groups) {
      const matches = group.sites.filter(site => {
        const words = [category.en, category.ar, group.en, group.ar, site.name, site.aliases || '',
          new URL(site.url).hostname, site.en, site.ar].map(normalize);
        return terms.every(term => words.some(word => word.includes(term)));
      });
      if (!matches.length) continue;
      const cards = matches.map(site => `<a href="${site.url}" target="_blank" rel="noopener noreferrer">
        <strong><bdi>${site.name}</bdi></strong><p>${site[lang]}</p></a>`);
      groups.push(`<h3 id="${slug(group.en)}">${group[lang]}</h3><div class="sites">${cards.join('')}</div>`);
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
search.oninput = () => {
  filterSites();
  if (location.hash) history.replaceState(null,'',location.pathname + location.search);
  const directory = document.querySelector('.directory');
  if (directory.getBoundingClientRect().top < 0) directory.scrollIntoView();
};
render();
