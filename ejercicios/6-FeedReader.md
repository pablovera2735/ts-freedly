DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 6. La clase `FeedReader`.
***

La clase `FeedReader` permitirá leer un feed en formato __XML RSS__ a partir de una _URL_. En concreto, FeedReader descargará el archivo XML del _feed_, lo analizará y extraerá de el toda la información relevante para nuestra aplicación. El resultado será un array de objetos de la clase `Article`, apto para ser visualizado a través del componente `FeedRenderer` que implementábamos en el apartado anterior.

Para implementar la clase `FeedReader`, abre el archivo [/src/ts/shared/FeedReader/FeedReader.ts](/src/ts/shared/FeedReader/FeedReader.ts) y realiza todos los apartados que se indican en los comentarios.

Una vez implementada la debes probar, modifica [/src/ts/pages/Home/index.ts](/src/ts/pages/Home/index.ts) para que quede así:

~~~TypeScript
import { FeedReader } from '../../shared/FeedReader/FeedReader.js';
import { FeedRenderer } from '../../shared/FeedRenderer/FeedRenderer.js';
import { Card } from '../../shared/FeedRenderer/Card.js';

/* Creamos el visor de feeds */
let feedRenderer = new FeedRenderer();

/* Enganchamos el visor al elemento main.card-viewer dentro de nuestro HTML DOM para que se muestre en la página */
let cardViewerMain = document.querySelector("main.card-viewer");
cardViewerMain.appendChild(feedRenderer.root);

/* Creamos el lector de feeds */
let reader = new FeedReader('./feeds/xataka.xml');

/* Leemos el contenido de los feeds y lo mostramos en el visor */
reader.fetchData(5).then(articles => {
    let cards = articles.map(article => Card.fromArticle(article))
    feedRenderer.Cards = cards;
});
~~~

***
[Volver a Indice](../readme.md)
