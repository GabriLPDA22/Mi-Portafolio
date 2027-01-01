/** La carta: crece con el texto, se envía a contact.php y dice qué ha pasado. */
import type { HomeContent } from '@/data/home';
import { createTurnstile } from './turnstile';

type Errors = HomeContent['contact']['errors'];

const errorFor = (errors: Errors, status: number, code?: string) => {
  if (status === 429) return errors.rate;
  if (code === 'captcha') return errors.captcha;
  if (code === 'too_many_links') return errors.links;
  if (code === 'invalid') return errors.invalid;
  return errors.failed;
};

export function initContact() {
  const root = document.querySelector<HTMLElement>('[data-contact]');
  if (!root) return;
  const form = root.querySelector('form')!;
  const message = form.querySelector('textarea')!;
  const button = root.querySelector<HTMLButtonElement>('[data-send]')!;
  const error = root.querySelector<HTMLElement>('[data-error]')!;
  const sent = root.querySelector<HTMLElement>('[data-sent]')!;
  const errors = JSON.parse(root.dataset.errors!) as Errors;
  const locale = root.dataset.locale!;
  const send = button.textContent;
  const turnstile = createTurnstile(root.querySelector<HTMLElement>('[data-turnstile]')!, root.dataset.sitekey!, locale);

  // Turnstile empieza a trabajar al tocar la carta (no antes: no penaliza la carga)
  const warm = () => void turnstile.start();
  form.addEventListener('focusin', warm, { once: true });
  form.addEventListener('pointerdown', warm, { once: true });

  const grow = () => {
    message.style.height = 'auto';
    message.style.height = `${message.scrollHeight}px`;
  };
  message.addEventListener('input', grow);

  const setSending = (on: boolean) => {
    button.disabled = on;
    button.textContent = on ? button.dataset.sending! : send;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const letter = { name: field('name'), email: field('email'), message: field('message'), project: field('project'), website: field('website') };
    error.textContent = '';
    if (!letter.name || !letter.email || !letter.message) {
      error.textContent = errors.required;
      return;
    }
    setSending(true);
    try {
      const token = await turnstile.token();
      if (!token) {
        error.textContent = errors.captcha;
        return;
      }
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...letter, locale, token }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        error.textContent = errorFor(errors, response.status, body.error);
        return;
      }
      form.reset();
      grow();
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
      // Analítica (Umami): solo se cuenta el envío, nunca el contenido
      (window as unknown as { umami?: { track: (e: string) => void } }).umami?.track('contacto-enviado');
    } catch {
      error.textContent = errors.failed;
    } finally {
      turnstile.reset(); // el token solo vale una vez
      setSending(false);
    }
  });

  root.querySelector('[data-again]')!.addEventListener('click', () => {
    sent.hidden = true;
    form.hidden = false;
    form.querySelector('input')!.focus();
  });
}
