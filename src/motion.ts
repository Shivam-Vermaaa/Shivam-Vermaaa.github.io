import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Everything follows the normal page scroll. Nothing pins the page, and every element
// ends exactly where the design places it.
export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: 'none' });
  const list = gsap.utils.toArray<HTMLElement>;
  const once = (trigger: Element, start = 'top 80%') => ({ trigger, start, once: true });
  const scrub = (trigger: Element, start: string, end: string) => ({ trigger, start, end, scrub: true as const });

  gsap.matchMedia().add({ wide: '(min-width: 1024px)', mid: '(min-width: 768px)', ok: '(prefers-reduced-motion: no-preference)' }, ctx => {
    const { wide, mid, ok } = ctx.conditions as Record<string, boolean>;
    if (!ok) return;
    let ghost: HTMLElement | undefined;

    // Hero: three layers part. The name behind moves slowest, the portrait next, the name in front with the page.
    const hero = document.querySelector<HTMLElement>('.hero')!, part = scrub(hero, 'top top', 'bottom top');
    gsap.to('.first', { y: () => (wide ? hero.offsetHeight * .4 : 24), scrollTrigger: { ...part, invalidateOnRefresh: true } });
    gsap.to('.face', { y: () => (wide ? hero.offsetHeight * .15 : 10), scrollTrigger: { ...part, invalidateOnRefresh: true } });

    // The slit: plates arrive, frame the eyes, then meet.
    const eyes = document.querySelector<HTMLElement>('.eyes')!, lid = mid ? 88 : 44;
    gsap.timeline({ scrollTrigger: scrub(eyes, 'top bottom', 'bottom 10%') })
      .fromTo('.eyes img', { scale: 1.3 }, { scale: 1, duration: 5 }, 0)
      .fromTo('.lid.up', { y: -lid }, { y: 0, duration: 4 }, 0).fromTo('.lid.down', { y: lid }, { y: 0, duration: 4 }, 0)
      .to('.lid.up', { y: () => eyes.offsetHeight / 2 - lid, duration: 3 }, 6).to('.lid.down', { y: () => lid - eyes.offsetHeight / 2, duration: 3 }, 6);

    // Architecture: slabs rise in turn and the light reaches LIVE last.
    const slabs = document.querySelector('.slabs')!;
    if (wide) {
      gsap.timeline({ scrollTrigger: scrub(slabs, 'top 85%', 'bottom 95%') })
        .from('.slab', { yPercent: 101, duration: 2, stagger: 1, ease: 'power2.out' }, 0)
        .from('.channel', { scaleX: 0, duration: 6 }, 0)
        .fromTo('.slab.ti', { filter: 'brightness(.55)' }, { filter: 'brightness(1)', duration: 1 }, 5);
    } else gsap.from('.channel', { scaleY: 0, scrollTrigger: scrub(slabs, 'top 70%', 'bottom 70%') });

    // Projects: papers slide in out of line, light runs down the seam and through the drawing, the result rises.
    list('.story').forEach(story => {
      const q = gsap.utils.selector(story), [problem] = q('.problem'), [system] = q('.system'), [result] = q('.result');
      gsap.from(q('.result .draw'), { y: 24, duration: .8, ease: 'power3.out', scrollTrigger: once(result, 'top 75%') });
      gsap.fromTo(q('.result .ti'), { filter: 'brightness(.7)' }, { filter: 'brightness(1)', duration: .8, clearProps: 'filter', scrollTrigger: once(result, 'top 75%') });
      if (!mid) return;
      gsap.from(q('.problem .draw > .bx'), { x: i => [-72, 48, 96, 40][i % 4], y: i => [40, 72, -48, 64][i % 4], scrollTrigger: scrub(problem, 'top 95%', 'top 35%') });
      const lines = q('.ln'), plates = q('.pl');
      gsap.timeline({ scrollTrigger: scrub(system, 'top 80%', 'bottom 85%') })
        .from(q('.seam'), { scaleY: 0, duration: 1 }, 0)
        .from(plates, { opacity: 0, duration: .3, stagger: .7 / plates.length }, 0)
        .from(lines, { scaleX: i => (lines[i].classList.contains('h') ? 0 : 1), scaleY: i => (lines[i].classList.contains('v') ? 0 : 1), duration: .3, stagger: .7 / lines.length }, 0);
    });

    // Colour arrives with the personal projects.
    list('.shot').forEach(shot => {
      shot.classList.add('graphite');
      ScrollTrigger.create({ ...once(shot, 'top 55%'), onEnter: () => shot.classList.remove('graphite') });
    });
    // SecurVault: the secret passes through the light and comes out as cipher text.
    if (mid) {
      const secret = document.querySelector<HTMLElement>('.secret')!, wall = document.querySelector<HTMLElement>('.boundary')!;
      ghost = secret.firstElementChild!.cloneNode(true) as HTMLElement;
      ghost.className = 'ghost';
      ghost.setAttribute('aria-hidden', 'true');
      secret.append(ghost);
      gsap.timeline({ scrollTrigger: { ...scrub(wall, 'top 85%', 'bottom 90%'), invalidateOnRefresh: true } })
        .fromTo(ghost, { x: 0 }, { x: () => wall.offsetWidth / 2 }, 0)
        .fromTo('.cipher span', { x: () => -wall.offsetWidth / 2 }, { x: 0 }, 0);
    }

    gsap.fromTo('.row', { '--drawn': 0 }, { '--drawn': 1, duration: .8, stagger: .08, ease: 'power2.out', scrollTrigger: once(document.querySelector('.systems')!) });

    const plan = document.querySelector('.plan')!;
    if (wide) {
      gsap.timeline({ scrollTrigger: once(plan, 'top 65%') })
        .fromTo('.room', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .7, stagger: .1, ease: 'power3.inOut', clearProps: 'clipPath' })
        .from('.gen .door', { scaleY: 0, duration: .4, ease: 'power2.out' })
        .from('.plan .glow', { opacity: 0, duration: .6 }, '<');
      gsap.from('.skills h2', { y: 24, duration: .8, ease: 'power3.out', scrollTrigger: once(document.querySelector('.skills h2')!, 'top 95%') });
    } else list('.door').forEach(d => ScrollTrigger.create({ trigger: d, start: 'top 75%', toggleClass: { targets: d, className: 'lit' }, end: 'max' }));

    // Contact: the doors part and the thin slit becomes a band of light.
    const contact = document.querySelector('.contact')!;
    if (wide) {
      const gap = document.querySelector<HTMLElement>('.band')!.offsetWidth / 2;
      gsap.timeline({ scrollTrigger: scrub(contact, 'top 75%', 'top 15%') })
        .from(['.leaf', '.contact h2', '.direct'], { x: gap }, 0).from('.door-r', { x: -gap }, 0).from('.contact .glow', { opacity: 0 }, 0);
    } else gsap.from('.band', { scaleY: 0, scrollTrigger: scrub(contact, 'top 70%', 'top 20%') });

    return () => ghost?.remove();
  });

  addEventListener('page:resized', () => ScrollTrigger.refresh());
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
