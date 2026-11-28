const slideCleanup = new WeakMap();

export function selectSlidingTab(button) {
  const doc=button.ownerDocument;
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


