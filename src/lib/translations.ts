export const translations = {
  es: {
    // Header
    nav: {
      services: 'Capacidades',
      pricing: 'Tarifas',
      projects: 'Proyectos',
      process: 'Forma de trabajar',
      about: 'Sobre mí',
      comments: 'Comentarios',
      contact: 'Contacto',
    },
    // Hero
    hero: {
      name: 'Gabriel Saiz',
      title: 'Desarrollador Full-Stack',
      titleAccent: 'Full-Stack',
      lineOne: 'Full-Stack',
      lineTwo: 'Developer',
      headline: 'Apps y webs en producción, con foco en producto.',
      availability: 'Abierto a oportunidades',
      subtitle: 'Full-stack con experiencia real en móvil, web y backend. Busco un equipo donde aportar y seguir creciendo.',
      ctaPrimary: 'Hablar conmigo',
      ctaSecondary: 'Ver proyectos',
      ctaCv: 'Descargar CV',
      proof: '.NET · Vue · Astro · React Native · Zaragoza / Remoto',
      vibeQuote: 'Un mejor yo cada día',
      vibeAlt: 'Good vibes only',
    },
    // Services
    services: {
      title: 'CAPACIDADES',
      headline: 'En qué soy fuerte',
      subtitle: 'Stack y áreas donde he entregado producto real, no demos.',
      ribbon: 'APPS MÓVILES  ·  WEB & DASHBOARDS  ·  BACKEND  ·  INFRA & DEVOPS  ·  UX & PERFORMANCE',
      items: [
        {
          id: 'mobile',
          title: 'Apps móviles',
          description: 'Aplicaciones nativas iOS y Android con una única base de código. Rendimiento nativo, desarrollo ágil.',
          bullets: [
            'React Native + Expo SDK',
            'Push notifications & deep linking',
            'Integración APIs nativas',
            'App Store & Play Store',
            'OTA updates',
          ],
          chips: ['React Native', 'Expo', 'TypeScript'],
          cta: 'Cómo trabajo',
        },
        {
          id: 'web',
          title: 'Web & dashboards',
          description: 'Aplicaciones web modernas, SPAs y paneles admin con las mejores prácticas.',
          bullets: [
            'SSG y SSR optimizados',
            'Dashboards interactivos',
            'Autenticación y roles',
          ],
          chips: ['Astro', 'Vue.js', 'Tailwind'],
          cta: 'Ver ejemplos',
        },
        {
          id: 'backend',
          title: 'Backend & APIs',
          description: 'Arquitecturas escalables y APIs robustas. Clean Architecture y patrones enterprise.',
          bullets: [
            'APIs REST y tiempo real',
            'Autenticación JWT/OAuth',
            'Integración pagos (Stripe)',
          ],
          chips: ['.NET 9', 'PostgreSQL', 'SignalR'],
          cta: 'Solicitar info',
        },
        {
          id: 'devops',
          title: 'Infra & DevOps',
          description: 'Despliegues automatizados, contenedores y cloud. Tu código en producción sin fricciones.',
          bullets: [
            'CI/CD pipelines',
            'Contenedores Docker',
            'AWS / cloud setup',
          ],
          chips: ['Docker', 'AWS', 'GitHub Actions'],
          cta: 'Hablemos',
        },
        {
          id: 'performance',
          title: 'UX & performance',
          description: 'Optimización de Core Web Vitals, SEO técnico y experiencia de usuario que convierte.',
          bullets: [
            'Auditorías Lighthouse',
            'Core Web Vitals',
            'SEO técnico avanzado',
          ],
          chips: ['Lighthouse', 'Web Vitals', 'SEO'],
          cta: 'Ver proceso',
        },
        {
          id: 'maintenance',
          title: 'Soporte & mantenimiento',
          description: 'Tu producto siempre actualizado, seguro y funcionando. Respuesta rápida ante incidencias.',
          bullets: [
            'Monitorización 24/7',
            'Updates de seguridad',
            'Soporte prioritario',
          ],
          chips: ['SLA', 'Monitoring', 'Hotfixes'],
          cta: 'Ver planes',
        },
      ],
    },
    // Projects
    projects: {
      title: 'PROYECTOS',
      headline: 'Trabajo real en producción',
      subtitle: 'Proyectos que están funcionando hoy, con usuarios reales.',
      items: [
        {
          id: 'arch',
          title: 'ARCH',
          subtitle: 'Plataforma de comunidad para Oxford University',
          description: 'App iOS completa con backend escalable y panel de administración.',
          bullets: [
            'App iOS con React Native + Expo',
            'Tickets digitales con Apple Wallet',
            'Chat en tiempo real (SignalR)',
            'Pagos y suscripciones (Stripe)',
            'Panel admin y moderación cloud',
          ],
          chips: ['.NET 9', 'PostgreSQL', 'AWS', 'Stripe', 'React Native', 'Expo'],
          cta: 'Descargar en App Store',
          secondaryCta: 'Solicitar detalles',
        },
        {
          id: 'huvegrym',
          title: 'Huvegrym',
          subtitle: 'Web para escuela de danza',
          description: 'Optimizada para SEO y rendimiento (Core Web Vitals).',
          bullets: [
            'Diseño y desarrollo web moderno',
            'Mobile-first y responsive',
            'Core Web Vitals optimizados',
            'SEO técnico avanzado',
            'Formularios de contacto',
          ],
          chips: ['HTML', 'CSS', 'JavaScript', 'SEO', 'UI/UX'],
          cta: 'Ver sitio web',
        },
        {
          id: 'tarot-divinidad',
          title: 'Tarot Divinidad 000',
          subtitle: 'Web con sistema de reservas para consultas de tarot',
          description: 'Sitio para cliente con reservas vía Calendly sincronizadas con Google Calendar y opción por WhatsApp.',
          bullets: [
            'Reservas online con Calendly integrado',
            'Sincronización automática con Google Calendar',
            'Reservas alternativas por WhatsApp',
            'Diseño atmosférico y elegante',
            'Desarrollado con Astro (rendimiento máximo)',
          ],
          chips: ['Astro', 'Calendly', 'Google Calendar', 'WhatsApp', 'SEO'],
          cta: 'Ver sitio web',
        },
      ],
    },
    // About
    about: {
      title: 'SOBRE MÍ',
      headline: 'Quién hay detrás del código',
      role: 'Desarrollador web y móvil',
      subtitle: 'Construyo productos digitales en producción, con foco en rendimiento y mantenibilidad.',
      favorites: 'Parte del stack que utilizo en proyectos reales',
      bullets: [
        'Producto y negocio primero',
        'Código mantenible y limpio',
        'Comunicación clara y entregas continuas',
      ],
      cta: 'Contactar',
    },
    // Experience
    experience: {
      title: 'TRAYECTORIA',
      headline: 'Experiencia real, en producción',
      subtitle: 'Apps publicadas, clientes reales y pipelines que despliegan solos. Esto es lo que he construido hasta ahora.',
      items: [
        {
          id: 'deveco',
          role: 'Publicación de apps & CI/CD',
          company: 'Deveco.it',
          url: 'https://deveco.it/es/',
          period: '2026',
          location: 'Zaragoza',
          description: 'Colaboración con el equipo de Deveco.it para llevar 4 aplicaciones móviles a App Store y Google Play.',
          bullets: [
            '2 apps en React Native publicadas con Expo (EAS)',
            '2 apps en Flutter publicadas con Codemagic',
            'CI/CD totalmente automatizado: cada build sube sola a App Store Connect y Google Play Console',
          ],
          chips: ['Expo EAS', 'Flutter', 'Codemagic', 'CI/CD'],
        },
        {
          id: 'freelance',
          role: 'Desarrollador Web & Mobile',
          company: 'Independiente',
          period: '2025 — 2026',
          location: 'Zaragoza · Remoto',
          description: 'Desarrollo end-to-end de productos digitales: de la idea a la publicación en stores.',
          bullets: [
            'ARCH: app social para iOS (React Native + Expo) publicada en App Store, desarrollada en un equipo de dos',
            'Suscripciones premium con Stripe y compras in-app en iOS',
            'Mensajería en tiempo real con SignalR y backend .NET 9 + PostgreSQL en producción',
            'Panel de administración en Vue 3 + TypeScript e integración con Apple Wallet',
          ],
          chips: ['React Native', '.NET 9', 'Stripe', 'SignalR', 'Vue 3'],
        },
        {
          id: 'golive',
          role: 'Desarrollador Web',
          company: 'GOLIVE Services',
          url: 'https://www.onegolive.com/',
          period: '2024 — 2025',
          location: 'Zaragoza',
          description: 'Formación dual desarrollando y manteniendo proyectos web para clientes en producción.',
          bullets: [
            'Proyectos web end-to-end con PHP y Symfony, de requisitos a despliegue',
            'Mantenimiento y evolución de sitios WordPress y Joomla en producción',
            'Despliegue y administración de infraestructura en AWS: instancias, dominios y SSL',
          ],
          chips: ['Symfony', 'WordPress', 'AWS'],
        },
      ],
    },
    // Pricing
    // Results
    results: {
      title: 'CÓMO TRABAJO',
      headline: 'Claro, iterativo y con foco en producto.',
      subtitle: 'Así encajo en un equipo: comunicación directa y entregas que se pueden mantener.',
      items: {
        communication: {
          title: 'Comunicación clara',
          text: 'Feedback continuo, sin jerga innecesaria y con contexto para decidir.',
        },
        iterations: {
          title: 'Iteraciones cortas',
          text: 'Prefiero entregas pequeñas y frecuentes a big-bangs opacos.',
        },
        code: {
          title: 'Código mantenible',
          text: 'Arquitectura limpia y decisiones pensadas para el largo plazo.',
        },
        product: {
          title: 'Producto antes que features',
          text: 'No construyo por construir. Cada decisión tiene un porqué.',
        },
      },
    },
    // FAQ
    // Comments
    comments: {
      tag: 'Comentarios',
      headline: 'Lo que dicen',
      subtitle: 'Opiniones reales de personas reales.',
      empty: 'Aún no hay comentarios. ¡Sé el primero!',
      loginPrompt: 'Inicia sesión para comentar',
      loginBtn: 'Continuar con Google',
      logout: 'Cerrar sesión',
      placeholder: '¿Qué te parece el portfolio?',
      submit: 'Publicar',
      submitting: 'Publicando...',
      successTitle: '¡Comentario publicado!',
      verified: '✓ Google',
    },
    // Contact
    contact: {
      title: 'CONTACTO',
      headline: '¿Hablamos?',
      role: 'Full-Stack Developer',
      subtitle: 'Si tienes una vacante, colaboración o simplemente quieres conectar, escríbeme. Respondo en menos de 24h.',
      badges: {
        response: 'Respuesta <24h',
        free: 'Abierto a roles',
        noCommitment: 'Zaragoza / Remoto',
      },
      form: {
        title: 'Escríbeme',
        description: 'Ofertas, feedback o una charla técnica: me encanta escuchar.',
        name: 'Nombre *',
        email: 'Email *',
        project: 'Motivo',
        projectOptions: {
          select: 'Selecciona una opción',
          mobile: 'Oferta de empleo',
          web: 'Colaboración / proyecto',
          ecommerce: 'Networking',
          saas: 'Feedback técnico',
          consulting: 'Otro',
          other: 'Otro',
        },
        message: 'Mensaje *',
        messagePlaceholder: 'Cuéntame el rol, el stack o por qué escribes...',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        success: {
          title: '¡Mensaje enviado!',
          message: 'Gracias por escribir. Te respondo en menos de 24 horas.',
          again: 'Enviar otro mensaje',
        },
        error: 'Por favor, completa todos los campos obligatorios.',
        support: 'Si tienes problemas, puedes escribirme directamente a',
        directEmail: '¿Prefieres email directo?',
        social: 'Redes sociales',
        includes: 'También puedes encontrarme en',
        includesItems: [
          'LinkedIn',
          'GitHub',
          'Email directo',
          'Este portfolio',
        ],
      },
    },
    // Footer
    footer: {
      copyright: 'Todos los derechos reservados.',
    },
    // Legal hub (shared layout)
    legalHub: {
      title: 'Legal',
      description:
        'Información legal sobre el sitio gabrielcodes.dev: privacidad, aviso legal y condiciones de uso.',
      documents: 'Documentos legales',
      onThisPage: 'En esta página',
      privacy: 'Política de Privacidad',
      legalNotice: 'Aviso Legal',
    },
    // Privacy Policy
    privacy: {
      title: 'Política de Privacidad',
      lastUpdated: 'Última actualización',
      sections: {
        responsible: {
          title: '1. Responsable del tratamiento',
          description: 'El responsable del tratamiento de los datos personales es:',
          name: 'Nombre',
          email: 'Email',
          website: 'Sitio web',
        },
        dataCollected: {
          title: '2. Datos que recopilamos',
          description: 'En este sitio web recopilamos los siguientes datos:',
          contactForm: {
            title: '2.1. Datos del formulario de contacto',
            description: 'Cuando utilizas el formulario de contacto, recopilamos:',
            items: ['Nombre', 'Dirección de correo electrónico', 'Mensaje', 'Tipo de proyecto (opcional)'],
            note: 'Los datos se envían a mi propio servidor y me llegan por correo (a través de Formspree, como servicio de envío) solo para poder responderte; no se guardan en ninguna base de datos. Para frenar el spam, el formulario usa Cloudflare Turnstile, que comprueba que no eres un bot, y guarda un identificador anónimo de tu IP (hash irreversible) para limitar envíos, que se elimina a las 24 horas.',
          },
          cookies: {
            title: '2.2. Cookies y almacenamiento local',
            description: 'Este sitio no usa cookies. Solo si juegas al minijuego BUG RUN se guarda en tu navegador (almacenamiento local, no sale de tu dispositivo):',
            items: [
              'gs-bugrun-best: tu mejor puntuación',
              'gs-bugrun-name: el último nombre que usaste en el ranking',
              'gs-bugrun-muted: si has silenciado el sonido',
            ],
            note: 'Es almacenamiento técnico que tú mismo pides al usar el juego, por lo que no requiere consentimiento. Puedes borrarlo cuando quieras desde los ajustes de tu navegador.',
          },
          arcade: {
            title: '2.3. Ranking del minijuego',
            description: 'Si juegas al minijuego BUG RUN, el ranking se gestiona en el propio servidor de este sitio:',
            items: [
              'Al empezar cada partida: un identificador anónimo derivado de tu IP (hash irreversible) para evitar trampas y abusos. Se elimina a las 24 horas.',
              'Solo si decides guardar tu puntuación: el nombre que elijas (3-12 letras o números) y la puntuación, visibles públicamente en el ranking. No uses tu nombre real si no quieres que aparezca.',
            ],
            note: 'Tu IP no se guarda en claro ni se comparte con terceros.',
          },
        },
        purpose: {
          title: '3. Finalidad del tratamiento',
          description: 'Los datos recopilados se utilizan exclusivamente para:',
          items: [
            'Responder a tus consultas enviadas a través del formulario de contacto',
            'Recordar tu mejor puntuación y tus preferencias del minijuego, solo en tu navegador',
          ],
        },
        legalBasis: {
          title: '4. Base legal',
          description: 'El tratamiento de tus datos se basa en:',
          items: [
            'Consentimiento: Para el formulario de contacto, basado en tu consentimiento explícito al enviar el formulario',
            'Interés legítimo: Para el almacenamiento técnico del minijuego, que solo se usa si juegas',
          ],
        },
        retention: {
          title: '5. Conservación de datos',
          description: 'Los datos del formulario de contacto se conservan durante el tiempo necesario para responder a tu consulta y, en su caso, durante los plazos legalmente establecidos.',
          cookiesNote: 'El almacenamiento local del minijuego:',
          cookieItems: ['Se conserva en tu navegador hasta que lo borres'],
        },
        rights: {
          title: '6. Tus derechos',
          description: 'Tienes derecho a:',
          items: [
            'Acceso: Obtener información sobre tus datos personales',
            'Rectificación: Corregir datos inexactos o incompletos',
            'Supresión: Solicitar la eliminación de tus datos',
            'Oposición: Oponerte al tratamiento de tus datos',
            'Portabilidad: Recibir tus datos en formato estructurado',
            'Retirar el consentimiento: En cualquier momento',
          ],
          contact: 'Para ejercer estos derechos, puedes contactarme en:',
        },
        security: {
          title: '7. Seguridad',
          description: 'Implemento medidas técnicas y organizativas apropiadas para proteger tus datos personales contra el acceso no autorizado, la pérdida o la destrucción.',
        },
        thirdParty: {
          title: '8. Cookies',
          description: 'Este sitio web NO utiliza cookies, ni propias ni de terceros, para seguimiento, publicidad o análisis. El formulario de contacto usa Cloudflare Turnstile, que solo se carga si interactúas con el formulario y sirve únicamente para comprobar que no eres un bot.',
        },
        changes: {
          title: '9. Cambios en esta política',
          description: 'Me reservo el derecho de modificar esta política de privacidad. Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente.',
        },
        contact: {
          title: '10. Contacto',
          description: 'Si tienes preguntas sobre esta política de privacidad, puedes contactarme en:',
        },
      },
      backHome: '← Volver al inicio',
    },
    legalNotice: {
      title: 'Aviso Legal',
      lastUpdated: 'Última actualización',
      sections: {
        identity: {
          title: '1. Identificación del titular',
          intro: 'En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos de identificación:',
          name: 'Nombre',
          nameValue: 'Gabriel Saiz de la Maza Bajo',
          email: 'Email de contacto',
          website: 'Sitio web',
          websiteValue: 'gabrielcodes.dev',
          activity: 'Actividad',
          activityValue: 'Desarrollador Full-Stack',
        },
        purpose: {
          title: '2. Objeto y ámbito de aplicación',
          description: 'El presente Aviso Legal regula el acceso y uso del sitio web gabrielcodes.dev, a través del cual Gabriel Saiz ofrece información sobre sus servicios de desarrollo de software y aplicaciones. El acceso y/o uso de este sitio web atribuye la condición de usuario, que acepta, desde dicho acceso y/o uso, las condiciones de uso recogidas en este aviso.',
        },
        terms: {
          title: '3. Condiciones de uso',
          description: 'El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos a través de este sitio web. Queda prohibido:',
          items: [
            'Usar los contenidos con fines ilícitos, contrarios a la moral o al orden público.',
            'Reproducir, distribuir o modificar los contenidos sin autorización expresa.',
            'Realizar acciones que puedan dañar, inutilizar o sobrecargar el sitio web.',
            'Introducir o difundir malware, virus o cualquier código malicioso.',
          ],
        },
        ip: {
          title: '4. Propiedad intelectual e industrial',
          description: 'Todos los contenidos del sitio web (textos, imágenes, código fuente, diseño y logotipos) son propiedad de Gabriel Saiz o dispone de licencia para su uso. Quedan reservados todos los derechos de propiedad intelectual e industrial. Queda expresamente prohibida la reproducción total o parcial de los contenidos sin autorización previa y por escrito.',
        },
        liability: {
          title: '5. Exclusión de responsabilidad',
          description: 'Gabriel Saiz no se hace responsable de los daños y perjuicios que pudieran derivarse de:',
          items: [
            'La interrupción del funcionamiento o falta de disponibilidad del sitio web por causas ajenas.',
            'La existencia de errores u omisiones en los contenidos.',
            'El uso indebido del sitio web por parte del usuario.',
            'Los contenidos de sitios web de terceros a los que se pueda acceder mediante enlace.',
          ],
        },
        links: {
          title: '6. Política de enlaces',
          description: 'El sitio web puede contener enlaces a páginas de terceros (GitHub, LinkedIn, App Store, etc.). Estos enlaces se ofrecen únicamente a título informativo. Gabriel Saiz no controla ni se responsabiliza de los contenidos, políticas de privacidad o prácticas de dichos sitios.',
        },
        law: {
          title: '7. Legislación aplicable y jurisdicción',
          description: 'El presente Aviso Legal se rige por la normativa española vigente. Para la resolución de cualquier controversia derivada del acceso o uso de este sitio web, las partes se someten a los Juzgados y Tribunales de España, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.',
        },
        changes: {
          title: '8. Modificaciones',
          description: 'Gabriel Saiz se reserva el derecho de modificar el presente Aviso Legal para adaptarlo a novedades legislativas, jurisprudenciales o de práctica empresarial. Los cambios entrarán en vigor desde su publicación en el sitio web.',
        },
        contact: {
          title: '9. Contacto',
          description: 'Para cualquier consulta relacionada con este Aviso Legal, puedes contactar a través de:',
        },
      },
    },
  },
  en: {
    // Header
    nav: {
      services: 'Skills',
      pricing: 'Rates',
      projects: 'Projects',
      process: 'How I work',
      about: 'About',
      comments: 'Comments',
      contact: 'Contact',
    },
    // Hero
    hero: {
      name: 'Gabriel Saiz',
      title: 'Full-Stack Developer',
      titleAccent: 'Full-Stack Developer',
      lineOne: 'Full-Stack',
      lineTwo: 'Developer',
      headline: 'Production apps and webs, product-first.',
      availability: 'Open to opportunities',
      subtitle: 'Full-stack with real mobile, web and backend shipping experience. Looking for a team where I can contribute and keep growing.',
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'View projects',
      ctaCv: 'Download CV',
      proof: '.NET · Vue · Astro · React Native · Zaragoza / Remote',
      vibeQuote: 'A better me every day',
      vibeAlt: 'Good vibes only',
    },
    // Services
    services: {
      title: 'SKILLS',
      headline: 'What I am strong at',
      subtitle: 'Stack and areas where I have shipped real product — not demos.',
      ribbon: 'MOBILE APPS  ·  WEB & DASHBOARDS  ·  BACKEND  ·  INFRA & DEVOPS  ·  UX & PERFORMANCE',
      items: [
        {
          id: 'mobile',
          title: 'Mobile Apps',
          description: 'Native iOS and Android applications with a single codebase. Native performance, agile development.',
          bullets: [
            'React Native + Expo SDK',
            'Push notifications & deep linking',
            'Native API integration',
            'App Store & Play Store',
            'OTA updates',
          ],
          chips: ['React Native', 'Expo', 'TypeScript'],
          cta: 'How I work',
        },
        {
          id: 'web',
          title: 'Web & Dashboards',
          description: 'Modern web applications, SPAs and admin panels with best practices.',
          bullets: [
            'Optimized SSG and SSR',
            'Interactive dashboards',
            'Authentication and roles',
          ],
          chips: ['Astro', 'Vue.js', 'Tailwind'],
          cta: 'See examples',
        },
        {
          id: 'backend',
          title: 'Backend & APIs',
          description: 'Scalable architectures and robust APIs. Clean Architecture and enterprise patterns.',
          bullets: [
            'REST and real-time APIs',
            'JWT/OAuth authentication',
            'Payment integration (Stripe)',
          ],
          chips: ['.NET 9', 'PostgreSQL', 'SignalR'],
          cta: 'Request info',
        },
        {
          id: 'devops',
          title: 'Infra & DevOps',
          description: 'Automated deployments, containers and cloud. Your code in production without friction.',
          bullets: [
            'CI/CD pipelines',
            'Docker containers',
            'AWS / cloud setup',
          ],
          chips: ['Docker', 'AWS', 'GitHub Actions'],
          cta: "Let's talk",
        },
        {
          id: 'performance',
          title: 'UX & Performance',
          description: 'Core Web Vitals optimization, technical SEO and user experience that converts.',
          bullets: [
            'Lighthouse audits',
            'Core Web Vitals',
            'Advanced technical SEO',
          ],
          chips: ['Lighthouse', 'Web Vitals', 'SEO'],
          cta: 'See process',
        },
        {
          id: 'maintenance',
          title: 'Support & Maintenance',
          description: 'Your product always updated, secure and functional. Fast response to incidents.',
          bullets: [
            '24/7 Monitoring',
            'Security updates',
            'Priority support',
          ],
          chips: ['SLA', 'Monitoring', 'Hotfixes'],
          cta: 'See plans',
        },
      ],
    },
    // Projects
    projects: {
      title: 'PROJECTS',
      headline: 'Real work in production',
      subtitle: 'Projects that are running today, with real users.',
      items: [
        {
          id: 'arch',
          title: 'ARCH',
          subtitle: 'Community platform for Oxford University',
          description: 'Complete iOS app with scalable backend and administration panel.',
          bullets: [
            'iOS app with React Native + Expo',
            'Digital tickets with Apple Wallet',
            'Real-time chat (SignalR)',
            'Payments and subscriptions (Stripe)',
            'Cloud admin panel and moderation',
          ],
          chips: ['.NET 9', 'PostgreSQL', 'AWS', 'Stripe', 'React Native', 'Expo'],
          cta: 'Download on App Store',
          secondaryCta: 'Request details',
        },
        {
          id: 'huvegrym',
          title: 'Huvegrym',
          subtitle: 'Web for dance school',
          description: 'Optimized for SEO and performance (Core Web Vitals).',
          bullets: [
            'Modern web design and development',
            'Mobile-first and responsive',
            'Optimized Core Web Vitals',
            'Advanced technical SEO',
            'Contact forms',
          ],
          chips: ['HTML', 'CSS', 'JavaScript', 'SEO', 'UI/UX'],
          cta: 'View website',
        },
        {
          id: 'tarot-divinidad',
          title: 'Tarot Divinidad 000',
          subtitle: 'Website with booking system for tarot consultations',
          description: 'Client site with bookings via Calendly synced to Google Calendar and WhatsApp option.',
          bullets: [
            'Online bookings with integrated Calendly',
            'Automatic Google Calendar synchronization',
            'Alternative bookings via WhatsApp',
            'Atmospheric and elegant design',
            'Built with Astro (maximum performance)',
          ],
          chips: ['Astro', 'Calendly', 'Google Calendar', 'WhatsApp', 'SEO'],
          cta: 'View website',
        },
      ],
    },
    // About
    about: {
      title: 'ABOUT ME',
      headline: 'Who is behind the code',
      role: 'Web & Mobile Developer',
      subtitle: 'I build digital products in production, focused on performance and maintainability.',
      favorites: 'Part of the stack I use in real projects',
      bullets: [
        'Product and business first',
        'Maintainable and clean code',
        'Clear communication and continuous deliveries',
      ],
      cta: 'Contact',
    },
    // Experience
    experience: {
      title: 'TRACK RECORD',
      headline: 'Real experience, in production',
      subtitle: 'Apps live on the stores, real clients and pipelines that ship on their own. This is what I have built so far.',
      items: [
        {
          id: 'deveco',
          role: 'App publishing & CI/CD',
          company: 'Deveco.it',
          url: 'https://deveco.it/es/',
          period: '2026',
          location: 'Zaragoza, Spain',
          description: 'Collaboration with the Deveco.it team to ship 4 mobile apps to the App Store and Google Play.',
          bullets: [
            '2 React Native apps published with Expo (EAS)',
            '2 Flutter apps published with Codemagic',
            'Fully automated CI/CD: every build uploads itself to App Store Connect and Google Play Console',
          ],
          chips: ['Expo EAS', 'Flutter', 'Codemagic', 'CI/CD'],
        },
        {
          id: 'freelance',
          role: 'Web & Mobile Developer',
          company: 'Independent',
          period: '2025 — 2026',
          location: 'Zaragoza · Remote',
          description: 'End-to-end development of digital products: from idea to store release.',
          bullets: [
            'ARCH: iOS social app (React Native + Expo) live on the App Store, built in a two-person team',
            'Premium subscriptions with Stripe and iOS in-app purchases',
            'Real-time messaging with SignalR and a .NET 9 + PostgreSQL backend in production',
            'Admin panel in Vue 3 + TypeScript and Apple Wallet integration',
          ],
          chips: ['React Native', '.NET 9', 'Stripe', 'SignalR', 'Vue 3'],
        },
        {
          id: 'golive',
          role: 'Web Developer',
          company: 'GOLIVE Services',
          url: 'https://www.onegolive.com/',
          period: '2024 — 2025',
          location: 'Zaragoza, Spain',
          description: 'Dual vocational training building and maintaining web projects for clients in production.',
          bullets: [
            'End-to-end web projects with PHP and Symfony, from requirements to deployment',
            'Maintenance and evolution of WordPress and Joomla sites in production',
            'AWS infrastructure deployment and management: instances, domains and SSL',
          ],
          chips: ['Symfony', 'WordPress', 'AWS'],
        },
      ],
    },
    // Pricing
    // Results
    results: {
      title: 'HOW I WORK',
      headline: 'Clear, iterative, product-first.',
      subtitle: 'How I fit in a team: direct communication and maintainable deliveries.',
      items: {
        communication: {
          title: 'Clear communication',
          text: 'Continuous feedback, less jargon, and enough context to decide.',
        },
        iterations: {
          title: 'Short iterations',
          text: 'I prefer small frequent deliveries over opaque big-bangs.',
        },
        code: {
          title: 'Maintainable code',
          text: 'Clean architecture and decisions made for the long term.',
        },
        product: {
          title: 'Product before features',
          text: "I don't build just to build. Every decision has a reason.",
        },
      },
    },
    // FAQ
    // Comments
    comments: {
      tag: 'Comments',
      headline: 'What they say',
      subtitle: 'Real opinions from real people.',
      empty: 'No comments yet. Be the first!',
      loginPrompt: 'Sign in to comment',
      loginBtn: 'Continue with Google',
      logout: 'Sign out',
      placeholder: 'What do you think of the portfolio?',
      submit: 'Publish',
      submitting: 'Publishing...',
      successTitle: 'Comment published!',
      verified: '✓ Google',
    },
    // Contact
    contact: {
      title: 'CONTACT',
      headline: "Let's talk?",
      role: 'Full-Stack Developer',
      subtitle: "Got a role, a collaboration, or just want to connect? Write me — I reply within 24h.",
      badges: {
        response: 'Response <24h',
        free: 'Open to roles',
        noCommitment: 'Zaragoza / Remote',
      },
      form: {
        title: 'Write me',
        description: 'Job offers, feedback or a technical chat — happy to listen.',
        name: 'Name *',
        email: 'Email *',
        project: 'Reason',
        projectOptions: {
          select: 'Select an option',
          mobile: 'Job opportunity',
          web: 'Collaboration / project',
          ecommerce: 'Networking',
          saas: 'Technical feedback',
          consulting: 'Other',
          other: 'Other',
        },
        message: 'Message *',
        messagePlaceholder: 'Tell me about the role, stack, or why you are writing...',
        send: 'Send message',
        sending: 'Sending...',
        success: {
          title: 'Message sent!',
          message: 'Thanks for writing. I will reply within 24 hours.',
          again: 'Send another message',
        },
        error: 'Please complete all required fields.',
        support: 'If you have problems, you can write to me directly at',
        directEmail: 'Prefer direct email?',
        social: 'Social networks',
        includes: 'You can also find me on',
        includesItems: [
          'LinkedIn',
          'GitHub',
          'Direct email',
          'This portfolio',
        ],
      },
    },
    // Footer
    footer: {
      copyright: 'All rights reserved.',
    },
    // Legal hub (shared layout)
    legalHub: {
      title: 'Legal',
      description:
        'Legal information about gabrielcodes.dev: privacy, legal notice and terms of use.',
      documents: 'Legal documents',
      onThisPage: 'On this page',
      privacy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
    },
    // Privacy Policy
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated',
      sections: {
        responsible: {
          title: '1. Data Controller',
          description: 'The data controller for personal data is:',
          name: 'Name',
          email: 'Email',
          website: 'Website',
        },
        dataCollected: {
          title: '2. Data We Collect',
          description: 'This website collects the following data:',
          contactForm: {
            title: '2.1. Contact Form Data',
            description: 'When you use the contact form, we collect:',
            items: ['Name', 'Email address', 'Message', 'Project type (optional)'],
            note: 'The data is sent to my own server and reaches me by email (through Formspree, as a delivery service) only so I can reply; it is not stored in any database. To stop spam, the form uses Cloudflare Turnstile, which checks that you are not a bot, and stores an anonymous identifier derived from your IP (irreversible hash) to limit submissions, deleted after 24 hours.',
          },
          cookies: {
            title: '2.2. Cookies and local storage',
            description: 'This site does not use cookies. Only if you play the BUG RUN mini-game, your browser stores (local storage, it never leaves your device):',
            items: [
              'gs-bugrun-best: your best score',
              'gs-bugrun-name: the last name you used on the leaderboard',
              'gs-bugrun-muted: whether you muted the sound',
            ],
            note: 'This is technical storage you request yourself by playing, so it does not require consent. You can clear it at any time from your browser settings.',
          },
          arcade: {
            title: '2.3. Mini-game ranking',
            description: 'If you play the BUG RUN mini-game, the ranking is handled on this site’s own server:',
            items: [
              'When each run starts: an anonymous identifier derived from your IP (irreversible hash) to prevent cheating and abuse. It is deleted after 24 hours.',
              'Only if you choose to save your score: the name you pick (3-12 letters or numbers) and the score, publicly visible in the ranking. Avoid your real name if you don’t want it shown.',
            ],
            note: 'Your IP is never stored in plain text or shared with third parties.',
          },
        },
        purpose: {
          title: '3. Purpose of Processing',
          description: 'The collected data is used exclusively for:',
          items: [
            'Responding to your inquiries sent through the contact form',
            'Remembering your best score and mini-game preferences, only in your browser',
          ],
        },
        legalBasis: {
          title: '4. Legal Basis',
          description: 'The processing of your data is based on:',
          items: [
            'Consent: For the contact form, based on your explicit consent when submitting the form',
            'Legitimate interest: For the mini-game technical storage, used only if you play',
          ],
        },
        retention: {
          title: '5. Data Retention',
          description: 'Contact form data is retained for the time necessary to respond to your inquiry and, where applicable, for legally established periods.',
          cookiesNote: 'The mini-game local storage:',
          cookieItems: ['Kept in your browser until you clear it'],
        },
        rights: {
          title: '6. Your Rights',
          description: 'You have the right to:',
          items: [
            'Access: Obtain information about your personal data',
            'Rectification: Correct inaccurate or incomplete data',
            'Erasure: Request deletion of your data',
            'Objection: Object to the processing of your data',
            'Portability: Receive your data in structured format',
            'Withdraw consent: At any time',
          ],
          contact: 'To exercise these rights, you can contact me at:',
        },
        security: {
          title: '7. Security',
          description: 'I implement appropriate technical and organizational measures to protect your personal data against unauthorized access, loss or destruction.',
        },
        thirdParty: {
          title: '8. Cookies',
          description: 'This website does NOT use cookies, first-party or third-party, for tracking, advertising or analytics. The contact form uses Cloudflare Turnstile, which only loads if you interact with the form and is used solely to check that you are not a bot.',
        },
        changes: {
          title: '9. Changes to This Policy',
          description: 'I reserve the right to modify this privacy policy. Any changes will be published on this page with the corresponding update date.',
        },
        contact: {
          title: '10. Contact',
          description: 'If you have questions about this privacy policy, you can contact me at:',
        },
      },
      backHome: '← Back to home',
    },
    legalNotice: {
      title: 'Legal Notice',
      lastUpdated: 'Last updated',
      sections: {
        identity: {
          title: '1. Owner Identification',
          intro: 'In compliance with Spanish Law 34/2002 on Information Society Services (LSSI-CE), the following identification details are provided:',
          name: 'Name',
          nameValue: 'Gabriel Saiz de la Maza Bajo',
          email: 'Contact email',
          website: 'Website',
          websiteValue: 'gabrielcodes.dev',
          activity: 'Activity',
          activityValue: 'Full-Stack Developer',
        },
        purpose: {
          title: '2. Purpose and Scope',
          description: 'This Legal Notice governs access to and use of the website gabrielcodes.dev, through which Gabriel Saiz provides information about software development services. Accessing and/or using this website assigns the status of user, who accepts these terms from the moment of access.',
        },
        terms: {
          title: '3. Terms of Use',
          description: 'The user agrees to make appropriate use of the content and services offered through this website. The following are prohibited:',
          items: [
            'Using content for illegal purposes, contrary to morality or public order.',
            'Reproducing, distributing or modifying content without express authorisation.',
            'Actions that could damage, disable or overload the website.',
            'Introducing or spreading malware, viruses or any malicious code.',
          ],
        },
        ip: {
          title: '4. Intellectual and Industrial Property',
          description: 'All website content (texts, images, source code, design and logos) is owned by Gabriel Saiz or used under licence. All intellectual and industrial property rights are reserved. Total or partial reproduction of content without prior written authorisation is expressly prohibited.',
        },
        liability: {
          title: '5. Limitation of Liability',
          description: 'Gabriel Saiz is not liable for damages that may arise from:',
          items: [
            'Interruption of service or unavailability of the website due to external causes.',
            'Errors or omissions in the content.',
            'Misuse of the website by the user.',
            'Content on third-party websites accessible via links.',
          ],
        },
        links: {
          title: '6. Links Policy',
          description: 'The website may contain links to third-party pages (GitHub, LinkedIn, App Store, etc.). These links are provided for informational purposes only. Gabriel Saiz does not control or accept responsibility for the content, privacy policies or practices of those sites.',
        },
        law: {
          title: '7. Applicable Law and Jurisdiction',
          description: 'This Legal Notice is governed by current Spanish law. For the resolution of any dispute arising from access to or use of this website, the parties submit to the Courts and Tribunals of Spain, expressly waiving any other jurisdiction that may apply.',
        },
        changes: {
          title: '8. Modifications',
          description: 'Gabriel Saiz reserves the right to modify this Legal Notice to adapt it to legislative, jurisprudential or business practice changes. Changes will take effect from their publication on the website.',
        },
        contact: {
          title: '9. Contact',
          description: 'For any enquiries related to this Legal Notice, you can get in touch via:',
        },
      },
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.es;

