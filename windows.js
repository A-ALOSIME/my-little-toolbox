const labels = {
  ar: {
    apps: 'التطبيقات', settings: 'إعدادات ويندوز', title: 'إعدادات ويندوز 11',
    contents: 'المحتويات', search: 'ابحث عن إعداد', empty: 'ما لقينا إعدادًا مطابقًا. جرّب كلمة أخرى.',
    intro: 'بعد تثبيت ويندوز، اضغط Win + I لفتح الإعدادات وتصفّح الأقسام بترتيبها في ويندوز. الصور أمثلة، فاختر ما يناسب جهازك وطريقة استخدامك. اضغط على أي صورة لتكبيرها، وتجاوز ما لا يظهر في جهازك أو تتحكم به مؤسستك.',
    progress: 'تقدّم القراءة', zoom: 'تكبير الصورة', close: 'إغلاق',
    top: 'العودة للأعلى', browse: 'تصفّح التطبيقات',
  },
  en: {
    apps: 'Apps', settings: 'Windows settings', title: 'Windows 11 settings',
    contents: 'Contents', search: 'Search settings', empty: 'No settings found. Try a different keyword.',
    intro: 'Press Win + I to open Settings. Browse in Windows sidebar order. The screenshots show one setup. Choose what suits your hardware and preferences. Select any image to enlarge it. Skip missing or managed options.',
    progress: 'Reading progress', zoom: 'Enlarge screenshot', close: 'Close',
    top: 'Back to top', browse: 'Browse apps',
  }
};

const $ = selector => document.querySelector(selector);
const steps = chapters.flatMap(chapter => chapter.steps);
const number = i => String(i + 1).padStart(2, '0');
const languageKey = 'toolbox-language';
let lang = localStorage.getItem(languageKey) === 'en' ? 'en' : 'ar';
let activeChapter;
let currentStep;
const text = key => labels[lang][key];

function adapterInfo(item) {
  const ar = lang === 'ar';
  const label = value => ar ? value.replace(/Disabled/g, 'معطّل').replace(/Enabled/g, 'مفعّل')
    .replace('Not Present', 'غير موجود').replace('Auto Negotiation', 'تفاوض تلقائي') : value;
  const choices = item.choices.split(' · ').map(v => '<bdi>' + label(v) + '</bdi>');
  return `<div class="adapter-info">
    <strong>${ar ? 'في الصورة' : 'Shown'} · <bdi>${label(item.value)}</bdi></strong>
    <div>${ar ? 'الخيارات' : 'Choices'} · ${choices.join(' · ')}</div>
  </div>`;
}

function stepHtml(item) {
  const title = item.title[lang];
  const format = line => line.replace(/\*\*(.+?)\*\*/g, '<strong><bdi>$1</bdi></strong>');
  const guidance = item[lang];
  const description = Array.isArray(guidance)
    ? `<ul>${guidance.map(line => `<li>${format(line)}</li>`).join('')}</ul>`
    : `<p>${format(guidance)}</p>`;
  const jumps = item.id === 'ethernet' ? `<nav class="adapter-links">
    <a href="#lan-advanced-eee">${lang === 'ar' ? 'خيارات إيثرنت' : 'Ethernet options'}</a>
    <a href="#wifi-2-4g-wireless-mode">${lang === 'ar' ? 'خيارات واي فاي' : 'Wi-Fi options'}</a>
  </nav>` : '';
  return `<section class="step${item.choices ? ' nic' : ''}" id="${item.id}">
    <h3><a href="#${item.id}">${title}</a></h3>
    <div class="path">${item.path[lang]}</div>
    <button class="shot" type="button" aria-label="${text('zoom')} · ${title}">
      <img src="assets/windows/${item.id}.png?v=4" width="672" height="${item.height}" loading="lazy" alt="${title}">
    </button>
    ${item.choices ? adapterInfo(item) : jumps}
    ${description}
  </section>`;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu, '')
    .replace(/ة/g, 'ه').replace(/wi[ -]?fi/g, 'wifi')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

// Rank labels above incidental mentions. Keep both languages searchable.
const searchIndex = steps.map(item => {
  const body = [item.en, item.ar, item.choices].flat().join(' ');
  const emphasis = body.match(/\*\*.+?\*\*/g) || [];
  const paths = Object.values(item.path);
  const names = [...Object.values(item.title), ...paths.map(path => path.split(' › ').at(-1))];
  return {
    item,
    names: names.map(normalize),
    fields: [names, paths, emphasis, [body]].map(group => normalize(group.join(' ')).split(' '))
  };
});

function searchSteps(query) {
  const terms = query.split(' ');
  const matches = [];
  for (const { item, names, fields } of searchIndex) {
    const scores = terms.map(term => {
      const exact = word => word === term || word === 'ال' + term;
      const prefix = word => word.startsWith(term) || word.startsWith('ال' + term);
      for (const [index, words] of fields.entries()) {
        if (index === 3 && term.length < 3) continue;
        if (words.some(exact)) return 12 - index * 3;
        if (words.some(prefix)) return 10 - index * 3;
        if (index < 3 && term.length >= 4 && words.some(word => word.includes(term))) return 8 - index * 3;
      }
      return 0;
    });
    if (scores.includes(0)) continue;
    const bonus = names.includes(query) ? 6 : names.some(name => name.includes(query)) ? 2 : 0;
    matches.push({ item, score: bonus + scores.reduce((a, b) => a + b), min: Math.min(...scores) });
  }
  // When labels match, omit hits that depend on incidental prose.
  const threshold = query.length <= 2 ? 12 : 4;
  const cutoff = matches.some(match => match.min >= threshold) ? threshold : 1;
  return matches.filter(match => match.min >= cutoff)
    .sort((a, b) => b.score - a.score).map(match => match.item);
}

function renderLinks() {
  const query = normalize($('#query').value);
  const results = query ? searchSteps(query) : chapters;
  $('#links').scrollTop = 0;
  $('#links').innerHTML = results.map((item, i) => query
    ? `<a class="result" href="#${item.id}">${item.title[lang]}<small>${item.path[lang]}</small></a>`
    : `<a href="#${item.id}"><small>${number(i)}</small>${item[lang]}</a>`
  ).join('');
  $('#no-results').hidden = results.length > 0;
  activeChapter = null;
  updateReading();
}

function render() {
  const ar = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  document.title = text('title') + ' — My Little Toolbox';
  document.querySelectorAll('[data-label]').forEach(el => el.textContent = text(el.dataset.label));
  $('#language').textContent = ar ? 'English' : 'العربية';
  $('#language').lang = ar ? 'en' : 'ar';
  $('#query').placeholder = text('search');
  $('#query').setAttribute('aria-label', text('search'));
  $('#links').setAttribute('aria-label', text('contents'));
  $('.reading-bar').setAttribute('aria-label', text('progress'));
  $('.close').setAttribute('aria-label', text('close'));
  $('#chapters').innerHTML = chapters.map((chapter, i) =>
    `<section class="chapter" id="${chapter.id}">
      <h2><span>${number(i)}</span>${chapter[lang]}</h2>
      ${chapter.steps.map(stepHtml).join('')}
    </section>`
  ).join('');
  renderLinks();
}

function updateReading() {
  const limit = document.documentElement.scrollHeight - innerHeight;
  const ratio = Math.max(0, Math.min(1, scrollY / (limit || 1)));
  const atEnd = limit - scrollY <= 1;
  const percent = atEnd ? 100 : Math.floor(ratio * 100);
  const inView = item => document.getElementById(item.id).getBoundingClientRect().top <= Math.min(innerHeight * .35, 220);
  const chapter = atEnd ? chapters.at(-1) : chapters.findLast(inView) || chapters[0];
  currentStep = atEnd ? steps.at(-1) : chapter.steps.findLast(inView);
  $('.reading-bar i').style.width = ratio * 100 + '%';
  if (chapter !== activeChapter || $('.reading-bar').getAttribute('aria-valuenow') !== String(percent)) {
    $('.reading-bar').setAttribute('aria-valuenow', percent);
    $('#percent').textContent = percent + '%';
    $('#current').textContent = chapter[lang] + ' · ' + percent + '%';
  }
  if (chapter === activeChapter) return;
  activeChapter = chapter;
  const links = $('#links');
  links.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const link = links.querySelector(`a[href="#${chapter.id}"]`);
  if (link) {
    link.setAttribute('aria-current', 'location');
    const rect = link.getBoundingClientRect();
    const area = links.getBoundingClientRect();
    if (rect.bottom > area.bottom || rect.top < area.top) links.scrollTop += rect.top - area.top;
  }
}

const menu = $('.contents-toggle');
const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
menu.onclick = () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
  activeChapter = null;
  updateReading();
};
$('#query').oninput = renderLinks;
$('#query').onkeydown = event => {
  if (event.key === 'Enter' && event.target.value.trim()) $('#links a')?.click();
};
$('#links').onclick = event => {
  const link = event.target.closest('a');
  if (!link) return;
  closeMenu();
  if ($('#query').value) {
    event.preventDefault();
    location.hash = link.hash;
    $('#query').value = '';
    renderLinks();
  }
};
document.addEventListener('click', event => {
  if (!event.target.closest('aside')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true' && !$('#query').value) {
    closeMenu();
    menu.focus();
  }
});

const preview = $('#preview');
$('#chapters').onclick = event => {
  const button = event.target.closest('.shot');
  if (!button) return;
  const img = button.querySelector('img');
  $('#caption').textContent = img.alt;
  preview.setAttribute('aria-labelledby', 'caption');
  preview.classList.toggle('compact', !!button.closest('.nic'));
  $('#preview img').src = img.src;
  $('#preview img').alt = img.alt;
  preview.showModal();
  $('.full-size').scrollLeft = 0;
};
preview.onclick = event => {
  if (event.target === preview || event.target.tagName === 'IMG') preview.close();
};
$('#language').onclick = () => {
  const anchor = currentStep?.id;
  lang = lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem(languageKey, lang);
  render();
  if (anchor) document.getElementById(anchor).scrollIntoView({behavior:'instant'});
};

render();
document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
window.addEventListener('scroll', updateReading, {passive:true});
window.addEventListener('resize', updateReading);
window.addEventListener('load', updateReading);
