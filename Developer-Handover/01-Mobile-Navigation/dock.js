/* V20 integration reference: mount only on the client, using the site's real data and router.
 * getNews reads the already loaded live query cache; no demo data or backend modifications.
 * Use existing modal history integration for browser Back.
 */
/* Directional chip transition: international and top news only. */
const dockChipTransitions=new WeakMap();
function cancelDockChipSlide(list){if(list)dockChipTransitions.get(list)?.();}
function slideDockChip(list,render,direction,reduced){
  cancelDockChipSlide(list);
  const old=list.firstElementChild;
  if(!old||reduced||typeof old.animate!=='function'){render();return}
  const listBox=list.getBoundingClientRect(),oldBox=old.getBoundingClientRect();
  render();
  const next=list.firstElementChild;
  if(!next)return;
  old.classList.add('dockChipSettled','dockChipOutgoing');
  next.classList.add('dockChipSettled');
  old.setAttribute('aria-hidden','true');old.inert=true;
  old.style.left=(oldBox.left-listBox.left-list.clientLeft)+'px';
  old.style.top=(oldBox.top-listBox.top-list.clientTop)+'px';
  old.style.width=oldBox.width+'px';
  list.append(old);
  const opt={duration:380,easing:'cubic-bezier(.3,.7,.2,1)'};
  const enter=next.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],opt);
  const exit=old.animate([{transform:'translateX(0)'},{transform:`translateX(${-direction*100}%)`}],opt);
  const finish=()=>{enter.onfinish=null;enter.cancel();exit.cancel();old.remove();dockChipTransitions.delete(list)};
  dockChipTransitions.set(list,finish);enter.onfinish=finish;
}

export function mountIlhamDock({mount,background,adapter}){
 if(!mount||!background||mount===background||background.contains(mount))throw Error('Mount must be outside inert background');
 for(const key of ['getNews','url','navigate','isHome'])if(typeof adapter[key]!=='function')throw Error('Missing adapter: '+key);
 if(mount.querySelector('#dock-layer'))throw Error('Dock already mounted');
 const icons={  dockFeed:'<circle cx="5" cy="19" r="1.5"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
  dockWorld:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  dockTop:'<circle cx="12" cy="12" r="2"/><path d="M7.8 8a6 6 0 0 0 0 8m8.4-8a6 6 0 0 1 0 8M4.7 5a10 10 0 0 0 0 14M19.3 5a10 10 0 0 1 0 14"/>',
  dockAnalysis:'<path d="M11 3a9 9 0 1 0 10 10H11V3Zm3 0v7h7a9 9 0 0 0-7-7Z"/>',
  dockDefense:'<path d="M5 4h14l2 6-9 11-9-11 2-6Zm4 6 3 3 3-3"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h12"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',};
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
const safe=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bn=n=>Number(n).toLocaleString('bn-BD',{useGrouping:false});

 const dockSections = [
  {route:'home', label:'ফিড', icon:'dockFeed'},
  {route:'section', section:'বিশ্ব', label:'আন্তর্জাতিক', icon:'dockWorld', layout:'compact', limit:5, chips:['আন্তর্জাতিক','আমেরিকা','এশিয়া','ইউরোপ','আফ্রিকা']},
  {route:'latest', label:'শীর্ষ সংবাদ', icon:'dockTop', layout:'ranked', limit:7, chips:['সর্বশেষ','সবচেয়ে পঠিত','সবচেয়ে আলোচিত']},
  {route:'section', section:'বিশ্লেষণ', label:'বিশ্লেষণ', icon:'dockAnalysis', layout:'compact', limit:6, chips:['বিশ্লেষণ','মতামত','এক্সপ্লেইনার']},
  {route:'section', section:'প্রতিরক্ষা', label:'সামরিক', icon:'dockDefense', layout:'compact', chips:[]}
];

 const media=matchMedia('(max-width:700px)'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const url=(route,param)=>adapter.url(route,param);
 let dockActive=0,dockChip=0,open=false,closing=false,expanded=false,resizeAnimation,timer,scrollY=0,focusBefore=null;
 function mobileDock(page,param) {
  const tabs = dockSections.map(({route,section,label,icon:symbol}, index)=>{
    const current=dockActive<0 ? page===route&&(!section||param===section) : index===dockActive;
    return '<a data-dock-tab="'+index+'" '+(index===0?'':'aria-controls="dock-sheet" aria-expanded="false" ')+'href="'+url(route,section)+'"'+(current?' aria-current="page"':'')+'><span class="mobileDockIcon">'+icon(symbol)+'</span><span>'+label+'</span></a>';
  }).join('');
  return `<div id="dock-layer">
    <div class="dockScrim" data-dock-close hidden aria-hidden="true"></div>
    <section class="dockSheet" id="dock-sheet" hidden>
      <h2 class="dockSheetTitle" id="dock-title"></h2>
      <button type="button" class="dockClose" data-dock-close aria-label="বন্ধ করুন">${icon('close')}</button>
      <button type="button" class="dockHandle" aria-label="শিট বড় করুন" aria-expanded="false"><span></span></button>
      <div class="dockChips" role="group" aria-label="খবরের ধরন"></div>
      <div class="dockStories"></div>
      <div class="dockActions"><a class="dockMore"></a></div>
    </section>
    <nav class="mobileDock" aria-label="প্রধান বিভাগ">${tabs}</nav>
  </div>`;
}


 function dockRelativeTime(item,now=Date.now()){
  const raw=String(item.date||'');
  const stamp=Date.parse(/(?:Z|[+-]\d\d:\d\d)$/.test(raw)?raw:raw+'+06:00');
  if(!Number.isFinite(stamp))return '';
  const mins=Math.max(0,Math.floor((now-stamp)/60000));
  if(mins<1)return 'এইমাত্র';
  if(mins<60)return bn(mins)+' মিনিট আগে';
  const hours=Math.floor(mins/60);
  if(hours<24)return bn(hours)+' ঘণ্টা আগে';
  return bn(Math.floor(hours/24))+' দিন আগে';
}

 mount.insertAdjacentHTML('beforeend',mobileDock('home',''));
 const layer=mount.querySelector('#dock-layer'),sheet=layer.querySelector('.dockSheet'),scrim=layer.querySelector('.dockScrim'),chips=layer.querySelector('.dockChips'),list=layer.querySelector('.dockStories'),more=layer.querySelector('.dockMore'),handle=layer.querySelector('.dockHandle');
 const tabs=[...layer.querySelectorAll('[data-dock-tab]')];
 const abort=new AbortController(), opts={signal:abort.signal};
 function selectActive(i){tabs.forEach((tab,k)=>{if(k===i)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');if(k)tab.setAttribute('aria-expanded',String(open&&k===i))})}
 function renderStories(){
   cancelDockChipSlide(list);
   const section=dockSections[dockActive],key=section.chips[dockChip]||section.section;
   const rows=adapter.getNews({index:dockActive,chip:dockChip,category:key})||[];
   const items=rows.slice(0,section.limit??rows.length),ranked=section.layout==='ranked';
   list.replaceChildren();
   const group=document.createElement('div');group.className='dockStoryGroup'+(ranked?' dockRanked':'');
   items.forEach((item,i)=>{const a=document.createElement('a');a.className='dockStory';a.href=adapter.url('article',item.id);a.dataset.articleId=String(item.id);a.style.setProperty('--enter-delay',`${140+i*40}ms`);
     if(ranked){const rank=document.createElement('span');rank.className='dockRank';rank.setAttribute('aria-hidden','true');rank.textContent=bn(i+1);a.append(rank)}
     else if(item.image){const img=document.createElement('img');img.src=item.image;img.alt='';img.loading=i?'lazy':'eager';img.addEventListener('error',()=>{img.style.visibility='hidden'},{once:true});a.append(img)}
     else{const placeholder=document.createElement('span');placeholder.setAttribute('aria-hidden','true');a.append(placeholder)}
     const copy=document.createElement('div'),h=document.createElement('h3'),t=document.createElement('time');h.textContent=item.title;t.textContent=dockRelativeTime(item);if(item.date)t.dateTime=item.date;copy.append(h,t);a.append(copy);group.append(a)});
   if(items.length)list.append(group);else{const p=document.createElement('p');p.className='dockEmpty';const status=adapter.getStatus?.({index:dockActive,chip:dockChip});p.textContent=status==='loading'?'সংবাদ লোড হচ্ছে…':status==='error'?'সংবাদ লোড করা যায়নি।':'এই বিভাগে এখনো কোনো খবর নেই।';list.append(p)}
   const target=dockActive===1||dockActive===3?key:section.section;
   more.href=adapter.url(section.route,target);more.dataset.route=section.route;more.dataset.param=target||'';more.textContent=(ranked?'সব সর্বশেষ দেখুন':'সব দেখুন')+' ›';list.scrollTop=0;
 }
 function renderSection(){const section=dockSections[dockActive];layer.querySelector('#dock-title').textContent=section.label;chips.replaceChildren();section.chips.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.dataset.dockChip=String(i);b.setAttribute('aria-pressed',String(i===dockChip));b.textContent=label;chips.append(b)});chips.hidden=!section.chips.length;chips.scrollLeft=0;selectActive(dockActive);renderStories()}
 let previousInert=false;
 function finishClose(restore=true){cancelDockChipSlide(list);clearTimeout(timer);resizeAnimation?.cancel();resizeAnimation=null;closing=false;open=false;expanded=false;layer.classList.remove('is-open','is-closing');layer.removeAttribute('role');layer.removeAttribute('aria-modal');layer.removeAttribute('aria-labelledby');sheet.hidden=true;scrim.hidden=true;sheet.classList.remove('is-expanded');handle.setAttribute('aria-expanded','false');handle.setAttribute('aria-label','শিট বড় করুন');background.inert=previousInert;document.body.classList.remove('dockLocked');document.body.style.removeProperty('--dock-scroll');window.scrollTo(0,scrollY);selectActive(adapter.isHome()?0:dockActive);if(restore)focusBefore?.focus?.({preventScroll:true})}
 function close({immediate=false,restore=true}={}){if(!open&&!closing)return;open=false;closing=true;resizeAnimation?.cancel();if(immediate){finishClose(restore);return}layer.classList.add('is-closing');layer.classList.remove('is-open');clearTimeout(timer);timer=setTimeout(()=>finishClose(restore),motion.matches?10:240)}
 function show(i){if(!media.matches||closing||i===0||!dockSections[i])return;if(open&&dockActive===i){close();return}dockActive=i;dockChip=0;if(open){renderSection();return}focusBefore=document.activeElement;previousInert=background.inert;open=true;scrollY=window.scrollY;document.body.style.setProperty('--dock-scroll',`-${scrollY}px`);document.body.classList.add('dockLocked');background.inert=true;layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-labelledby','dock-title');sheet.hidden=false;scrim.hidden=false;layer.classList.add('is-open');renderSection();layer.querySelector('.dockClose').focus({preventScroll:true})}
 function toggleHeight(){if(!open||resizeAnimation)return;const oldTop=sheet.getBoundingClientRect().top;expanded=!expanded;sheet.classList.toggle('is-expanded',expanded);const distance=oldTop-sheet.getBoundingClientRect().top;handle.setAttribute('aria-expanded',String(expanded));handle.setAttribute('aria-label',expanded?'শিট ছোট করুন':'শিট বড় করুন');if(motion.matches)return;resizeAnimation=sheet.animate([{transform:`translateY(${distance}px)`},{transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.3,.8,.3,1)'});resizeAnimation.onfinish=()=>{resizeAnimation=null}}
 layer.addEventListener('click',e=>{const tab=e.target.closest('[data-dock-tab]');if(tab){e.preventDefault();const i=Number(tab.dataset.dockTab);if(i===0){close({immediate:true,restore:false});dockActive=0;selectActive(0);if(adapter.isHome())window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});else adapter.navigate('home')}else show(i);return}
 if(!open)return;if(e.target.closest('[data-dock-close]')){close();return}if(e.target.closest('.dockHandle')){toggleHeight();return}
 const chip=e.target.closest('[data-dock-chip]');if(chip){const i=Number(chip.dataset.dockChip);if(i!==dockChip){const previousChip=dockChip;dockChip=i;chips.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===chip)));if(dockActive===1||dockActive===2)slideDockChip(list,renderStories,i>previousChip?1:-1,motion.matches);else renderStories()}return}
 const link=e.target.closest('.dockStories a,.dockActions a');if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();close({immediate:true,restore:false});if(link.dataset.articleId)adapter.navigate('article',link.dataset.articleId);else adapter.navigate(link.dataset.route,link.dataset.param)}
 },opts);
 document.addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape'){e.preventDefault();close();return}if(e.key==='Tab'){const stops=[...layer.querySelectorAll('button,a[href]')].filter(el=>!el.closest('[hidden],[inert]')&&el.getClientRects().length);const i=stops.indexOf(document.activeElement);if(stops.length&&(i<0||(e.shiftKey?i===0:i===stops.length-1))){e.preventDefault();stops[e.shiftKey?stops.length-1:0].focus()}}},opts);
 media.addEventListener('change',()=>{if(!media.matches)close({immediate:true,restore:false})},opts);
 const unsubscribe=adapter.subscribe?.(()=>{if(open)renderStories()});
 const unsubscribeRoute=adapter.onRouteChange?.(()=>{if(open||closing)close({immediate:true,restore:false});selectActive(adapter.isHome()?0:dockActive)});
 return {open:show,close,refresh:()=>{if(open)renderStories()},destroy(){if(open||closing)finishClose(false);abort.abort();unsubscribe?.();unsubscribeRoute?.();layer.remove()}};
}
