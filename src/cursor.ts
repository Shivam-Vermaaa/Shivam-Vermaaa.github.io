import gsap from 'gsap';

const OPEN = 'OPEN TO AI ENGINEER ROLES';
const FACE = `<svg viewBox="0 0 64 64" width="36" height="36"><clipPath id="tag-clip"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#tag-clip)">
<path fill="#10B981" d="M0 0h64v64H0z"/><path fill="#161B1E" d="M6 66c1-12 12-15 26-15s25 3 26 15z"/><path fill="#A9B4B1" d="M25 42h14v11q-7 5-14 0z"/>
<circle cx="16.5" cy="33" r="3.5" fill="#A9B4B1"/><circle cx="47.5" cy="33" r="3.5" fill="#A9B4B1"/>
<path fill="#E6ECEA" d="M17 25c0-12 30-12 30 0v11c0 10-7 17-15 17s-15-7-15-17z"/>
<path fill="#161B1E" d="M17 32c1 3 2 5 4 6 3-2 7-2.500 11-2.500s8 .5 11 2.500c2-1 3-3 4-6v5c0 10-7 17-15 17s-15-7-15-17z"/>
<path fill="#fff" d="M24.500 40.500q7.500 2 15 0q-2 7-7.500 7t-7.500-7z"/>
<path fill="#161B1E" d="M15 30C12 14 21 7 33 7c11 0 18 8 16 23-2-2-3-5-3.500-9-8 1-16 0-22-3-4 3-6 7-6 11z"/>
<path fill="none" stroke="#161B1E" stroke-width="2" stroke-linecap="round" d="M22 25.500q3-2 6-.5M36 25q3-1.500 6 .5M22.500 31q2.500-3 5 0M36.500 31q2.500-3 5 0"/></g></svg>`;

/** What the tag says over an element: text, '' for the face alone, or null to hide it. */
function says(el: Element) {
  if (el.closest('.door-r, dialog, .cv')) return null;
  const link = el.closest('a, button'), href = link?.getAttribute('href') ?? '';
  if (href.endsWith('resume.pdf')) return 'VIEW RESUME';
  if (href === '#contact' || href.startsWith('mailto:')) return 'SAY HI';
  return !link && el.closest('.hero') ? OPEN : '';
}

/** A tag that trails the mouse. The normal pointer stays, and touch screens never get one. */
export function startCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tag = document.createElement('div');
  tag.className = 'tag';
  tag.setAttribute('aria-hidden', 'true');
  tag.innerHTML = `<div class="tag-in">${FACE}<div class="tag-text"><span></span></div></div>`;
  document.body.append(tag);
  const text = tag.querySelector('span')!;
  const x = gsap.quickTo(tag, 'x', { duration: .35, ease: 'power3' }), y = gsap.quickTo(tag, 'y', { duration: .35, ease: 'power3' });

  const hide = () => tag.classList.remove('shown');
  const read = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return hide();
    const words = says(e.target as Element);
    if (words) text.textContent = words;
    tag.classList.toggle('wide', !!words);
    if (words === null) hide();
    else if (!tag.classList.contains('shown')) {
      x(e.clientX, e.clientX);
      y(e.clientY, e.clientY);
      tag.classList.add('shown');
    }
  };
  addEventListener('pointerover', read, { passive: true });
  addEventListener('pointermove', e => {
    x(e.clientX);
    y(e.clientY);
    // Near the right or bottom edge it changes side, so it is never cut off.
    tag.classList.toggle('left', e.clientX > innerWidth - 300);
    tag.classList.toggle('up', e.clientY > innerHeight - 80);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
}
