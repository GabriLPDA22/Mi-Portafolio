# Diseño de gabrielcodes.dev

La web es verde y tranquila; el espectáculo lo pone cada proyecto con su propio mundo. Entre escena y escena, fondo liso, letra grande y poco texto.

## Base

| Uso | Valor | Contraste |
| --- | --- | --- |
| Fondo de la web | `#0e4a3c` (`green`) | |
| Texto sobre verde | `#f0fbf5` (`cream`) | AAA |
| Acción: botones y huecos de la carta | `#ffd9a0` (`gold`), texto `#0a2a22` | AAA |
| Experiencia, sobre mí y legales | `#eaf3ee` (`pale`), texto `#0a1f19` (`ink`) | AAA |
| Detalles sobre claro | `#0e6b54` (`accent`) | AA |

- **Young Serif** para títulos, la carta y «sobre mí». **Hanken Grotesk** para todo lo demás.
- Un solo botón relleno por grupo; el segundo, con línea (`.btn`, `.btn-line`).
- Los valores están en `src/styles/globals.css` (`@theme`).

## Escenas

Cada una es un componente de `src/components/scenes/` con sus colores y letras dentro, y un script de `src/scripts/scenes/`.

| Escena | Mundo | Colores |
| --- | --- | --- |
| Skull and Bones Hispanos | El camarote, el barco, la tormenta y el fuego. Letras de sbhispanos.com | `#0e0a07`, `#f4b81c` |
| ARCH | Claustro gótico de noche, render 3D propio (`scripts/cloister.py`, piedra CC0 de Poly Haven), hasta el arco del icono con el nombre en letras doradas (`scripts/arch-name.py`); debajo, las partes del proyecto como pases de Apple Wallet. De ARCH, solo el icono | `#050b20`, `#e9c98c` |
| Huvegrym | Los bailarines dejan estela y el logotipo se vuelve ventana | `#0c0b0a`, `#e2c794` |

- El scroll mueve la escena; nada la adelanta solo.
- `index.ts` calcula el avance (0–1), lo suaviza y solo pinta lo que se ve. Una escena nueva: componente con `data-scene`, script que devuelve una `Scene` y su línea en `factories`.
- Con movimiento reducido o sin JavaScript (`html.still`) cada escena es una pantalla quieta con todo su texto.
- El botón «Pausar animaciones» del pie para lo que se mueve solo (WCAG 2.2.2).

## Reglas

- Móvil primero: el CSS base es el del móvil y se amplía desde 900 px.
- Sin violeta, sin degradados en el texto, sin cristal y sin tarjetas de plantilla.
- «Sobre mí» y «¿Hablamos?» van separados. El contacto es una carta con huecos, no un formulario.
- Textos en `src/data/home.ts`, en español y en inglés; la versión para IA sale de ahí.
