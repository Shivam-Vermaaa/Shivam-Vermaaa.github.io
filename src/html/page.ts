import { ABOUT, ALL, ARCHIVE, CLIENT, FILTERS, NAV, POHA, ROLE, SKILLS, SLABS, VAULT, type ClientProject, type Project } from '../content';
import { LINKS } from '../site';
import { PROBLEM, RESULT, SCHEMATIC } from './drawings';
import { esc, live, openFile, pic, tags, two } from './kit';

const TOTAL = two(ALL.length);
const count = (n: number, cls = 'num') => `<p class="${cls}">${two(n)} / ${TOTAL}</p>`;

const header = `
<header class="top">
  <a class="mark" href="#top">S. VERMA</a>
  <nav aria-label="Main"><ul>${NAV.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ul></nav>
  <button class="btn btn-2 menu-open" type="button" aria-haspopup="dialog">MENU</button>
</header>`;

const menu = `
<dialog class="menu" id="menu" aria-label="Menu">
  <div class="menu-top"><span class="mark">S. VERMA</span><button class="btn btn-2" type="button" data-close>CLOSE</button></div>
  <nav aria-label="Menu"><ul>${NAV.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ul></nav>
  <a class="btn btn-1" href="#contact">INITIATE CONTACT</a>
</dialog>`;

const rail = `
<nav class="rail" aria-label="Sections"><ul>${[['top', 'Start'], ...NAV].map(([id, label], i) => `<li><a href="#${id}"${i ? '' : ' aria-current="true"'}><span>${label}</span></a></li>`).join('')}</ul></nav>`;

const resume = LINKS.find(l => l.label === 'Resume')?.href;
const hero = `
<section class="hero" aria-labelledby="name">
  <div class="stage">
    <i class="glow"></i><i class="slit"></i>
    <h1 id="name"><span class="first"><span>SHIVAM</span></span> <span class="last"><span>VERMA</span></span></h1>
    ${pic({ name: 'portrait', widths: [480, 736, 1104, 1472], sizes: '(min-width: 1024px) 51vw, (min-width: 768px) 96vw, 155vw', w: 1472, h: 1482, cls: 'face', eager: true, alt: 'Portrait of Shivam Verma in a black jacket, looking to the left, lit in green from the right.' })}
    <div class="position"><p>${esc(ROLE)}</p>
      <div class="actions">${resume ? `<a class="btn btn-1 cv" href="${esc(resume)}" download="Shivam-Verma-Resume.pdf">DOWNLOAD RESUME</a>` : ''}<a class="btn btn-2" href="#deployments">VIEW DEPLOYMENTS</a><a class="btn btn-2" href="#contact">INITIATE CONTACT</a></div></div>
    <ul class="telemetry"><li class="on"><span>STATUS:</span> OPEN TO ROLES</li><li><span>AVAILABLE:</span> REMOTE OR RELOCATE · <b class="nb">ANY TIMEZONE</b></li><li><span>EXPERIENCE:</span> 2+ YRS</li><li><span>FOCUS:</span> LLM · RAG · FULL STACK</li><li class="cue" aria-hidden="true">SCROLL ↓</li></ul>
  </div>
</section>
<div class="eyes" aria-hidden="true">${pic({ name: 'eyes', widths: [720, 1440], sizes: '100vw', w: 1440, h: 201, alt: '' })}<i class="lid up"></i><i class="lid down"></i></div>`;

const about = `
<section class="about" id="architecture" aria-labelledby="h-about">
  <i class="glow"></i>
  <h2 id="h-about">FROM RAW <br class="m">PROMPT <br class="d">TO <br class="m">LIVE SYSTEM</h2>
  <div class="profile"><p>${esc(ABOUT)}</p><p class="mono">MCA, JS University</p></div>
  <ol class="slabs">${SLABS.map(([t, b], i) => `<li class="slab${i === 4 ? ' ti' : ''}"><h3>${t}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
  <i class="channel"></i>
</section>`;

const story = (p: ClientProject) => `
<article class="story" id="${p.slug}" aria-labelledby="t-${p.slug}">
  <div class="plate"><div class="plate-in">
    <header>${count(p.id)}<h3 id="t-${p.slug}">${esc(p.title).replace(/\S+-\S+/, w => `<span class="nb">${w}</span>`)}</h3></header>
    <p class="promise">${esc(p.promise)}</p>${tags(p.key)}${openFile(p.slug, p.short)}</div></div>
  <div class="beats">
    <div class="more" id="more-${p.slug}"><div class="more-in">
      <section class="beat problem"><div class="say"><h4>PROBLEM</h4><p>${esc(p.problem)}</p></div><div class="draw" aria-hidden="true">${PROBLEM[p.id]}</div></section>
      <section class="beat system"><i class="seam"></i><div class="say"><h4>SYSTEM</h4><p>${esc(p.system)}</p></div>
        <div class="schematic" role="img" aria-label="${esc(p.schematic)}">${SCHEMATIC[p.id]}</div>
        <ol class="flow">${p.flow.map(f => `<li>${esc(f)}</li>`).join('')}</ol></section></div></div>
    <section class="beat result"><i class="glow"></i><div class="say"><h4>RESULT</h4><p>${esc(p.result)}</p></div><div class="draw" aria-hidden="true">${RESULT[p.id]}</div></section>
    <div class="phone-end"><div class="only-open">${tags(p.key)}${openFile(p.slug, p.short)}</div>
      <button class="btn btn-2 how" type="button" aria-expanded="false" aria-controls="more-${p.slug}"><span class="t">SEE HOW IT WORKS</span><span class="sr">: ${esc(p.short)}</span><i class="plus"></i></button></div>
  </div>
</article>`;

const shot = (p: typeof POHA, inner: string, cls: string) => `<a class="shot ${cls}" href="${p.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${inner}</a>`;
const actions = (p: typeof POHA) => `<div class="actions">${live(p.url, p.short)}${openFile(p.slug, p.short)}</div>`;

const poha = `
<article class="poha" id="${POHA.slug}" aria-labelledby="t-${POHA.slug}">
  ${shot(POHA, pic({ name: 'poha', widths: [768, 1440], sizes: '73vw', w: 1440, h: 900, alt: '' }), 'wide')}
  ${shot(POHA, pic({ name: 'poha-phone', widths: [296, 592], sizes: '296px', w: 592, h: 1281, alt: '' }), 'tall')}
  <div class="who">${count(6)}<h3 id="t-${POHA.slug}">${POHA.title}</h3><p class="sub">${POHA.sub}</p></div>
  <div class="why"><p class="promise">${POHA.promise}</p>${tags(POHA.key)}</div>${actions(POHA)}
</article>`;

const vault = `
<article class="vault" id="${VAULT.slug}" aria-labelledby="t-${VAULT.slug}">
  <div class="who">${count(7)}<h3 id="t-${VAULT.slug}">${VAULT.title}</h3><p class="promise">${VAULT.promise}</p>${tags(VAULT.key)}${actions(VAULT)}</div>
  ${shot(VAULT, pic({ name: 'vault', widths: [768, 1440], sizes: '(min-width: 1024px) 62vw, 100vw', w: 1440, h: 690, alt: '' }), 'wide')}
  <div class="boundary"><i class="glow"></i>
    <div class="side"><h4>YOUR BROWSER</h4><p class="secret"><span>DATABASE_URL=<br>example-secret</span></p><p class="note">Encrypted here with your master password.</p></div>
    <i class="wall"></i>
    <div class="side far"><h4>SERVER AND DATABASE</h4><p class="cipher"><span>7hQ2mXc9Lw==:Rk41zPa0:<br>vN8sT3uYb6JdQe5oWf1ZgKx…</span></p><p class="note">Only the encrypted value is stored.</p></div></div>
</article>`;

const projects = `
<section class="projects" id="deployments" aria-labelledby="h-projects">
  <div class="head"><h2 id="h-projects">PRIMARY<br>DEPLOYMENTS</h2><p>Built for companies. Their names and data are blacked out.</p></div>
  <nav class="index" aria-label="Projects"><ol>${ALL.map((p, i) => `<li><a href="#${p.slug}"${i ? '' : ' aria-current="true"'}>${esc(p.short)}</a></li>`).join('')}</ol></nav>
  ${CLIENT.map(story).join('')}
  <div class="head personal"><h2>PERSONAL<br>PROJECTS</h2><p>My own work. Nothing is blacked out, and both are live.</p></div>
  ${poha}${vault}
</section>`;

const archive = `
<section class="archive" id="archive" aria-labelledby="h-archive">
  <div class="archive-top"><h2 id="h-archive">ADDITIONAL<br>SYSTEMS</h2>
    <div class="filters" role="group" aria-label="Filter systems">${FILTERS.map(([k, label], i) => `<button type="button" data-kind="${k}" aria-pressed="${!i}">${label} <span>${k === 'all' ? ARCHIVE.length : ARCHIVE.filter(a => a.kinds.includes(k)).length}</span></button>`).join('')}</div></div>
  <p class="sr" role="status" id="archive-count"></p>
  <ul class="systems">${ARCHIVE.map((a, i) => `<li class="row" data-kinds="${a.kinds.join(' ')}"><h3><span class="d">${esc(a.name)}</span><button class="m" type="button" aria-expanded="false" aria-controls="sys-${i}">${esc(a.name)}<i class="plus"></i></button></h3><div class="info" id="sys-${i}"><div><p>${esc(a.desc)}</p><p class="mono">${esc(a.stack)}</p></div></div></li>`).join('')}</ul>
</section>`;

const skills = `
<section class="skills" id="systems" aria-labelledby="h-skills">
  <h2 id="h-skills">CORE <br class="m">SYSTEMS</h2>
  <div class="plan"><i class="glow"></i>${SKILLS.map(([room, title, items]) => `<div class="room ${room}${room === 'gen' ? ' ti' : ''}"><h3>${esc(title)}</h3><ul>${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul><i class="door"></i></div>`).join('')}</div>
</section>`;

const field = (id: string, label: string, hint: string, auto: string, control: string) => `
<div class="field"><label for="${id}">${label}</label>${control.replace('$', `id="${id}" name="${id}" placeholder="${hint}" autocomplete="${auto}" required aria-describedby="${id}-help"`)}<p class="help" id="${id}-help">Required</p></div>`;

const contact = `
<section class="contact" id="contact" aria-labelledby="h-contact">
  <i class="glow"></i><i class="band"></i><i class="leaf"></i>
  <h2 id="h-contact">DIRECT<br><span aria-hidden="true">TRANS-<br>MISSION</span><span class="sr">TRANSMISSION</span></h2>
  <div class="door-r">
    <form id="form" novalidate>
      ${field('name', 'Name', 'Your name', 'name', '<input type="text" maxlength="100" $>')}
      ${field('email', 'Email', 'you@company.com', 'email', '<input type="email" maxlength="254" $>')}
      ${field('message', 'Message', 'What should we build?', 'off', '<textarea rows="4" maxlength="4000" $></textarea>')}
      <button class="btn btn-1" type="submit">SEND TRANSMISSION</button>
      <p class="status" role="alert"></p>
    </form>
    <div class="received" id="received" tabindex="-1" hidden><i></i><h3>TRANSMISSION RECEIVED</h3><p>Thank you. Your message has been sent.</p><button class="btn btn-2" type="button">SEND ANOTHER</button></div>
  </div>
  <div class="direct"><ul>${LINKS.map(l => (l.href ? `<li><a href="${esc(l.href)}"><b>${l.label}</b><span>${esc(l.text || l.href.replace(/^(https?:\/\/(www\.)?|mailto:|\/)/, '').replace(/\/$/, ''))}</span></a></li>` : `<li><b>${l.label}</b><span>${l.missing}</span></li>`)).join('')}</ul>
    <p>Shivam Verma, AI Engineer &amp; Full Stack Developer</p></div>
</section>`;

const drawer = (p: Project & { url?: string }) => `
<dialog class="drawer" id="file-${p.slug}" aria-labelledby="d-${p.slug}">
  <div class="drawer-in"><div class="drawer-top"><p>${esc(p.sub)}</p><button class="btn btn-2" type="button" data-close>CLOSE</button></div>
  <h2 id="d-${p.slug}">${esc(p.title)}</h2><ul class="facts">${p.detail.map(d => `<li>${esc(d)}</li>`).join('')}</ul>${tags(p.tech)}${p.url ? live(p.url, p.short) : ''}</div>
</dialog>`;

export const page = () => `<a class="skip" href="#main">Skip to content</a>${header}${rail}<main id="main">${hero}${about}${projects}${archive}${skills}${contact}</main>${menu}${ALL.map(drawer).join('')}`;
