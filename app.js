const translations={ar:{appsNav:'التطبيقات',settingsNav:'إعدادات ويندوز',eyebrow:'أدوات تستحق مكانًا على جهازك',title:'صندوق التطبيقات',lead:'مجموعة مختارة من التطبيقات للعمل والإبداع وكل ما بينهما. اكتشف ما يناسبك وحمّله من مصدره الرسمي.',browse:'استكشف المجموعة',collection:'كل الأدوات',search:'ابحث عن تطبيق...',platform:'النظام',allPlatforms:'كل الأنظمة',empty:'ما لقينا تطبيقات تطابق بحثك.',footer:'روابط مباشرة إلى المصادر الرسمية.',download:'التحميل',details:'التفاصيل',website:'الموقع الرسمي',all:'الكل',utility:'أدوات',creative:'إبداع',media:'وسائط',productivity:'إنتاجية',games:'ألعاب',ai:'ذكاء اصطناعي',communication:'تواصل',development:'تطوير',browsers:'متصفحات',engines:'محركات الألعاب',count:'تطبيق',close:'إغلاق'},en:{appsNav:'Apps',settingsNav:'Windows settings',eyebrow:'Good tools deserve a place on your device',title:'The app toolbox',lead:'A collection of apps for work, creativity, and everything in between. Find what fits and download it from the official source.',browse:'Explore the collection',collection:'All tools',search:'Search for an app...',platform:'Platform',allPlatforms:'All platforms',empty:'No apps match your search.',footer:'Links lead to official sources.',download:'Download',details:'Details',website:'Official website',all:'All',utility:'Utilities',creative:'Creative',media:'Media',productivity:'Productivity',games:'Games',ai:'AI',communication:'Communication',development:'Development',browsers:'Browsers',engines:'Game engines',count:'apps',close:'Close'}};
Object.assign(translations.en, {desktop:'Desktop', storage:'Files & storage', documents:'Documents', virtualization:'Virtualization', remote:'Remote access', compare:'Compare similar tools', server:'Server', project:'View project', guide:'Setup guide'});
Object.assign(translations.ar, {desktop:'سطح المكتب', storage:'الملفات والتخزين', documents:'المستندات', virtualization:'الأنظمة الافتراضية', remote:'الوصول عن بُعد', compare:'مقارنة الأدوات المشابهة', server:'خادم', project:'عرض المشروع', guide:'دليل الإعداد'});

function monogram(name) {
  const initials = name.match(/[A-Z]/g)?.slice(0, 2).join('') || name[0];
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="15" fill="#c8b99f"/><text x="40" y="52" text-anchor="middle" font-family="Segoe UI" font-weight="bold" font-size="33" fill="#171819">${initials}</text></svg>`);
}
function actionLabel(a) {
  if (['Hyper-V','KVM','Chocolatey','Paperless-ngx'].includes(a.name)) return t('guide');
  if ((a.domain === 'github.com' && a.topic !== 'video') || a.name === 'XCP-ng') return t('project');
  return t('download');
}

function comparison(a) {
  const platform = $('#platform').value;
  const peers = apps.filter(other => a.topic && other.topic === a.topic && other !== a &&
    (platform === 'all' || other.platforms.includes(platform)));
  if (!peers.length) return '';
  return `<section class="comparison"><h3>${t('compare')}</h3>
    ${peers.map(other => `<button type="button" data-peer="${other.name}">
      <strong><bdi>${other.name}</bdi></strong> <small dir="ltr">${other.platforms.join(', ')}</small>
      <span>${other[language]}</span></button>`).join('')}
  </section>`;
}

const iconSources = {
  'Kinana': 'https://a-alosime.github.io/kinana/assets/32x32.png',
  'BeWidgets': 'https://store-images.s-microsoft.com/image/apps.62577.13779182234214969.dc7958d2-20a4-4bfe-b929-bdce5d70bfe7.ad4ebf98-50a0-4629-b2dd-94d4c000a5de?w=128&h=128',
  'Waraqa': 'https://store-images.s-microsoft.com/image/apps.58249.14552976185419968.20c34e8a-1097-474d-b72c-8d63f63cc895.5a580768-cadc-4189-a87e-c76632afb005?w=128&h=128',
  'Flow Launcher': 'https://www.google.com/s2/favicons?domain=flowlauncher.com&sz=128',
  'Deskflow': 'https://avatars.githubusercontent.com/deskflow?s=128',
  'UTM': 'https://avatars.githubusercontent.com/utmapp?s=128',
  'Mica For Everyone': 'https://avatars.githubusercontent.com/MicaForEveryone?s=128',
  'GlazeWM': 'https://avatars.githubusercontent.com/glzr-io?s=128',
  'Keyviz': 'https://www.google.com/s2/favicons?domain=keyviz.org&sz=128',

  'Godot': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/godot.svg',
  'Unity': 'https://cdn.simpleicons.org/unity/FFFFFF',
  'Unreal Engine': 'https://cdn.simpleicons.org/unrealengine/FFFFFF',
  'Blender': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/blender.svg',
  'draw.io': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/draw-io.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/git.svg',
  'Docker Desktop': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/docker.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/python.svg',
  'Wireshark': 'assets/wireshark.png',
  'Ladybird': 'assets/ladybird.png',
  'Talon': 'assets/talon-official.png',
  'MemTest64': 'https://tpucdn.com/download/images/111_icon-v1492680160.png',
  'GPU-Z': 'https://tpucdn.com/download/images/37_icon-v1795095291.png',
  'Firefox': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/firefox.svg',
  'Zen Browser': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/zen-browser.svg',
  'LibreWolf': 'assets/librewolf.svg',
  '7-Zip': 'https://cdn.simpleicons.org/7zip/FFFFFF',
  'WhatsApp': 'https://cdn.simpleicons.org/whatsapp/25D366',
  'Ubisoft Connect': 'https://cdn.jsdelivr.net/gh/AdmiringWorm/chocolatey-packages@c83e5c78e07916aca67a4eabb48fc5b81f17cef7/automatic/ubisoft-connect/icons/128x128.png',
  'EA app': 'https://cdn.simpleicons.org/ea/FF474C',
  'Epic Games Store': 'https://cdn.simpleicons.org/epicgames/FFFFFF',
  'DaVinci Resolve': 'assets/davinci-resolve.png',
  'Everything': 'https://cdn.jsdelivr.net/gh/chocolatey-community/chocolatey-packages@cf277846cf6b5436461ebd5f21b00efd67ee9910/icons/everything.png',
  'HandBrake': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/handbrake.svg',
  'Screenbox': 'https://raw.githubusercontent.com/huynhsontung/Screenbox/main/Screenbox/Assets/Square150x150Logo.scale-400.png',
  'Obsidian': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/obsidian.svg',
  'Stremio': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@main/svg/stremio.svg'
};
const noDescription = new Set(['WhatsApp','Telegram','Discord','ChatGPT','Claude','Google Antigravity','Gemini','Steam','Epic Games Store','GOG GALAXY','EA app','Ubisoft Connect','Battle.net','Xbox app']);
let language=localStorage.getItem('toolbox-language')==='en'?'en':'ar';let category='all';
const $=selector=>document.querySelector(selector);const categories=['all','utility','creative','media','productivity','games','ai','communication','development','browsers','engines','desktop','storage','documents','virtualization','remote'];
function t(key){return translations[language][key]}
function render(){document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i18n]').forEach(el=>el.innerHTML=t(el.dataset.i18n));$('#language').textContent=language==='ar'?'English':'العربية';$('#language').lang=language==='ar'?'en':'ar';$('#search').placeholder=t('search');$('#search').setAttribute('aria-label',t('search'));$('#close').setAttribute('aria-label',t('close'));$('#categories').setAttribute('aria-label',language==='ar'?'التصنيفات':'Categories');$('#categories').innerHTML=categories.map(c=>`<button type="button" class="category" data-category="${c}" aria-pressed="${category===c}">${t(c)}</button>`).join('');const query=$('#search').value.trim().toLocaleLowerCase();const platform=$('#platform').value;$('#platform-value').textContent=platform==='all'?t('allPlatforms'):platform==='Server'?t('server'):platform;document.querySelectorAll('[data-platform]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.platform===platform)));const results=apps.filter(a=>(category==='all'||a.category===category)&&(platform==='all'||a.platforms.includes(platform))&&[a.name,a.ar,a.en,t(a.category)].some(v=>v.toLocaleLowerCase().includes(query)));$('#count').textContent=`${results.length} ${t('count')}`;$('#empty').hidden=results.length!==0;$('#apps').innerHTML=results.map(a=>`<article class="app-card" data-card="${a.name}"><div class="card-visual"><img class="app-icon" loading="lazy" src="${iconSources[a.name] || (a.domain==='github.com' ? monogram(a.name) : 'https://www.google.com/s2/favicons?domain=' + a.domain + '&sz=128')}" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="fallback-icon" hidden>${a.name[0]}</span></div><div class="card-body"><h3 class="card-title"><button class="card-open" type="button"><bdi dir="ltr">${a.name}</bdi></button></h3>${noDescription.has(a.name) ? '' : `<p class="card-description">${a[language]}</p>`}<div class="platforms">${a.platforms.map(p=>`<span>${p==='Server'?t('server'):p}</span>`).join('')}</div><div class="card-actions"><a class="download" href="${a.url}" target="_blank" rel="noopener noreferrer">${actionLabel(a)}</a>${a.page?`<a class="details-link" href="${a.page}">${t('details')}</a>`:`<button class="details-link" data-app="${a.name}" type="button">${t('details')}</button>`}</div></div></article>`).join('')}

function openDetails(a) {
  const lines = appDetails[a.name]?.[language === 'ar' ? 0 : 1] || [a[language]];
  $('#dialog-body').innerHTML = `<h2 class="dialog-title"><bdi dir="ltr">${a.name}</bdi></h2><ul class="feature-list">${lines.map(line => `<li>${line}</li>`).join('')}</ul><div class="platforms">${a.platforms.map(p => `<span>${p==='Server'?t('server'):p}</span>`).join('')}</div><div class="dialog-actions"><a class="download" target="_blank" rel="noopener noreferrer" href="${a.url}">${actionLabel(a)}</a>${a.topic && !appDetails[a.name] ? '' : '<a target="_blank" rel="noopener noreferrer" href="' + (a.name === 'Screenbox' ? 'https://github.com/huynhsontung/Screenbox' : 'https://' + a.domain) + '">' + t('website') + '</a>'}</div>${comparison(a)}`;
  if (!$('#details').open) $('#details').showModal();
  $('#details').scrollTop = 0;
  $('#close').focus({preventScroll:true});
}
$('#dialog-body').addEventListener('click', e => {
  const peer = e.target.closest('[data-peer]');
  if (peer) openDetails(apps.find(a => a.name === peer.dataset.peer));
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
$('#categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;render()}});
$('#apps').addEventListener('click',e=>{
  if(e.target.closest('a')) return;
  const card=e.target.closest('[data-card]');
  if(!card) return;
  const app=apps.find(a=>a.name===card.dataset.card);
  if(app.page) { window.location.href=app.page; return; }
  openDetails(app);
});
$('#details').addEventListener('keydown',e=>{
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
