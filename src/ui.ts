const all = <T extends Element = HTMLElement>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Heights changed: scroll effects must measure again. */
const resized = () => setTimeout(() => dispatchEvent(new Event('page:resized')), 320);

/** Native <dialog> traps focus, closes on Escape and returns focus to the button that opened it. */
function dialogs() {
  const menu = document.querySelector<HTMLDialogElement>('#menu')!;
  document.querySelector('.menu-open')!.addEventListener('click', () => menu.showModal());
  all('a', menu).forEach(a => a.addEventListener('click', () => menu.close()));
  matchMedia('(min-width: 768px)').addEventListener('change', () => menu.open && menu.close());
  all('[data-file]').forEach(b => b.addEventListener('click', () => {
    const file = document.getElementById('file-' + b.dataset.file) as HTMLDialogElement;
    file.showModal();
    file.scrollTop = 0;
  }));
  all<HTMLDialogElement>('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target === d || (e.target as Element).closest('[data-close]')) d.close();
  }));
}

/** Phone only: opens one item and closes the one before, keeping the tapped button where it is. */
function accordion(items: HTMLElement[], button: string) {
  const set = (item: HTMLElement, open: boolean) => {
    item.toggleAttribute('data-open', open);
    const b = item.querySelector(button)!;
    b.setAttribute('aria-expanded', String(open));
    const text = b.querySelector('.t');
    if (text) text.textContent = open ? 'CLOSE' : 'SEE HOW IT WORKS';
  };
  items.forEach(item => item.querySelector(button)!.addEventListener('click', () => {
    const open = !item.hasAttribute('data-open');
    const above = items.find(o => o !== item && o.hasAttribute('data-open') && o.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING);
    items.forEach(o => o !== item && set(o, false));
    set(item, open);
    // An open item higher up is about to shrink; follow this one to its new place.
    if (above || !open) setTimeout(() => {
      const top = item.getBoundingClientRect().top;
      if (top < 0 || top > innerHeight * .5) scrollBy({ top: top - 8, behavior: 'instant' });
    }, still() ? 0 : 310);
    resized();
  }));
}

function filters() {
  const rows = all('.row'), buttons = all('.filters button'), status = document.querySelector('#archive-count')!;
  let turn = 0;
  buttons.forEach(b => b.addEventListener('click', async () => {
    const mine = ++turn, kind = b.dataset.kind!;
    buttons.forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    const stays = (r: HTMLElement) => kind === 'all' || r.dataset.kinds!.split(' ').includes(kind);
    const shown = rows.filter(stays).length;
    status.textContent = `${shown} ${shown === 1 ? 'system' : 'systems'} shown`;
    const before = new Map(rows.filter(r => !r.hidden).map(r => [r, r.getBoundingClientRect().top]));
    if (!still()) {
      await Promise.all(rows.filter(r => !r.hidden && !stays(r)).map(r => r.animate({ opacity: [1, 0] }, { duration: 120, fill: 'forwards' }).finished));
      if (mine !== turn) return;
    }
    rows.forEach(r => { r.getAnimations().forEach(a => a.cancel()); r.hidden = !stays(r); });
    if (!still()) rows.filter(stays).forEach(r => {
      const from = before.get(r);
      r.animate(from === undefined ? { opacity: [0, 1] } : { translate: [`0 ${from - r.getBoundingClientRect().top}px`, '0 0'] }, { duration: 250, easing: 'cubic-bezier(.16,1,.3,1)' });
    });
    resized();
  }));
}

/** Marks the link of whatever crosses the middle of the screen. */
function spy(links: string, targets: [Element | null, string][]) {
  const byHash = new Map(all(links).map(a => [a.getAttribute('href')!, a]));
  const hashOf = new Map(targets.filter((t): t is [Element, string] => !!t[0]));
  const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(e => {
    byHash.forEach(a => a.removeAttribute('aria-current'));
    byHash.get(hashOf.get(e.target)!)?.setAttribute('aria-current', 'true');
  }), { rootMargin: '-50% 0px -49% 0px' });
  hashOf.forEach((_, el) => seen.observe(el));
}

function headerReturns() {
  const top = document.querySelector('.top')!, small = matchMedia('(max-width: 1023px)');
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - last) < 6) return;
    const back = small.matches && y > innerHeight;
    top.classList.toggle('back', back);
    top.classList.toggle('away', back && y > last);
    last = y;
  }, { passive: true });
}

export function startUi() {
  dialogs();
  accordion(all('.story'), '.how');
  accordion(all('.row'), 'button');
  filters();
  spy('.rail a', [[document.querySelector('.hero'), '#top'], ...all('main > section[id]').map(s => [s, '#' + s.id] as [Element, string])]);
  spy('.index a', [[document.querySelector('.head'), '#' + document.querySelector('.story')!.id], ...all('.projects > article').map(s => [s, '#' + s.id] as [Element, string])]);
  headerReturns();
}
