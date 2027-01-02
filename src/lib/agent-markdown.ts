/**
 * Versión markdown de la portada para agentes de IA (Accept: text/markdown, /index.md, /en.md)
 * y /llms.txt. Sale de los mismos textos que pinta la página (src/data/home.ts), así que nunca dice
 * nada que la web no diga.
 */
import { getHome, LINKS, plain } from '@/data/home';
import type { Locale } from '@/i18n';

export const SITE = 'https://gabrielcodes.dev';
const CV = `${SITE}${LINKS.cv}`;
const sentences = (items: readonly string[]) => items.map((s) => `${plain(s)}.`).join(' ');

export function homeMarkdown(locale: Locale): string {
  const { hero, sbh, arch, huvegrym, experience, about } = getHome(locale);
  const es = locale === 'es';
  const home = es ? `${SITE}/` : `${SITE}/en`;

  return `# Gabriel Saiz

> ${hero.lead}

- ${es ? 'Contacto' : 'Contact'}: ${home}#contacto
- CV (PDF): ${CV}
- LinkedIn: ${LINKS.linkedin}
- GitHub: ${LINKS.github}

## ${about.title}

${about.text}

## ${es ? 'Proyectos' : 'Projects'}

### [Skull and Bones Hispanos](${es ? LINKS.sbh : LINKS.sbhEn})

${sentences(sbh.says)}
${sbh.role ? `\n**${sbh.roleLabel}:** ${sbh.role}\n` : ''}
${sbh.features.map((f) => `- **${f.title}.** ${f.text}`).join('\n')}

Stack: ${sbh.stack}

${sbh.disclaimer}

### [ARCH](${LINKS.appStore})

${arch.lead}

${[arch.role, arch.challenge].map((f) => `- **${f.term}:** ${f.text}`).join('\n')}
${arch.passes.map((f) => `- **${f.name}** (${f.tech}): ${f.text}`).join('\n')}

### [Huvegrym](${LINKS.huvegrym})

${huvegrym.lead}.

## ${experience.title}

${experience.items.map((e) => `- **${e.when}. ${e.title}.** ${e.text}`).join('\n')}
`;
}

export function llmsTxt(): string {
  const { hero, about } = getHome('es');
  return `# Gabriel Saiz

> ${hero.lead}

${about.text}

## Perfil

- [Portfolio (markdown, ES)](${SITE}/index.md): proyectos, experiencia y contacto
- [Portfolio (markdown, EN)](${SITE}/en.md): same content in English
- [CV (PDF)](${CV})

## Enlaces

- [LinkedIn](${LINKS.linkedin})
- [GitHub](${LINKS.github})
- [Contacto (formulario)](${SITE}/#contacto)
`;
}

export const markdownResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
