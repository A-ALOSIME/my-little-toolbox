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
  [...categories].sort((a,b) => a[lang].localeCompare(b[lang],lang)).forEach(group => {
    const matches = group.sites.filter(site => {
      const words = [group.en,group.ar,site.name,new URL(site.url).hostname,site.en,site.ar].map(normalize);
      return terms.every(term => words.some(word => word.includes(term)));
    });
    if (!matches.length) return;
    const id = group.en.toLowerCase().replace(/[^a-z]+/g,'-');
    jump.add(new Option(group[lang], id));
    const index = links.length;
    links.push(`<a href="#${id}">${group[lang]}</a>`);
    const cards = matches.map(site => `<a href="${site.url}" target="_blank" rel="noopener noreferrer">
      <strong><bdi>${site.name}</bdi><span aria-hidden="true">↗</span></strong><p>${site[lang]}</p></a>`);
    sections.push(`<section id="${id}"><h2><small>${String(index+1).padStart(2,'0')}</small>${group[lang]}</h2><div class="sites">${cards.join('')}</div></section>`);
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
