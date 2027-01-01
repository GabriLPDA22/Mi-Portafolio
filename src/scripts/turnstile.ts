/** Cloudflare Turnstile para la carta de contacto (el servidor comprueba el token en contact.php). */

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
}
type TurnstileWindow = Window & { turnstile?: TurnstileApi; __onTurnstile?: () => void };

let turnstileScript: Promise<TurnstileApi> | null = null;

/** Carga el script de Turnstile una sola vez, y solo cuando alguien usa el formulario (no afecta a la carga). */
function loadTurnstile(): Promise<TurnstileApi> {
  const w = window as TurnstileWindow;
  if (w.turnstile) return Promise.resolve(w.turnstile);
  turnstileScript ??= new Promise<TurnstileApi>((resolve, reject) => {
    w.__onTurnstile = () => resolve(w.turnstile!);
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__onTurnstile';
    script.async = true;
    script.onerror = () => {
      turnstileScript = null; // se puede reintentar
      script.remove();
      reject(new Error('turnstile_load'));
    };
    document.head.append(script);
  });
  return turnstileScript;
}

/**
 * Widget de Turnstile del formulario. Se renderiza invisible ("interaction-only": solo aparece si
 * Cloudflare necesita que la persona haga clic) y genera el token en segundo plano mientras se
 * rellena el formulario. Cada token vale para un único envío.
 */
export function createTurnstile(container: HTMLElement, sitekey: string, language: string) {
  let widgetId: string | null = null;
  let api: TurnstileApi | null = null;
  let token: string | null = null;
  let waiters: ((t: string | null) => void)[] = [];
  const settle = (t: string | null) => {
    token = t;
    waiters.splice(0).forEach((w) => w(t));
  };

  const start = async () => {
    if (widgetId !== null) return;
    try {
      api = await loadTurnstile();
      if (widgetId !== null) return; // dos llamadas a la vez
      widgetId = api.render(container, {
        sitekey,
        action: 'contact',
        theme: 'dark',
        language,
        appearance: 'interaction-only',
        callback: (t: string) => settle(t),
        'expired-callback': () => {
          token = null;
          if (widgetId !== null) api?.reset(widgetId);
        },
        'error-callback': () => settle(null),
      });
    } catch {
      settle(null);
    }
  };

  return {
    start,
    /** Token listo para enviar (espera a que Turnstile termine, como mucho `timeout` ms). */
    async token(timeout = 20000): Promise<string | null> {
      await start();
      if (token) return token;
      return new Promise((resolve) => {
        const timer = window.setTimeout(() => {
          waiters = waiters.filter((w) => w !== done);
          resolve(null);
        }, timeout);
        const done = (t: string | null) => {
          window.clearTimeout(timer);
          resolve(t);
        };
        waiters.push(done);
      });
    },
    /** Tras cada envío: el token ya se ha gastado, se pide otro. */
    reset() {
      token = null;
      if (api && widgetId !== null) api.reset(widgetId);
    },
  };
}
