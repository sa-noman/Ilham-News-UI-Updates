function installRegionSlide(doc){
const slideCleanup = new WeakMap();

function selectSlidingTab(button) {
  const tabList = button.parentElement;
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const current = tabs.find(tab=>tab.getAttribute('aria-selected')==='true');
  if (button===current) return;

  const outgoing = doc.getElementById(current.getAttribute('aria-controls'));
  const incoming = doc.getElementById(button.getAttribute('aria-controls'));
  const viewport = incoming.parentElement;
  slideCleanup.get(viewport)?.();

  const direction = tabs.indexOf(button)>tabs.indexOf(current) ? 1 : -1;
  current.setAttribute('aria-selected','false');
  current.tabIndex = -1;
  button.setAttribute('aria-selected','true');
  button.tabIndex = 0;
  outgoing.inert = true;
  incoming.hidden = false;
  incoming.inert = false;

  if (doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    outgoing.hidden = true;
    return;
  }

  viewport.style.minHeight = outgoing.offsetHeight+'px';
  outgoing.classList.add('is-leaving');
  const options = {duration:380,easing:'cubic-bezier(.3,.7,.2,1)'};
  const enter = incoming.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],options);
  const exit = outgoing.animate([{transform:'translateX(0)'},{transform:`translateX(${direction*-100}%)`}],options);
  const finish = () => {
    enter.onfinish = null;
    enter.cancel();
    exit.cancel();
    outgoing.hidden = true;
    outgoing.classList.remove('is-leaving');
    viewport.style.removeProperty('min-height');
    slideCleanup.delete(viewport);
  };
  slideCleanup.set(viewport,finish);
  enter.onfinish = finish;
}


const tabs=doc.querySelector('[class*="__regionTabs"]');if(!tabs||tabs.dataset.ilhamSlide)return;
const list=tabs.nextElementSibling;if(!list||!list.className.includes('__topNewsList'))return;
const buttons=[...tabs.querySelectorAll('button')];if(buttons.length!==5)return;
const activeClass=[...buttons[0].classList].find(c=>c.endsWith('__topNewsTabActive'));
const prefix=activeClass.slice(0,-'topNewsTabActive'.length);
const sample=list.querySelector('[class*="__regionThumbWrap"]')?.closest('a');
if(!sample)return;
const viewport=doc.createElement('div');viewport.className='ilham-region-sliding-panes';
list.replaceWith(viewport);viewport.append(list);
const style=doc.createElement('style');style.textContent='.ilham-region-sliding-panes{position:relative;overflow:hidden;min-width:0}.ilham-region-sliding-pane[hidden]{display:none!important}.ilham-region-sliding-pane.is-leaving{position:absolute;inset:0 0 auto;width:100%;pointer-events:none}';doc.head.append(style);
tabs.dataset.ilhamSlide='1';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','অঞ্চল');
const panels=[list];
const keys=['আন্তর্জাতিক','আমেরিকা','এশিয়া','ইউরোপ','আফ্রিকা'];
const imageCache=new Map();
function thumb(url,img){if(!url)return;if(!imageCache.has(url))imageCache.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('image');return r.blob()}).then(blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)})).catch(()=>null));imageCache.get(url).then(data=>{if(data)img.src=data;else img.closest('[class*="__regionThumbWrap"]')?.remove()})}
for(let k=1;k<buttons.length;k++){
 const pane=list.cloneNode(false);
 for(const item of select(keys[k]).slice(0,list.children.length)){
  const row=sample.cloneNode(true);row.href='https://ilhamnews.com/?s='+encodeURIComponent(item.title);
  row.querySelector('[class*="__regionHeadline"]').textContent=item.title;
  row.querySelector('[class*="__hCardMeta"]').textContent=dockRelativeTime(item);
  const img=row.querySelector('img');img.removeAttribute('srcset');img.removeAttribute('src');img.alt=item.title;thumb(item.image,img);pane.append(row);
 }
 viewport.append(pane);panels.push(pane);
}
buttons.forEach((btn,k)=>{btn.id='ilham-region-tab-'+k;btn.setAttribute('role','tab');btn.setAttribute('aria-controls','ilham-region-pane-'+k);btn.setAttribute('aria-selected',String(k===0));btn.tabIndex=k===0?0:-1;const pane=panels[k];pane.id='ilham-region-pane-'+k;pane.classList.add('ilham-region-sliding-pane');pane.setAttribute('role','tabpanel');pane.setAttribute('aria-labelledby',btn.id);pane.hidden=k!==0;pane.inert=k!==0;btn.addEventListener('click',()=>{selectSlidingTab(btn);buttons.forEach(b=>b.classList.toggle(activeClass,b===btn))});btn.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const n=event.key==='Home'?0:event.key==='End'?buttons.length-1:(k+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[n].focus();buttons[n].click()})});
}
