const translations={ar:{appsNav:'التطبيقات',settingsNav:'إعدادات ويندوز',eyebrow:'أدوات تستحق مكانًا على جهازك',title:'صندوق التطبيقات',lead:'مجموعة مختارة من التطبيقات للعمل والإبداع وكل ما بينهما. اكتشف ما يناسبك وحمّله من مصدره الرسمي.',browse:'استكشف المجموعة',collection:'كل الأدوات',search:'ابحث عن تطبيق...',platform:'النظام',allPlatforms:'كل الأنظمة',empty:'ما لقينا تطبيقات تطابق بحثك.',footer:'روابط مباشرة إلى المصادر الرسمية.',download:'التحميل',details:'التفاصيل',website:'الموقع الرسمي',all:'الكل',utility:'أدوات',creative:'إبداع',media:'وسائط',productivity:'إنتاجية',games:'ألعاب',ai:'ذكاء اصطناعي',communication:'تواصل',development:'تطوير',browsers:'متصفحات',engines:'محركات الألعاب',count:'تطبيق',close:'إغلاق'},en:{appsNav:'Apps',settingsNav:'Windows settings',eyebrow:'Good tools deserve a place on your device',title:'The app toolbox',lead:'A collection of apps for work, creativity, and everything in between. Find what fits and download it from the official source.',browse:'Explore the collection',collection:'All tools',search:'Search for an app...',platform:'Platform',allPlatforms:'All platforms',empty:'No apps match your search.',footer:'Links lead to official sources.',download:'Download',details:'Details',website:'Official website',all:'All',utility:'Utilities',creative:'Creative',media:'Media',productivity:'Productivity',games:'Games',ai:'AI',communication:'Communication',development:'Development',browsers:'Browsers',engines:'Game engines',count:'apps',close:'Close'}};
Object.assign(translations.en, {desktop:'Desktop', storage:'Files & storage', documents:'Documents', virtualization:'Virtualization', remote:'Remote access', compare:'Compare similar tools', server:'Server', project:'View project', guide:'Setup guide'});
Object.assign(translations.ar, {desktop:'سطح المكتب', storage:'الملفات والتخزين', documents:'المستندات', virtualization:'الأنظمة الافتراضية', remote:'الوصول عن بُعد', compare:'مقارنة الأدوات المشابهة', server:'خادم', project:'عرض المشروع', guide:'دليل الإعداد'});

function actionLabel(a) {
  if (['Hyper-V','KVM','Chocolatey','Paperless-ngx'].includes(a.name)) return t('guide');
  if ((a.domain === 'github.com' && a.name !== 'Screenbox') || a.name === 'XCP-ng') return t('project');
  return t('download');
}

const $ = selector => document.querySelector(selector);
const categories = ['all', ...Object.keys(sections)];
let language = localStorage.getItem('toolbox-language') === 'en' ? 'en' : 'ar';
let category = 'all';
let topic = 'all';

Object.assign(translations.en, {both:'Details & comparison', choose:'Advantages', cost:'Disadvantages', sources:'Sources', sub:'Subcategories', versus:'Compare with'});
Object.assign(translations.ar, {both:'التفاصيل والمقارنة', choose:'المزايا', cost:'العيوب', sources:'المصادر', sub:'التصنيفات الفرعية', versus:'قارن مع'});

function t(key) {
  return sections[key]?.[language] || translations[language][key];
}

function iconName(a) {
  return a.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
}

function onPlatform(a) {
  const platform = $('#platform').value;
  return platform === 'all' || a.platforms.includes(platform);
}

function alternatives(a) {
  const group = comparisonGroups.find(names => names.includes(a.name));
  return group ? apps.filter(b => a !== b && group.includes(b.name) && onPlatform(b)) : [];
}

function browserFacts(name) {
  const support = browserSupport[name];
  if (!support) return '';
  const [engine, en, ar] = support;
  return `<div class="browser-facts">
    <strong>${language === 'ar' ? 'محرك المتصفح' : 'Browser engine'}</strong><bdi>${engine}</bdi>
    <strong>uBlock Origin</strong>${language === 'ar' ? ar : en}
  </div>`;
}

function comparePanel(a, link = false, standalone = false) {
  const profile = profiles[a.name];
  const [pros, cons] = profile[language];
  const points = list => '<ul>' + list.map(point => `<li>${point}</li>`).join('') + '</ul>';
  const sources = profile.sources || [a.url];
  return `${standalone ? '' : `<div class="compare-name"><img src="assets/apps/${iconName(a)}.png" alt=""><bdi>${a.name}</bdi></div>
    <small dir="ltr">${a.platforms.join(', ')}</small>`}
    ${browserFacts(a.name)}
    <strong>${t('choose')}</strong>${points(pros)}
    <strong>${t('cost')}</strong>${points(cons)}
    ${link ? `<a class="peer-link" href="${a.url}" target="_blank" rel="noopener noreferrer">${actionLabel(a)} <bdi>${a.name}</bdi></a>` : ''}
    ${profile.sources ? `<details class="sources"><summary>${t('sources')}</summary>
      ${sources.map(url => `<a href="${url}" target="_blank" rel="noopener noreferrer"><bdi>${new URL(url).hostname}/${new URL(url).pathname.split('/').filter(Boolean).pop() || ''}</bdi></a>`).join('')}
    </details>` : ''}`;
}

function comparison(a) {
  const peers = alternatives(a);
  if (!peers.length) return `<section class="comparison single">${comparePanel(a, false, true)}</section>`;
  const browserNote = browserSupport[a.name] ? `<p class="browser-note">${language === 'ar'
    ? 'أوقف كروم دعم إضافات Manifest V2 ومنها uBlock Origin الأصلية. إصدار Lite مختلف. قد تختار متصفحات كروميوم الأخرى دعمًا مختلفًا كما في هيليوم.'
    : 'Chrome dropped Manifest V2, which the original uBlock Origin needs. uBlock Origin Lite is a separate extension. Other Chromium browsers can make different choices, as Helium does.'}
    <a href="https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline" target="_blank" rel="noopener noreferrer">Chrome</a>
    <a href="https://addons.mozilla.org/firefox/addon/ublock-origin/" target="_blank" rel="noopener noreferrer">uBlock Origin</a></p>` : '';
  return `<section class="comparison"><label for="peer">${t('versus')}</label>
    <select id="peer" dir="ltr">${peers.map(b => `<option>${b.name}</option>`).join('')}</select>
    <div class="compare-grid"><div>${comparePanel(a)}</div>
      <div id="peer-panel" aria-live="polite">${comparePanel(peers[0], true)}</div>
    </div>${browserNote}</section>`;
}

function renderTopics() {
  const keys = Object.keys(topics).filter(key => apps.some(a =>
    a.topic === key && a.category === category && onPlatform(a)));
  if (!keys.includes(topic)) topic = 'all';
  const bar = $('#topics');
  bar.hidden = keys.length < 2;
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', t('sub'));
  bar.innerHTML = bar.hidden ? '' : ['all', ...keys].map(key =>
    `<button type="button" data-topic="${key}" aria-pressed="${topic === key}">${key === 'all' ? t('all') : topics[key][language]}</button>`
  ).join('');
}

$('#topics').addEventListener('click', e => {
  const button = e.target.closest('[data-topic]');
  if (!button) return;
  topic = button.dataset.topic;
  render();
  $('#topics [aria-pressed=true]').focus({preventScroll:true});
});

function render(){document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>el.innerHTML=t(el.dataset.i18n));
  $('#language').textContent=language==='ar'?'English':'العربية';
  $('#language').lang=language==='ar'?'en':'ar';
  $('#search').placeholder=t('search');
  $('#search').setAttribute('aria-label',t('search'));
  $('#close').setAttribute('aria-label',t('close'));
  $('#categories').setAttribute('aria-label',language==='ar'?'التصنيفات':'Categories');
  $('#categories').innerHTML=categories.map(c=>`<button type="button" class="category" data-category="${c}" aria-pressed="${category===c}">${t(c)}</button>`).join('');
  renderTopics();
  const query = $('#search').value.trim().toLowerCase();
  const platform = $('#platform').value;
  $('#platform-value').textContent = platform === 'all' ? t('allPlatforms') : platform === 'Server' ? t('server') : platform;
  document.querySelectorAll('[data-platform]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.platform === platform)));
  const results = apps.filter(a =>
    (category === 'all' || category === a.category) && (topic === 'all' || a.topic === topic) &&
    onPlatform(a) && [a.name, a.ar, a.en, ...Object.values(sections[a.category]), ...Object.values(topics[a.topic]), ...(browserSupport[a.name] || [])]
      .some(v => v.toLowerCase().includes(query)));
  $('#count').textContent = `${results.length} ${t('count')}`;
  $('#empty').hidden = results.length !== 0;
  $('#apps').innerHTML = results.map(a => `<article class="app-card" data-card="${a.name}">
      <div class="card-visual"><img class="app-icon" loading="lazy" src="assets/apps/${iconName(a)}.png" alt=""></div>
      <div class="card-body">
      <div class="topic-label">${topics[a.topic][language]}</div><h3 class="card-title"><button class="card-open" type="button"><bdi dir="ltr">${a.name}</bdi></button></h3><p class="card-description">${a[language]}</p>
      <div class="platforms">${a.platforms.map(p=>`<span>${p==='Server'?t('server'):p}</span>`).join('')}</div>
      <div class="card-actions"><a class="download" href="${a.url}" target="_blank" rel="noopener noreferrer">${actionLabel(a)}</a>${a.page?`<a class="details-link" href="${a.page}">${t('details')}</a>`:`<button class="details-link" data-app="${a.name}" type="button">${alternatives(a).length ? t('both') : t('details')}</button>`}</div></div></article>`).join('');
}
function openDetails(a) {
  const lines = appDetails[a.name]?.[language === 'ar' ? 0 : 1] || [];
  $('#dialog-body').innerHTML = `<h2 class="dialog-title"><bdi dir="ltr">${a.name}</bdi></h2>${a[language] === profiles[a.name][language][0][0] ? "" : `<p class="summary">${a[language]}</p>`}${lines.length ? `<details class="features"><summary>${t("details")}</summary><ul class="feature-list">${lines.map(line => `<li>${line}</li>`).join("")}</ul></details>` : ""}<div class="platforms">${a.platforms.map(p => `<span>${p==='Server'?t('server'):p}</span>`).join('')}</div><div class="dialog-actions"><a class="download" target="_blank" rel="noopener noreferrer" href="${a.url}">${actionLabel(a)}</a>${!appDetails[a.name] || a.name === 'WizTree' ? '' : '<a target="_blank" rel="noopener noreferrer" href="' + (a.name === 'Screenbox' ? 'https://github.com/huynhsontung/Screenbox' : 'https://' + a.domain) + '">' + t('website') + '</a>'}</div>${comparison(a)}`;
  if (!$('#details').open) $('#details').showModal();
  $('#details').classList.toggle('comparing', !!$('#peer'));
  $('#details').scrollTop = 0;
  $('#close').focus({preventScroll:true});
}
$('#dialog-body').addEventListener('change', event => {
  if (event.target.id !== 'peer') return;
  const selected = apps.find(a => a.name === event.target.value);
  $('#peer-panel').innerHTML = comparePanel(selected, true);
});
$('#language').addEventListener('click',()=>{language=language==='ar'?'en':'ar';localStorage.setItem('toolbox-language',language);render()});
$('#search').addEventListener('input',render);
$('#platform-filter').addEventListener('click',e=>{
  const choice=e.target.closest('[data-platform]');
  if(!choice) return;
  $('#platform').value=choice.dataset.platform;
  $('#platform-filter').open=false;
  render();
  $('#platform-trigger').focus();
});
document.addEventListener('click',e=>{
  if(!$('#platform-filter').contains(e.target)) $('#platform-filter').open=false;
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#platform-filter').open) {
    $('#platform-filter').open=false;
    $('#platform-trigger').focus();
  }
});
$('#categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;topic='all';render()}});
$('#apps').addEventListener('click',e=>{
  if(e.target.closest('a')) return;
  const card=e.target.closest('[data-card]');
  if(!card) return;
  const app=apps.find(a=>a.name===card.dataset.card);
  if(app.page) { window.location.href=app.page; return; }
  openDetails(app);
});
$('#details').addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT') return;
  if(e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
  e.preventDefault();
  const links=$('#dialog-body').querySelectorAll('.dialog-actions a');
  links[e.key==='ArrowRight'?0:1]?.focus();
});
$('#close').addEventListener('click',()=>$('#details').close());
$('#details').addEventListener('click',e=>{
  if(e.target!==e.currentTarget) return;
  const r=e.currentTarget.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) e.currentTarget.close();
});
render();
