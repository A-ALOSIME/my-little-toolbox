const labels = {
  ar: {
    apps: 'التطبيقات', settings: 'إعدادات ويندوز', title: 'إعدادات ويندوز 11',
    contents: 'المحتويات', search: 'ابحث عن إعداد', empty: 'ما لقينا إعدادًا مطابقًا. جرّب كلمة أخرى.',
    intro: 'بعد تثبيت ويندوز، اضغط Win + I لفتح الإعدادات واتبع الخطوات بالترتيب. الصور من ويندوز 11 بإصدار 24H2. اضغط على أي صورة لتكبيرها، وتجاوز ما لا يظهر في جهازك أو تتحكم به مؤسستك.',
    progress: 'تقدّم القراءة', resume: 'تابع من', zoom: 'تكبير الصورة', close: 'إغلاق',
    top: 'العودة للأعلى', browse: 'تصفّح التطبيقات',
    finish: 'قبل تسليم الجهاز، أعد تشغيله مع صاحبه. جرّبوا تسجيل الدخول والاتصال بالإنترنت والصوت والكتابة وفتح ملف مهم. راجعوا التحديثات مرة أخيرة وتأكدوا من مكان النسخة الاحتياطية.'
  },
  en: {
    apps: 'Apps', settings: 'Windows settings', title: 'Windows 11 settings',
    contents: 'Contents', search: 'Search settings', empty: 'No settings found. Try a different keyword.',
    intro: 'Press Win + I to open Settings. Follow the steps in order or jump to a chapter. Select a screenshot to enlarge it. These examples use Windows 11 24H2. Skip missing or managed options.',
    progress: 'Reading progress', resume: 'Continue from', zoom: 'Enlarge screenshot', close: 'Close',
    top: 'Back to top', browse: 'Browse apps',
    finish: 'Before handing the PC over, restart it with the owner. Test sign-in, internet access, sound and typing together. Open an important file, check for updates one last time and make sure the owner knows where to find the backup.'
  }
};

const $ = selector => document.querySelector(selector);
const steps = chapters.flatMap(chapter => chapter.steps);
const number = i => String(i + 1).padStart(2, '0');
const resumeKey = 'toolbox-windows-position';
const languageKey = 'toolbox-language';
let lang = localStorage.getItem(languageKey) === 'en' ? 'en' : 'ar';
let position = localStorage.getItem(resumeKey);
let activeChapter;
let currentStep;
const text = key => labels[lang][key];

function stepHtml(item) {
  const title = item.title[lang];
  const format = line => line.replace(/\*\*(.+?)\*\*/g, '<strong><bdi>$1</bdi></strong>');
  const guidance = item[lang];
  const description = Array.isArray(guidance)
    ? `<ul>${guidance.map(line => `<li>${format(line)}</li>`).join('')}</ul>`
    : `<p>${format(guidance)}</p>`;
  return `<section class="step" id="${item.id}">
    <h3><a href="#${item.id}">${title}</a></h3>
    <div class="path">${item.path[lang]}</div>
    <button class="shot" type="button" aria-label="${text('zoom')} · ${title}">
      <img src="assets/windows/${item.id}.png" width="672" height="${item.height}" loading="lazy" alt="${title}">
    </button>
    ${description}
  </section>`;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065Fـ]/g, '').replace(/ة/g, 'ه');
}

// Search both languages without moving or hiding the article while someone is reading.
function renderLinks() {
  const query = normalize($('#query').value.trim());
  const results = query ? steps.filter(item => {
    const haystack = normalize([item.id, item.title.ar, item.title.en, item.path.ar, item.path.en, item.ar, item.en].flat().join(' '));
    return query.split(/\s+/).every(word => haystack.includes(word));
  }) : chapters;
  $('#links').innerHTML = results.map((item, i) => query
    ? `<a href="#${item.id}">${item.title[lang]}</a>`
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
  $('#summary').textContent = ar ? `${chapters.length} فصول · ${steps.length} خطوة` : `${chapters.length} chapters · ${steps.length} steps`;
  $('#query').placeholder = text('search');
  $('#query').setAttribute('aria-label', text('search'));
  $('#links').setAttribute('aria-label', text('contents'));
  $('.reading-bar').setAttribute('aria-label', text('progress'));
  $('.close').setAttribute('aria-label', text('close'));
  const saved = steps.find(item => item.id === position);
  $('#continue').hidden = !saved;
  if (saved) {
    $('#continue').href = '#' + saved.id;
    $('#continue').textContent = text('resume') + ' ' + saved.title[lang];
  }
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
  if (currentStep && position !== currentStep.id) {
    position = currentStep.id;
    localStorage.setItem(resumeKey, position);
  }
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
