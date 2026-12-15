---
titulo: Así nació Chibiverso, nuestra isla chibi para sobrevivir en línea
descripcion: Cómo armamos en unos días un mundo abierto de supervivencia para el navegador, con cinco clases chibi, casas, cuevas, buceo y mundos propios para jugar con tus amigos. Y lo que viene.
fecha: 2026-12-14
proyecto: chibiverso
imagen: /img/chibiverso/tarjeta.webp
alt: Un mago y una sanadora chibi en una isla con árboles, rocas, arbustos de bayas, una oveja y un conejo
pie: En Chibiverso todos los jugadores comparten la misma isla y se ven en tiempo real.
---

Chibiverso empezó con una pregunta: ¿qué tal un juego de supervivencia, de esos donde juntas madera y piedra para hacerte una casa, pero con personajes chibi y que se pudiera jugar con tus amigos sin instalar nada? Hoy es un mundo abierto en línea que ya puedes jugar gratis en tu PC desde el navegador. Aquí contamos cómo lo hicimos, qué tiene y qué sigue.

## Para el navegador, no para Unity

Pañalazo lo hicimos en Unity, pero para Chibiverso queríamos que bastara con abrir un enlace. Por eso lo hicimos para el navegador, como Arte o Cringe y la arcada. El juego que abres corre en tu navegador y el mundo vive en nuestro propio servidor, que conecta a todos los jugadores en tiempo real.

Hay un truco que lo hace ligero: **la isla sale de una semilla**, un número del que se genera todo el terreno. Tu navegador y el servidor arman la misma isla con ese número, así que el mapa nunca viaja por internet. Lo único que se manda son los cambios: dónde está cada jugador, qué árbol ya se taló, qué cayó al suelo y qué construyó cada quien.

Y el servidor manda. Tu personaje se mueve al instante en tu pantalla para que se sienta fluido, pero el servidor revisa la velocidad, los golpes, lo que recoges y tu inventario. Así nadie puede inventarse materiales ni correr más rápido que los demás.

## Chibi de pies a cabeza

El estilo fue lo primero que tuvimos claro: cabezones, cuerpos chiquitos, manos de bolita y un contorno grueso, y los árboles, las rocas y los animales igual. Todo el arte está dibujado con código, en SVG, para que siempre combine.

Cada personaje está armado por capas (los dos pies, el cuerpo y las dos manos), y lo que traes en la mano se mueve con ella. Así, cuando equipas un hacha o una antorcha, todos la ven. Esas capas también dejan listo el camino para un creador de personajes. Y decidimos que los personajes solo miren a la izquierda o a la derecha: se ven más chibis y caminan más bonito.

<!-- anuncio -->

## De la v0.1 a hoy, en unos días

La primera versión era una isla con cinco clases, árboles, rocas, arbustos y un inventario. Desde ahí casi cada día llegó algo nuevo:

- **Crafteo y herramientas**: hacha, pico y pala de piedra, y después de hierro.
- **Tu casa**: se pone sobre la isla y tiene su propio cuarto adentro, como en Pokémon, con cofres que solo abre su dueño. Alrededor van muros, cercas, caminos y muebles.
- **Criaturas, combate y día y noche**: cada clase pelea con su arma, y de noche salen murciélagos y los lobos te cazan.
- **Excavar, horno y agua**: excavas el piso por bloques, haces vidrio, lingotes y comida en el horno, y llenas botellas en lagos o en el mar.
- **Cuevas**: 10 cuevas oscuras con minerales, esqueletos y cofres olvidados, que bajan a las Profundidades y al Abismo.
- **La vida en la isla**: mochila, mapa con puntos de referencia, camas, ovejas que se trasquilan, granja, pesca y música.
- **El mar**: barca para navegar, buceo hasta barcos hundidos, tiburones, cangrejos y medusas.
- **La misión del Rey de Cristal**: el primer jefe, al fondo del Abismo.
- **Mundos propios**: tu isla aparte para jugar con tus amigos.

## Una isla para ti y tus amigos

El mundo global es de todos: ahí te encuentras con cualquiera que esté jugando. Pero también queríamos algo como un servidor propio, así que cada jugador puede crear **hasta 3 mundos**. Cada uno tiene una isla distinta y su propio avance, y se comparte con un código o un enlace. Todos los que entran pueden construir, y si quieres dejar fuera a alguien, cambias el código.

## No hace falta cuenta

Para jugar solo escribes tu nombre y eliges tu clase. Tu partida se guarda sola en el servidor (tu inventario, tu casa, tus cofres, tus puntos del mapa y la misión) y queda ligada a tu navegador. Más adelante podrás ligarla a una cuenta de SeaKings para no perderla si cambias de compu.

<!-- anuncio -->

## Lo que sigue

Ya estamos preparando la **app de Android para Google Play**. Mientras, Chibiverso se juega en PC desde el navegador. Después vienen las cuentas de SeaKings, habilidades que se desbloquean y son más fuertes según tu clase, armas y armaduras, más biomas y jefes, el creador de personajes y, la idea con la que empezó todo, **naves para viajar entre mundos**, cada uno con sus propias reglas.

Entra a la [página de Chibiverso](/proyectos/chibiverso) para ver las capturas, los controles y el botón para jugar. Y si encuentras un error o tienes una idea, escríbenos a seakingsgames@gmail.com o cuéntanos en el Discord.
