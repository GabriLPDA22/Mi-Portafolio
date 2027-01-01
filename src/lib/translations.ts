/** Textos legales (privacidad y aviso legal). Los de la portada están en src/data/home.ts. */
export const translations = {
  es: {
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
            items: ['Nombre', 'Dirección de correo electrónico', 'Mensaje', 'Motivo por el que escribes'],
            note: 'Los datos se envían a mi propio servidor y me llegan por correo (a través de Formspree, como servicio de envío) solo para poder responderte; no se guardan en ninguna base de datos. Para frenar el spam, el formulario usa Cloudflare Turnstile, que comprueba que no eres un bot, y guarda un identificador anónimo de tu IP (hash irreversible) para limitar envíos, que se elimina a las 24 horas.',
          },
          cookies: {
            title: '2.2. Cookies',
            description: 'Este sitio no usa cookies ni guarda nada en tu navegador.',
          },
        },
        purpose: {
          title: '3. Finalidad del tratamiento',
          description: 'Los datos recopilados se utilizan exclusivamente para:',
          items: [
            'Responder a tus consultas enviadas a través del formulario de contacto',
            'Limitar los envíos repetidos del formulario y frenar el spam',
          ],
        },
        legalBasis: {
          title: '4. Base legal',
          description: 'El tratamiento de tus datos se basa en:',
          items: [
            'Consentimiento: Para el formulario de contacto, basado en tu consentimiento explícito al enviar el formulario',
            'Interés legítimo: Para proteger el formulario del spam y los abusos',
          ],
        },
        retention: {
          title: '5. Conservación de datos',
          description: 'Los datos del formulario de contacto se conservan durante el tiempo necesario para responder a tu consulta y, en su caso, durante los plazos legalmente establecidos.',
          ipNote: 'El identificador anónimo de tu IP que limita los envíos se elimina a las 24 horas.',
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
          description: 'Todos los contenidos del sitio web (textos, imágenes, código fuente, diseño y logotipos) son propiedad de Gabriel Saiz o se muestran como ejemplo de su trabajo, y en ese caso pertenecen a sus titulares: el arte de Skull and Bones, a Ubisoft; el icono de ARCH, a ARCH; y las fotos, el vídeo y el logotipo de Huvegrym, a Huvegrym. Quedan reservados todos los derechos de propiedad intelectual e industrial. Queda expresamente prohibida la reproducción total o parcial de los contenidos sin autorización previa y por escrito.',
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
            items: ['Name', 'Email address', 'Message', 'Reason for writing'],
            note: 'The data is sent to my own server and reaches me by email (through Formspree, as a delivery service) only so I can reply; it is not stored in any database. To stop spam, the form uses Cloudflare Turnstile, which checks that you are not a bot, and stores an anonymous identifier derived from your IP (irreversible hash) to limit submissions, deleted after 24 hours.',
          },
          cookies: {
            title: '2.2. Cookies',
            description: 'This site does not use cookies or store anything in your browser.',
          },
        },
        purpose: {
          title: '3. Purpose of Processing',
          description: 'The collected data is used exclusively for:',
          items: [
            'Responding to your inquiries sent through the contact form',
            'Limiting repeated form submissions and stopping spam',
          ],
        },
        legalBasis: {
          title: '4. Legal Basis',
          description: 'The processing of your data is based on:',
          items: [
            'Consent: For the contact form, based on your explicit consent when submitting the form',
            'Legitimate interest: To protect the form from spam and abuse',
          ],
        },
        retention: {
          title: '5. Data Retention',
          description: 'Contact form data is retained for the time necessary to respond to your inquiry and, where applicable, for legally established periods.',
          ipNote: 'The anonymous identifier derived from your IP that limits submissions is deleted after 24 hours.',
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
          description: 'All website content (texts, images, source code, design and logos) is owned by Gabriel Saiz or shown as an example of his work, in which case it belongs to its owners: the Skull and Bones art, to Ubisoft; the ARCH icon, to ARCH; and the Huvegrym photos, video and logo, to Huvegrym. All intellectual and industrial property rights are reserved. Total or partial reproduction of content without prior written authorisation is expressly prohibited.',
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

