/**
 * Textos de la portada en español e inglés. Los usan la página, la versión markdown para IA
 * y los datos estructurados: se cambian aquí y cambian en todas partes.
 * `**texto**` en las frases de la escena marca la parte que va en dorado.
 */
import type { Locale } from '@/lib/i18n';

export const LINKS = {
  cv: '/cv/Gabriel-Saiz-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/gabriel-saiz-de-la-maza-bajo-140370184/',
  github: 'https://github.com/GabriLPDA22',
  appStore: 'https://apps.apple.com/us/app/the-arch/id6753820007',
  sbh: 'https://sbhispanos.com',
  sbhEn: 'https://sbhispanos.com/en',
  huvegrym: 'https://huvegrym.es',
} as const;

export interface HomeContent {
  nav: { label: string; projects: string; experience: string; about: string; contact: string; open: string; close: string; cv: string; other: string; pause: string; play: string };
  hero: { lead: string; write: string; sbhPc: string; sbhPhone: string; huvegrymPhone: string };
  sbh: {
    /** Papel de Gabriel. Opcional: vacío, no se pinta. */
    role?: string;
    roleLabel: string;
    says: readonly [string, string, string];
    /** Rótulo que sale del fuego. Cada elemento es una línea en móvil; en PC va en una. */
    engraving: readonly string[];
    stack: string;
    cta: string;
    features: readonly { title: string; text: string; video: string }[];
    disclaimer: string;
  };
  arch: { lead: string; role: { term: string; text: string }; challenge: { term: string; text: string }; /** Lo que se hizo, cada parte con su tecnología. La última lleva el icono. */ passes: readonly { name: string; tech: string; text: string }[]; cta: string; iconAlt: string };
  huvegrym: { lead: string; cta: string; photoAlt: string };
  experience: { title: string; items: readonly { when: string; title: string; text: string }[] };
  about: { title: string; text: string; photoAlt: string };
  contact: {
    title: string;
    /** La carta, en el orden en que se lee. */
    hello: string;
    namePlaceholder: string;
    because: string;
    reasonLabel: string;
    reasons: { job: string; project: string; other: string };
    messageLabel: string;
    messagePlaceholder: string;
    reply: string;
    emailPlaceholder: string;
    send: string;
    sending: string;
    sentTitle: string;
    sentText: string;
    again: string;
    noJs: string;
    errors: { required: string; failed: string; captcha: string; rate: string; links: string; invalid: string };
  };
}

const content: Record<Locale, HomeContent> = {
  es: {
    nav: {
      label: 'Principal',
      projects: 'Proyectos',
      experience: 'Experiencia',
      about: 'Sobre mí',
      contact: 'Contacto',
      open: 'Abrir menú',
      close: 'Cerrar menú',
      cv: 'Descargar CV',
      other: 'English version',
      pause: 'Pausar animaciones',
      play: 'Reanudar animaciones',
    },
    hero: {
      lead: 'Desarrollador full-stack. Hago la web, la app y todo lo que va por detrás, y lo llevo hasta producción.',
      write: 'Escríbeme',
      sbhPc: 'Skull and Bones Hispanos en un ordenador',
      sbhPhone: 'Skull and Bones Hispanos en un móvil',
      huvegrymPhone: 'Huvegrym en un móvil',
    },
    sbh: {
      roleLabel: 'Mi papel',
      says: [
        'La web de la comunidad hispana del juego, **en español e inglés**',
        'Lee las noticias oficiales, **las traduce sola** y las publica en Discord',
        'Y detrás, un panel que **solo se abre con llave** de seguridad',
      ],
      engraving: ['Lo que tiene', 'dentro'],
      stack: 'Astro, TypeScript, Cloudflare Workers, D1, WebGL y la API de Discord',
      cta: 'Ver sbhispanos.com',
      features: [
        {
          title: 'Un montador que hace las cuentas',
          text: 'Eliges barco, cañones y mejoras sobre el plano, y el daño se calcula al momento. Las builds se comparan, se guardan y se publican.',
          video: 'El montador de builds, con el barco visto desde arriba',
        },
        {
          title: 'Un libro que se hojea',
          text: 'Las preguntas del juego, en un cuaderno que pasa página con el dedo o el ratón. Lo que manda la gente lo revisa el equipo antes de salir.',
          video: 'El cuaderno de preguntas pasando página',
        },
        {
          title: 'Ilustraciones que se mueven',
          text: 'Velas, lluvia y oleaje animados con WebGL sobre una imagen fija. En un equipo sin gráfica, o si pides menos movimiento, se adapta.',
          video: 'La portada animada del reportaje El Heraldo Abisal',
        },
      ],
      disclaimer: 'Hecha por y para la comunidad, con el apoyo de creadores partner del juego. No es una web oficial de Ubisoft; el arte del juego es suyo.',
    },
    arch: {
      lead: 'La plataforma de comunidad para Oxford University, publicada en la App Store.',
      role: { term: 'Mi papel', text: 'App iOS, API en .NET y panel de administración, en un equipo de dos.' },
      challenge: {
        term: 'El reto',
        text: 'Era mi primera publicación con Apple, y el proceso tiene muchos baches que no salen en su documentación. Los fui resolviendo uno a uno hasta dejarla publicada.',
      },
      passes: [
        { name: 'API', tech: '.NET 9 y PostgreSQL', text: 'El servidor del que tiran la app y el panel.' },
        { name: 'Panel', tech: 'Vue\u00a03', text: 'La administración de la plataforma, en la web.' },
        { name: 'Chat', tech: 'SignalR', text: 'Mensajes en tiempo real.' },
        { name: 'Pagos', tech: 'Stripe', text: 'Suscripciones, y compras dentro de la app.' },
        { name: 'Entradas', tech: 'Apple Wallet', text: 'Se guardan en la cartera del iPhone.' },
        { name: 'App iOS', tech: 'React Native y Expo', text: 'La app para iPhone, hasta dejarla publicada en la App Store.' },
      ],
      cta: 'Ver en la App Store',
      iconAlt: 'Icono de ARCH',
    },
    huvegrym: {
      lead: 'La web de una compañía de danza contemporánea, cuidada para que cargue rápido y se encuentre en Google',
      cta: 'Ver huvegrym.es',
      photoAlt: 'Dos bailarines de Huvegrym en un porté',
    },
    experience: {
      title: 'Experiencia',
      items: [
        {
          when: '2026',
          title: 'Publicación de apps en Deveco.it',
          text: 'Cuatro apps en App Store y Google Play, dos en React Native y dos en Flutter. Cada versión sube sola a las tiendas.',
        },
        {
          when: '2025 – 2026',
          title: 'Desarrollador web y móvil, independiente',
          text: 'ARCH en un equipo de dos, con pagos, chat en tiempo real y panel de administración, además de webs para clientes.',
        },
        {
          when: '2024 – 2025',
          title: 'Desarrollador web en GOLIVE Services',
          text: 'Proyectos en PHP y Symfony, mantenimiento de WordPress y Joomla, y servidores en AWS.',
        },
        {
          when: 'Formación',
          title: 'DAW y SMR',
          text: 'Desarrollo de Aplicaciones Web y Sistemas Microinformáticos y Redes, en el Centro San Valero de Zaragoza.',
        },
      ],
    },
    about: {
      title: 'Sobre mí',
      text: 'Soy Gabriel, de Zaragoza. Me gusta el producto entero, desde la base de datos hasta la pantalla que toca la gente. Busco un equipo donde aportar y seguir aprendiendo, aquí o en remoto.',
      photoAlt: 'Gabriel Saiz',
    },
    contact: {
      title: '¿Hablamos?',
      hello: 'Hola, Gabriel. Soy',
      namePlaceholder: 'tu nombre',
      because: 'y te escribo por',
      reasonLabel: 'Motivo',
      reasons: { job: 'un trabajo', project: 'un proyecto', other: 'otra cosa' },
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame lo que necesitas',
      reply: 'Respóndeme a',
      emailPlaceholder: 'tu email',
      send: 'Enviar',
      sending: 'Enviando…',
      sentTitle: 'Carta enviada',
      sentText: 'Gracias por escribirme. Te respondo al email que has puesto.',
      again: 'Escribir otra',
      noJs: 'Para enviar la carta hace falta JavaScript. También puedes escribirme por LinkedIn.',
      errors: {
        required: 'Faltan huecos por rellenar: tu nombre, el mensaje y tu email.',
        failed: 'No se ha podido enviar. Inténtalo de nuevo o escríbeme por LinkedIn.',
        captcha: 'No se ha podido comprobar que no eres un bot. Vuelve a intentarlo.',
        rate: 'Has enviado varias cartas seguidas. Prueba más tarde o escríbeme por LinkedIn.',
        links: 'El mensaje lleva demasiados enlaces. Deja dos como mucho y vuelve a enviarlo.',
        invalid: 'Revisa la carta: tu nombre, un email válido y un mensaje de al menos 10 caracteres.',
      },
    },
  },
  en: {
    nav: {
      label: 'Main',
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      open: 'Open menu',
      close: 'Close menu',
      cv: 'Download CV',
      other: 'Versión en español',
      pause: 'Pause animations',
      play: 'Resume animations',
    },
    hero: {
      lead: 'Full-stack developer. I build the website, the app and everything behind them, and take it all the way to production.',
      write: 'Write to me',
      sbhPc: 'Skull and Bones Hispanos on a computer',
      sbhPhone: 'Skull and Bones Hispanos on a phone',
      huvegrymPhone: 'Huvegrym on a phone',
    },
    sbh: {
      roleLabel: 'My role',
      says: [
        "The website of the game's Spanish-speaking community, **in Spanish and English**",
        'It reads the official news, **translates it on its own** and posts it to Discord',
        'And behind it, a panel that **only opens with a security key**',
      ],
      engraving: ["What's", 'inside'],
      stack: 'Astro, TypeScript, Cloudflare Workers, D1, WebGL and the Discord API',
      cta: 'Visit sbhispanos.com',
      features: [
        {
          title: 'A builder that does the maths',
          text: 'Pick a ship, cannons and upgrades on the plan, and the damage is worked out on the spot. Builds can be compared, saved and published.',
          video: 'The build planner, with the ship seen from above',
        },
        {
          title: 'A book you can leaf through',
          text: 'Questions about the game, in a notebook whose pages turn with a finger or the mouse. The team reviews what people send before it goes live.',
          video: 'The question notebook turning a page',
        },
        {
          title: 'Illustrations that move',
          text: 'Sails, rain and waves animated with WebGL over a still image. It adapts to devices without a graphics card, or if you ask for less motion.',
          video: 'The animated cover of the El Heraldo Abisal feature',
        },
      ],
      disclaimer: 'Made by and for the community, with the support of the game’s partner creators. Not an official Ubisoft website; game art belongs to Ubisoft.',
    },
    arch: {
      lead: 'The community platform for Oxford University, live on the App Store.',
      role: { term: 'My role', text: 'iOS app, .NET API and admin panel, in a two-person team.' },
      challenge: {
        term: 'The challenge',
        text: 'It was my first release with Apple, and the process has plenty of bumps that their documentation leaves out. I worked through them one by one until it was live.',
      },
      passes: [
        { name: 'API', tech: '.NET 9 and PostgreSQL', text: 'The server behind the app and the panel.' },
        { name: 'Panel', tech: 'Vue\u00a03', text: 'Platform administration, on the web.' },
        { name: 'Chat', tech: 'SignalR', text: 'Messages in real time.' },
        { name: 'Payments', tech: 'Stripe', text: 'Subscriptions, plus in-app purchases.' },
        { name: 'Tickets', tech: 'Apple Wallet', text: 'Saved to the wallet on your iPhone.' },
        { name: 'iOS app', tech: 'React Native and Expo', text: 'The iPhone app, all the way to the App Store.' },
      ],
      cta: 'View on the App Store',
      iconAlt: 'ARCH icon',
    },
    huvegrym: {
      lead: 'The website of a contemporary dance company, made to load fast and be found on Google',
      cta: 'Visit huvegrym.es',
      photoAlt: 'Two Huvegrym dancers in a lift',
    },
    experience: {
      title: 'Experience',
      items: [
        {
          when: '2026',
          title: 'App releases at Deveco.it',
          text: 'Four apps on the App Store and Google Play, two in React Native and two in Flutter. Every version uploads itself to the stores.',
        },
        {
          when: '2025 – 2026',
          title: 'Web and mobile developer, independent',
          text: 'ARCH in a two-person team, with payments, real-time chat and an admin panel, plus websites for clients.',
        },
        {
          when: '2024 – 2025',
          title: 'Web developer at GOLIVE Services',
          text: 'PHP and Symfony projects, WordPress and Joomla maintenance, and servers on AWS.',
        },
        {
          when: 'Education',
          title: 'Web development and IT systems',
          text: 'Two Spanish vocational degrees at Centro San Valero, Zaragoza: Web Application Development (DAW) and Computer Systems and Networks (SMR).',
        },
      ],
    },
    about: {
      title: 'About me',
      text: "I'm Gabriel, from Zaragoza, Spain. I like the whole product, from the database to the screen people touch. I'm looking for a team where I can contribute and keep learning, here or remotely.",
      photoAlt: 'Gabriel Saiz',
    },
    contact: {
      title: "Let's talk",
      hello: "Hi, Gabriel. I'm",
      namePlaceholder: 'your name',
      because: "and I'm writing about",
      reasonLabel: 'Reason',
      reasons: { job: 'a job', project: 'a project', other: 'something else' },
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me what you need',
      reply: 'Write back to',
      emailPlaceholder: 'your email',
      send: 'Send',
      sending: 'Sending…',
      sentTitle: 'Letter sent',
      sentText: "Thanks for writing. I'll reply to the email you gave me.",
      again: 'Write another',
      noJs: 'Sending the letter needs JavaScript. You can also reach me on LinkedIn.',
      errors: {
        required: 'There are blanks left to fill in: your name, the message and your email.',
        failed: "It couldn't be sent. Try again or message me on LinkedIn.",
        captcha: "We couldn't check that you're not a bot. Please try again.",
        rate: "You've sent several letters in a row. Try later or message me on LinkedIn.",
        links: 'The message has too many links. Keep two at most and send it again.',
        invalid: 'Check the letter: your name, a valid email and a message of at least 10 characters.',
      },
    },
  },
};

export const getHome = (locale: Locale): HomeContent => content[locale];

/** Quita las marcas de negrita de una frase (markdown, lectores). */
export const plain = (s: string) => s.replaceAll('**', '');
/** Trocea una frase por sus marcas: los impares van destacados. */
export const parts = (s: string) => s.split('**').map((text, i) => ({ text, strong: i % 2 === 1 }));
