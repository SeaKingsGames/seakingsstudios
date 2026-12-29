# SeaKingsStudios: sitio web

Este repositorio genera **www.seakingsstudios.com**. Las páginas no se escriben a mano: se arman solas a partir de los textos de la carpeta `contenido/`. Cada vez que subes un cambio a GitHub, Vercel corre `npm run build` y publica la carpeta `dist/`.

## Qué hay en cada carpeta

| Carpeta o archivo | Qué es |
|---|---|
| `sitio.config.mjs` | Datos generales: nombre, correo, redes, menú y AdSense |
| `contenido/proyectos/` | Una página por proyecto (Arte o Cringe, Bocón Estudio…) |
| `contenido/arcada/` | Una página por juego de la arcada |
| `contenido/bitacora/` | Guías y notas (el blog) |
| `contenido/tutoriales/` | Tutoriales en video (ver `_plantilla.md`) |
| `contenido/paginas/` | Acerca de, Contacto y Política de privacidad |
| `publico/` | Archivos que se publican tal cual: imágenes, APK, `ads.txt`, ícono |
| `juegos-clasicos/` | Los juegos de la arcada (se publican en `/arcada/jugar/…`) |
| `estilos.css` | Colores, letras y diseño de todo el sitio |
| `build.mjs` | El generador. Normalmente no hay que tocarlo |

## Cómo agregar un proyecto nuevo

1. Copia `contenido/proyectos/bocon-estudio.md` y cámbiale el nombre, por ejemplo `mi-juego.md`. Ese nombre será la dirección: `seakingsstudios.com/proyectos/mi-juego`.
2. Cambia los datos de arriba, entre las dos líneas `---`: nombre, lema, resumen, estado, enlaces, ficha, preguntas…
3. Abajo de la segunda línea `---` escribe el texto largo. Usa `## Título` para cada sección.
4. Sube las capturas a `publico/img/mi-juego/` y escríbelas como `/img/mi-juego/captura.webp`.
5. Haz commit. En un minuto la página nueva aparece en el inicio, en Proyectos y en el menú de abajo.

**Estados posibles:** `publicado` (Disponible), `acceso` (Acceso anticipado), `prueba` (Prueba cerrada) y `desarrollo` (En desarrollo).

**Orden:** el campo `orden` decide en qué lugar sale la carta (1, 2, 3…).

**Si un enlace todavía no existe**, déjalo con `url: ""` y el botón no se muestra.

**Si un texto de los datos lleva dos puntos seguidos de un espacio** (por ejemplo `Ojo: algo`), ponlo entre comillas: `"Ojo: algo"`. Si no, el generador marca error y te dice en qué línea.

## Cómo agregar una guía o nota a la bitácora

1. Crea un archivo en `contenido/bitacora/`, por ejemplo `novedades-de-octubre.md`.
2. Arriba pon:

   ```
   ---
   titulo: El título de la nota
   descripcion: Una o dos frases de qué trata.
   fecha: 2026-11-01
   proyecto: arte-o-cringe
   imagen: /img/arte-o-cringe/captura-2.webp
   alt: Qué se ve en la imagen
   ---
   ```

   `proyecto` es opcional y es el nombre del archivo del proyecto, sin `.md`.
3. Abajo escribe el texto. Para que una nota no se publique todavía, agrega `borrador: true`.

## Cómo agregar un tutorial en video

1. Copia `contenido/tutoriales/_plantilla.md` con otro nombre, sin el guion bajo. El nombre del archivo es la dirección: `hacer-hablar-a-tu-personaje.md` sale en `/tutoriales/hacer-hablar-a-tu-personaje`.
2. En `video` pon **una** de tres: `youtube` (lo que va después de `watch?v=` o `youtu.be/`), `tiktok` (el número largo del enlace) o `archivo` (el MP4 en `publico/videos/tutoriales/`). Con TikTok o archivo agrega `poster`, la imagen de portada, y `vertical: true` si es de celular. Mejor YouTube: no pesa en el sitio y el video también se encuentra en YouTube.
3. `proyecto` es el archivo del proyecto sin `.md` (por ejemplo `bocon-estudio`) y `duracion` va como `"1:30"`.
4. Abajo escribe los pasos del video. Ese texto es lo que Google lee y lo que AdSense califica.

En cuanto hay un tutorial aparece **Tutoriales** en el menú, la página `/tutoriales` (agrupados por proyecto) y la sección «Tutoriales en video» en la página de su proyecto. Cada tutorial lleva sus datos de video para que Google lo muestre en la pestaña de Videos.

## Para que la arcada salga en Google

- Los títulos llevan lo que la gente escribe: la arcada sale como «Juegos online gratis en español…» (`tituloSeo` y `titular` en `contenido/proyectos/seakings-classic-games.md`) y cada juego como «<Juego> online gratis: juega sin descargar». Para cambiar el de un juego, pon `tituloSeo` en su archivo (por ejemplo `tituloSeo: "Lotería mexicana online gratis"`).
- Las copias de la arcada en GitHub Pages y Vercel llevan `noindex` (en el repo de la arcada) para que Google solo muestre las páginas de este sitio. El generador quita esa etiqueta al copiar los juegos.
- Después de publicar, en Google Search Console: **Sitemaps** → envía `sitemap.xml`, y en **Inspección de URLs** pide indexar `/arcada` y las páginas de los juegos.

## Cómo agregar un juego a la arcada

1. Copia el archivo del juego (`mi-juego.html`) a `juegos-clasicos/`. Si el repo de la arcada cambió `comun.css`, `comun.js` o `palabras.js`, cópialos también. El generador les quita los anuncios externos y el service worker, y el botón «Volver al inicio» lleva a la arcada.
2. Copia `contenido/arcada/snake.md` como `mi-juego.md` y pon `archivo: mi-juego`.
3. Agrega una captura en `publico/img/arcada/`.
4. Si el repo de la arcada trae su ilustración (`img/arte/mi-juego.jpg` y `img/arte/mi-juego-og.jpg`), copia la carpeta `img` completa a `juegos-clasicos/`: la tarjeta del juego y la imagen para compartir la usan sola.

## La arcada como app

La arcada se puede instalar en el celular. El generador arma solo:

- `/arcada/app.webmanifest`, a partir del `manifest.json` de `juegos-clasicos/` (nombre, colores, íconos y accesos directos).
- `/arcada-sw.js`, el service worker que guarda los juegos para jugar sin internet.

El botón «Instalar la arcada en tu celular» aparece en la página de la arcada y en la de cada juego, solo si la abren desde un navegador. La app abre en el menú de juegos (`/arcada/jugar`).

## Anuncios de AdSense

- El código de verificación de AdSense ya va en todas las páginas, con tu ID `ca-pub-7210216260904848`.
- Cuando Google apruebe el sitio, crea bloques de anuncios en AdSense y pega su número (`data-ad-slot`) en `sitio.config.mjs`, en `adsense.espacios`. Los anuncios aparecen solos donde los textos tienen `<!-- anuncio -->` y al final de cada página.
- Mientras esos espacios estén vacíos no se dibuja ningún recuadro.
- La página 404 y los juegos de `/arcada/jugar/` no llevan código de AdSense, para no poner anuncios encima de los controles.

## Probarlo en tu compu

```
npm install
npm run build
npx serve dist
```

Y abre la dirección que te muestre la terminal.

## Idiomas (español, inglés, francés y portugués)

La página se escribe en español y `idiomas.js` cambia los textos en pantalla según el idioma del navegador o el que la persona elija en el selector (se recuerda en todo seakingsstudios.com). Google siempre lee la versión en español.

- **Para traducir un texto nuevo o cambiado**, agrega una línea en `idiomas-dic.js`: `español | inglés | francés | portugués`. El español debe ir igual que en la página; `{0}`, `{1}` son las partes que cambian. Lo que no esté ahí sale en español.
- Para probar un idioma: agrega `?lang=en`, `?lang=fr` o `?lang=pt` a la dirección.
- Los textos largos (proyectos, guías, tutoriales, legales) siguen en español y muestran un aviso.
- La arcada trae su propio diccionario en `juegos-clasicos/idiomas-dic.js`, y las palabras del Ahorcado y la Sopa en otros idiomas en `juegos-clasicos/palabras-otros.js`. Al agregar un juego, copia también esos archivos.
