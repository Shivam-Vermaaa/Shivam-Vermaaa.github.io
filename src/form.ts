// In development the form talks to a local test address that sends and stores nothing.
const TEST = import.meta.env.DEV && !import.meta.env.VITE_CONTACT_ENDPOINT;
const ENDPOINT: string = import.meta.env.VITE_CONTACT_ENDPOINT || (TEST ? '/__form-test' : '');

const RULES: Record<string, [test: (v: string) => boolean, message: string]> = {
  name: [v => v.length > 0, 'Enter your name'],
  email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Enter a full email address, like name@company.com'],
  message: [v => v.length > 0, 'Write a short message'],
};

export function startForm() {
  const form = document.querySelector<HTMLFormElement>('#form')!;
  const done = document.querySelector<HTMLElement>('#received')!;
  const status = form.querySelector<HTMLElement>('.status')!;
  const send = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const inputs = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')];

  const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const [test, message] = RULES[el.name], good = test(el.value.trim());
    const field = el.closest<HTMLElement>('.field')!;
    field.dataset.state = good ? 'good' : 'bad';
    el.setAttribute('aria-invalid', String(!good));
    field.querySelector('.help')!.textContent = good ? 'Looks good' : message;
    return good;
  };
  const reset = () => {
    form.reset();
    inputs.forEach(el => {
      const field = el.closest<HTMLElement>('.field')!;
      delete field.dataset.state;
      el.removeAttribute('aria-invalid');
      field.querySelector('.help')!.textContent = 'Required';
    });
  };

  inputs.forEach(el => {
    el.addEventListener('blur', () => { if (el.value.trim()) check(el); });
    el.addEventListener('input', () => { if (el.closest<HTMLElement>('.field')!.dataset.state) check(el); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = '';
    const wrong = inputs.filter(el => !check(el));
    if (wrong.length) return wrong[0].focus();
    if (!ENDPOINT) {
      status.textContent = 'This form is not connected yet, so nothing was sent. Your message is still here.';
      return;
    }
    send.disabled = true;
    send.textContent = 'SENDING';
    try {
      const body = JSON.stringify(Object.fromEntries(inputs.map(el => [el.name, el.value.trim()])));
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(String(res.status));
      document.querySelector('.band')!.classList.add('pulse');
      if (TEST) done.querySelector('p')!.textContent = 'Local test: this is what visitors will see. Nothing was sent.';
      reset();
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      status.textContent = 'Your message was not sent. It is still here, so please try again.';
    } finally {
      send.disabled = false;
      send.textContent = 'SEND TRANSMISSION';
    }
  });
  done.querySelector('button')!.addEventListener('click', () => {
    document.querySelector('.band')!.classList.remove('pulse');
    done.hidden = true;
    form.hidden = false;
    inputs[0].focus();
  });
}
