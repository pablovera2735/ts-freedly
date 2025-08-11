DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 4. El componente `Card`.
***

Vamos a implementar un componente `Card` que usaremos más adelante para visualizar objetos de la clase `Article`. Su aspecto será el siguiente:

<img src="../img/sample-card.png" alt="Vista de smartphone" height="500"/>

Para implementarlo, abre el archivo [/src/ts/shared/FeedRenderer/Card.ts](/src/ts/shared/FeedRenderer/Card.ts) y realiza todos los apartados que se indican en los comentarios.

Para ir probando el componente `Card`, puedes crear un componente `Card` en [/src/ts/pages/Home/index.js](/src/ts/pages/Home/index.js), y engancharlo al  `<div>` de la clase `.row` descendiente del elemento `<main>`, usando su propiedad `root`. El código sería el siguiente:

~~~TypeScript
import { Card } from '../../shared/FeedRenderer/Card.js';

let card = new Card();
let rowDiv : HTMLDivElement = document.querySelector('main div.row');
rowDiv.appendChild(card.root);
~~~

***
[Volver a Indice](../readme.md)
