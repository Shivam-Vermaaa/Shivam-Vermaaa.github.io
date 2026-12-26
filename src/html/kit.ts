export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const two = (n: number) => String(n).padStart(2, '0');
export const lines = (s: string) => s.split('\n').map(esc).join('<br>');

type Len = number | string;
const len = (v: Len) => (typeof v === 'number' ? v + 'px' : v);
/** A share of the drawing's width, plus an optional pixel offset. */
export const u = (share: number, px = 0) => (px ? `calc(${+(share * 100).toFixed(1)}cqw + ${px}px)` : `${+(share * 100).toFixed(1)}cqw`);
const pos = (x: Len, y: Len, w: Len, h: Len) => `left:${len(x)};top:${len(y)};width:${len(w)};height:${len(h)}`;

/** Drawings are decoration: every fact in them is also in the caption beside them. */
export const box = (cls: string, x: Len, y: Len, w: Len, h: Len, kids = '') => `<div class="bx ${cls}" style="${pos(x, y, w, h)}">${kids}</div>`;
export const bar = (x: Len, y: Len, w: Len, h: number, tone: string) => `<i class="br ${tone}" style="${pos(x, y, w, h)}"></i>`;
export const rows = (x: Len, y: number, widths: string[], tone: string) => widths.map((w, i) => bar(x, y + i * 16, w, 4, tone)).join('');
export const cap = (x: Len, y: Len, text: string, cls = '') => `<span class="cp ${cls}" style="left:${len(x)};top:${len(y)}">${lines(text)}</span>`;

const EXT = `<svg class="ext" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M1.5 8.5l7-7M3 1.5h5.5V7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
export const live = (url: string, name: string) => `<a class="btn btn-1" href="${url}" target="_blank" rel="noopener">VISIT LIVE SITE ${EXT}<span class="sr">: ${esc(name)}, opens in a new tab</span></a>`;
export const openFile = (slug: string, name: string) => `<button class="btn btn-2" type="button" data-file="${slug}" aria-haspopup="dialog">OPEN SYSTEM FILE<span class="sr">: ${esc(name)}</span></button>`;
export const tags = (t: string[]) => `<ul class="tags">${t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

interface Pic { name: string; widths: number[]; sizes: string; w: number; h: number; alt: string; cls?: string; eager?: boolean }
export const pic = ({ name, widths, sizes, w, h, alt, cls = '', eager }: Pic) => {
  const set = (ext: string) => widths.map(x => `/src/img/${name}-${x}.${ext} ${x}w`).join(', ');
  return `<picture class="${cls}"><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="/src/img/${name}-${widths[1]}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
};
