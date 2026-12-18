const catalogFilterKey = 'toolbox-filter-layout';
let catalogFilterView = localStorage.getItem(catalogFilterKey) === 'buttons' ? 'buttons' : 'sidebar';
let expandedCategory = null;
let categoryMenuAnchor = null;
const filterMobile = matchMedia('(max-width: 900px)');
const filterCopy = {
 en:{browse:'Browse categories',sidebar:'Sidebar',buttons:'Category buttons',layout:'Category layout',all:'All apps',allIn:'All in this category',clear:'Clear category',expand:'Expand',collapse:'Collapse',close:'Close categories'},
 ar:{browse:'تصفح التصنيفات',sidebar:'القائمة الجانبية',buttons:'أزرار التصنيفات',layout:'طريقة عرض التصنيفات',all:'كل التطبيقات',allIn:'كل تطبيقات التصنيف',clear:'مسح التصنيف',expand:'توسيع',collapse:'طي',close:'إغلاق التصنيفات'}
};
const categoryPaths = {
 all:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 storage:'M3 6h7l2 3h9v12H3z M3 9V4h7l2 2',
 drives:'M4 4h16v16H4z M7 15h10 M15 17h2',
 media:'M5 3h14v18H5z M10 8l6 4-6 4z',
 documents:'M6 2h8l4 4v16H6z M14 2v5h5 M9 12h6m-6 4h6',
 notes:'M5 3h14v18H5z M3 7h4m-4 5h4m-4 5h4 M10 8h5m-5 4h5',
 creative:'M4 20l2-7L17 2l5 5-11 11z M14 5l5 5',
 capture:'M3 7h5l2-3h4l2 3h5v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 desktop:'M2 3h20v14H2z M12 17v4m-5 0h10',
 system:'M12 3v3m0 12v3M3 12h3m12 0h3 M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2 M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 hardware:'M6 6h12v12H6z M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4',
 security:'M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 12l3 3 5-6',
 communication:'M3 3h18v13H9l-6 5z M7 7h10m-10 5h6',
 development:'M8 5l-6 7 6 7m8-14 6 7-6 7m-3-16-2 20',
 virtualization:'M4 4h12v12H4z M8 8h12v12H8z',
 remote:'M2 3h16v12H2z M8 15v4m-4 0h8 M16 13h6v9h-6z',
 games:'M7 6h10q3 0 4 6l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-6 4-6 M6 11h4m-2-2v4 M16 10h.01m2 3h.01',
 ai:'M6 6h12v13H6z M12 2v4m-3 5v2m6-2v2M2 10v5m20-5v5 M9 16h6',
 browsers:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3q-7 9 0 18 7-9 0-18',
 engines:'M12 2l10 6v9l-10 5-10-5V8z M2 8l10 6 10-6 M12 14v8',
 education:'M2 8l10-5 10 5-10 5z M6 11v7q6 4 12 0v-7',
 finance:'M3 5h18v16H3z M3 9h18 M7 13h2m4 0h4m-10 4h2m4 0h4'
};
function filterIcon(key) {
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(categoryPaths[key]||categoryPaths.storage)+'"/></svg>';
}
function filterBaseApps() {
 const query=$('#search').value.trim().toLowerCase();
 return apps.filter(a=>onPlatform(a)&&[a.name,a.en,a.ar,a.aliases||'',...Object.values(sections[a.category]),...Object.values(topics[a.topic]),...(a.cost?Object.values(a.cost):[]),...(browserSupport[a.name]||[])].some(text=>text.toLowerCase().includes(query)));
}
function categoryTopics(key) {
 return Object.keys(topics).filter(id=>apps.some(a=>a.category===key&&a.topic===id&&onPlatform(a)));
}
function categoryChoices(key,base) {
 const copy=filterCopy[language];
 return ['all',...categoryTopics(key)].map(id=>{
  const count=base.filter(a=>a.category===key&&(id==='all'||a.topic===id)).length;
  const label=id==='all'?copy.allIn:topics[id][language];
  return '<button type="button" data-choose-category="'+key+'" data-choose-topic="'+id+'" aria-pressed="'+(category===key&&topic===id)+'"><span>'+label+'</span><small>'+count+'</small></button>';
 }).join('');
}
function moveCategoryTree() {
 const drawer=$('#category-drawer');
 if(!filterMobile.matches&&drawer.open)drawer.close();
 const host=filterMobile.matches?$('#drawer-categories'):$('#sidebar-categories');
 if($('#categories').parentNode!==host)host.append($('#categories'));
}
function renderCatalogFilters() {
 const copy=filterCopy[language],base=filterBaseApps(),sidebar=$('#filter-sidebar');
 const scroll=sidebar.scrollTop,drawerScroll=$('#category-drawer').scrollTop;
 $('#catalog-layout').dataset.filters=catalogFilterView;
 sidebar.hidden=catalogFilterView!=='sidebar';
 $('#category-grid').hidden=catalogFilterView!=='buttons';
 $('#browse-categories').hidden=catalogFilterView!=='sidebar';
 $('#browse-categories').innerHTML=filterIcon('all')+'<span>'+copy.browse+'</span>';
 $('#sidebar-title').textContent=$('#drawer-title').textContent=copy.browse;
 $('#close-categories').setAttribute('aria-label',copy.close);
 $('#filter-views').setAttribute('aria-label',copy.layout);
 document.querySelectorAll('[data-filter-view]').forEach(button=>{
  button.setAttribute('aria-pressed',String(button.dataset.filterView===catalogFilterView));
  const icon=button.dataset.filterView==='sidebar'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>':filterIcon('all');
  button.innerHTML=icon+'<span>'+copy[button.dataset.filterView]+'</span>';
 });
 $('#categories').setAttribute('aria-label',copy.browse);
 $('#categories').innerHTML='<button type="button" class="tree-all" data-choose-category="all" data-choose-topic="all" aria-pressed="'+(category==='all')+'">'+filterIcon('all')+'<span>'+copy.all+'</span><small>'+base.length+'</small></button>'+
 Object.keys(sections).map(key=>{
  const open=expandedCategory===key,count=base.filter(a=>a.category===key).length;
  return '<div class="tree-group"><div class="tree-row"><button type="button" class="tree-category" data-choose-category="'+key+'" data-choose-topic="all" aria-pressed="'+(category===key)+'">'+filterIcon(key)+'<span>'+t(key)+'</span><small>'+count+'</small></button><button type="button" class="tree-expand" data-expand-category="'+key+'" aria-expanded="'+open+'" aria-controls="tree-'+key+'" aria-label="'+(open?copy.collapse:copy.expand)+' '+t(key)+'"><span aria-hidden="true">'+(open?'−':'+')+'</span></button></div><div class="tree-topics" id="tree-'+key+'" '+(open?'':'hidden')+'>'+(open?categoryChoices(key,base):'')+'</div></div>';
 }).join('');
 $('#category-grid').innerHTML='<button type="button" class="filter-tile" data-choose-category="all" data-choose-topic="all" aria-pressed="'+(category==='all')+'">'+filterIcon('all')+'<span>'+copy.all+'</span><small>'+base.length+'</small></button>'+
 Object.keys(sections).map(key=>'<button type="button" class="filter-tile" data-open-category="'+key+'" aria-haspopup="dialog" aria-expanded="false" aria-controls="category-menu" aria-pressed="'+(category===key)+'">'+filterIcon(key)+'<span>'+t(key)+'</span><small>'+base.filter(a=>a.category===key).length+'</small></button>').join('');
 const active=$('#active-category');active.hidden=category==='all';
 active.innerHTML=category==='all'?'':'<span>'+t(category)+(topic==='all'?'':'<span class="selection-separator" aria-hidden="true">/</span>'+topics[topic][language])+'</span><button type="button" id="clear-category">'+copy.clear+'<span aria-hidden="true"> ×</span></button>';
 moveCategoryTree();sidebar.scrollTop=scroll;$('#category-drawer').scrollTop=drawerScroll;
}
function closeCategoryMenu() {
 const menu=$('#category-menu');
 if(menu.matches(':popover-open'))menu.hidePopover();
 if(categoryMenuAnchor)categoryMenuAnchor.setAttribute('aria-expanded','false');
 categoryMenuAnchor=null;
}
function chooseCategory(key,specific,origin) {
 const drawerOpen=$('#category-drawer').open;
 const source=origin.closest('#category-menu')?'grid':origin.closest('#categories')?'tree':catalogFilterView==='sidebar'?'tree':'grid';
 closeCategoryMenu();category=key;topic=specific;expandedCategory=key==='all'?null:key;render();
 if(drawerOpen){$('#category-drawer').close();$('#browse-categories').focus({preventScroll:true});return;}
 if(filterMobile.matches&&catalogFilterView==='sidebar'){$('#browse-categories').focus({preventScroll:true});return;}
 const host=source==='tree'?$('#categories'):$('#category-grid');
 const selector=source==='tree'?'[data-choose-category="'+key+'"][data-choose-topic="'+specific+'"]':key==='all'?'[data-choose-category="all"]':'[data-open-category="'+key+'"]';
 (host.querySelector(selector)||$('#search')).focus({preventScroll:true});
}
function positionCategoryMenu() {
 const menu=$('#category-menu');
 if(!categoryMenuAnchor||!menu.matches(':popover-open'))return;
 const box=categoryMenuAnchor.getBoundingClientRect(),width=Math.min(340,innerWidth-24);
 menu.style.width=width+'px';menu.style.maxHeight=Math.min(420,innerHeight-32)+'px';
 const height=menu.getBoundingClientRect().height,left=document.documentElement.dir==='rtl'?box.right-width:box.left;
 menu.style.left=Math.max(12,Math.min(left,innerWidth-width-12))+'px';
 menu.style.top=Math.max(12,Math.min(box.bottom+6,innerHeight-height-12))+'px';
}
function openCategoryMenu(key,button) {
 if(categoryMenuAnchor===button&&$('#category-menu').matches(':popover-open')){closeCategoryMenu();return;}
 closeCategoryMenu();categoryMenuAnchor=button;$('#platform-filter').open=false;
 $('#category-menu').innerHTML='<h3 id="category-menu-title">'+t(key)+'</h3>'+categoryChoices(key,filterBaseApps());
 $('#category-menu').showPopover();button.setAttribute('aria-expanded','true');positionCategoryMenu();
 ($('#category-menu [aria-pressed=true]')||$('#category-menu button'))?.focus({preventScroll:true});
}
function setupCatalogFilters() {
 for(const host of [$('#categories'),$('#category-grid'),$('#category-menu')]){
  host.addEventListener('click',event=>{
   const choose=event.target.closest('[data-choose-category]');
   if(choose){chooseCategory(choose.dataset.chooseCategory,choose.dataset.chooseTopic,choose);return;}
   const expand=event.target.closest('[data-expand-category]');
   if(expand){const key=expand.dataset.expandCategory;expandedCategory=expandedCategory===key?null:key;renderCatalogFilters();$('[data-expand-category="'+key+'"]').focus({preventScroll:true});return;}
   const open=event.target.closest('[data-open-category]');
   if(open)openCategoryMenu(open.dataset.openCategory,open);
  });
 }
 $('#active-category').addEventListener('click',event=>{if(event.target.closest('#clear-category'))chooseCategory('all','all',event.target);});
 $('#filter-views').addEventListener('click',event=>{
  const button=event.target.closest('[data-filter-view]');if(!button)return;
  closeCategoryMenu();catalogFilterView=button.dataset.filterView;localStorage.setItem(catalogFilterKey,catalogFilterView);renderCatalogFilters();
  $('[data-filter-view="'+catalogFilterView+'"]').focus({preventScroll:true});
 });
 $('#browse-categories').addEventListener('click',()=>{
  closeCategoryMenu();$('#platform-filter').open=false;$('#category-drawer').showModal();
  ($('#categories [aria-pressed=true]')||$('#categories button')).focus({preventScroll:true});
 });
 $('#close-categories').addEventListener('click',()=>$('#category-drawer').close());
 $('#category-drawer').addEventListener('close',()=>{if(filterMobile.matches&&catalogFilterView==='sidebar')$('#browse-categories').focus({preventScroll:true});});
 $('#category-drawer').addEventListener('click',event=>{
  if(event.target!==$('#category-drawer'))return;const box=event.target.getBoundingClientRect();
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)event.target.close();
 });
 $('#category-menu').addEventListener('toggle',event=>{if(event.newState==='closed'&&categoryMenuAnchor){categoryMenuAnchor.setAttribute('aria-expanded','false');categoryMenuAnchor=null;}});
 $('#category-menu').addEventListener('keydown',event=>{
  const buttons=[...$('#category-menu').querySelectorAll('button')],index=buttons.indexOf(document.activeElement);
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();buttons[(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}
  if(event.key==='Escape'){event.preventDefault();const anchor=categoryMenuAnchor;closeCategoryMenu();anchor?.focus({preventScroll:true});}
 });
 filterMobile.addEventListener('change',()=>{closeCategoryMenu();moveCategoryTree();});
 window.addEventListener('resize',positionCategoryMenu);
 window.addEventListener('scroll',positionCategoryMenu,{passive:true});
 $('#language').addEventListener('click',closeCategoryMenu);
 $('#search').addEventListener('input',closeCategoryMenu);
 $('#platform-filter').addEventListener('click',closeCategoryMenu);
}
