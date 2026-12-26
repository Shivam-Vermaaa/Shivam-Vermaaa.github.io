import { startForm } from './form';
import { startUi } from './ui';

startUi();
startForm();
// The page is complete without movement, so it loads last and only for people who want it.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const move = () => { if (!calm.matches) void import('./motion').then(m => m.startMotion()); };
move();
calm.addEventListener('change', move, { once: true });
