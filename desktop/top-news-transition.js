function installTopNewsSlide(doc){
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



for(const tabs of doc.querySelectorAll('[class*="__topNewsTabs"]')){
const buttons=[...tabs.querySelectorAll('button')],first=buttons[0];
if(buttons.length!==3||tabs.dataset.ilhamSlide)continue;
const list=tabs.nextElementSibling;if(!list||!list.className.includes('__topNewsList'))continue;
const sample=list.querySelector('a');if(!sample)continue;
const activeClass=[...first.classList].find(c=>/Active$/.test(c));
const viewport=doc.createElement('div');viewport.className='ilham-top-sliding-panes';
list.replaceWith(viewport);viewport.append(list);
const style=doc.createElement('style');style.textContent='.ilham-top-sliding-panes{position:relative;overflow:hidden;min-width:0}.ilham-top-sliding-pane[hidden]{display:none!important}.ilham-top-sliding-pane.is-leaving{position:absolute;inset:0 0 auto;width:100%;pointer-events:none}';doc.head.append(style);
const panels=[list],rows=[...list.children],count=rows.length;
for(let k=1;k<3;k++){
const pane=list.cloneNode(false);
const items=(k===1?popularStories():dockNews(2,2)).slice(0,count);
for(let n=0;n<items.length;n++){
const row=(rows[n]||rows[0]).cloneNode(true),link=row.matches('a')?row:row.querySelector('a');
if(!link)continue;
const title=link.querySelector('h1,h2,h3,h4,[class*="Title"],[class*="Headline"]')||[...link.querySelectorAll('span,p')].find(el=>el.textContent.trim().length>12);
if(title)title.textContent=items[n].title;else {const node=[...link.childNodes].find(x=>x.nodeType===3&&x.textContent.trim().length>12);if(node)node.textContent=items[n].title;else continue;}
link.href='https://ilhamnews.com/?s='+encodeURIComponent(items[n].title);pane.append(row);
}
if(!pane.children.length){const msg=doc.createElement('p');msg.textContent='এই বিভাগে এখনো কোনো সংবাদ নেই।';msg.style.padding='12px';pane.append(msg)}
viewport.append(pane);panels.push(pane);
}
tabs.dataset.ilhamSlide='1';tabs.setAttribute('role','tablist');
buttons.forEach((btn,k)=>{btn.id='ilham-top-tab-'+k;btn.setAttribute('role','tab');btn.setAttribute('aria-controls','ilham-top-pane-'+k);btn.setAttribute('aria-selected',String(k===0));btn.tabIndex=k===0?0:-1;const pane=panels[k];pane.id='ilham-top-pane-'+k;pane.classList.add('ilham-top-sliding-pane');pane.setAttribute('role','tabpanel');pane.setAttribute('aria-labelledby',btn.id);pane.hidden=k!==0;pane.inert=k!==0;btn.addEventListener('click',()=>{selectSlidingTab(btn);if(activeClass)buttons.forEach(b=>b.classList.toggle(activeClass,b===btn))});btn.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const n=event.key==='Home'?0:event.key==='End'?2:(k+(event.key==='ArrowRight'?1:-1)+3)%3;buttons[n].focus();buttons[n].click()})});
}
}
