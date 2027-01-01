# Boceto del rediseño (v7)

Boceto del nuevo portafolio. No forma parte de la web: Astro no compila esta carpeta. Al terminar el rediseño, se borra.

`index.html` lleva dentro los estilos y el código; las imágenes, los vídeos y las letras están al lado. Para verlo:

```bash
npx --yes serve boceto    # o abre boceto/index.html en el navegador
```

Hay que mirarlo haciendo scroll, en PC (1280 px) y en móvil (390 px): las escenas avanzan con él.

## Decidido

- Color verde: fondo `#0e4a3c` y botones `#ffd9a0`. Sustituye al violeta de `DESIGN.md` y `PRODUCT.md`, que habrá que actualizar.
- Letras Young Serif (títulos) y Hanken Grotesk (texto). El año del pie se pone solo.
- No salen el muñeco, BUG RUN ni el proyecto del Tarot.
- Cada proyecto tiene su escena:
  - **Skull and Bones Hispanos:** camarote, barco y fuego al hacer scroll, con las letras de esa web.
  - **ARCH:** claustro gótico en azul noche (`#050b20`). Solo se usa el icono.
  - **Huvegrym:** entrada con el logo como ventana y danza. Es una compañía de danza contemporánea.
- «Sobre mí» y «¿Hablamos?» van separados. El contacto es una carta con huecos: nombre, motivo, mensaje y email.

La v7 está pendiente del visto bueno de Gabriel: lo último que cambió es la letra de Skull and Bones, el azul de ARCH y el contacto.

## Falta

- Montarlo en Astro, en español (`/`) e inglés (`/en`), por componentes.
- Conectar la carta con `public/api/contact.php`: `name`, `email`, `message`, `project`, `locale`, `token` de Turnstile y el campo trampa `website`. En el boceto no envía nada.
- Enlaces reales, CV, aviso legal y privacidad.
- Movimiento reducido, accesibilidad AA y Lighthouse.
- Qué parte de Skull and Bones Hispanos hizo Gabriel: preguntárselo, no inventarlo.
- Confirmar con Huvegrym el uso de sus fotos y su vídeo antes de publicar.
