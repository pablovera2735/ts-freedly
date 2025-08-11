DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 7. La clase `BatchReader`.
***

La clase `BatchReader` será capáz de leer una lista de feeds simultáneamente, devolviendo todo el contenido de los mismos en un único array de objetos de la clase `Article`. Para ello hace uso de la clase `FeedReader` anteriormente implementada.

Para implementar la clase `BatchReader`, abre el archivo [/src/ts/shared/FeedReader/BatchReader.ts](/src/ts/shared/FeedReader/BatchReader.ts) y realiza todos los apartados que se indican en los comentarios.

Una vez implementada la debes probar. Modifica [/src/ts/pages/Home/index.ts](/src/ts/pages/Home/index.ts) para que quede así:

~~~TypeScript
import { BatchReader } from '../../shared/FeedReader/BatchReader.js';
import { FeedRenderer } from '../../shared/FeedRenderer/FeedRenderer.js';
import { Card } from '../../shared/FeedRenderer/Card.js';

/* Creamos el visor de feeds */
let feedRenderer = new FeedRenderer();

/* Enganchamos el visor al elemento main.card-viewer dentro de nuestro HTML DOM para que se muestre en la página */
let cardViewerMain = document.querySelector("main.card-viewer");
cardViewerMain.appendChild(feedRenderer.root);

/* Creamos el lector de feeds */
let reader = new BatchReader([
  './feeds/xataka.xml',
  './feeds/genbeta.xml',
  './feeds/gizmodo.xml',
  './feeds/microsiervos.xml'
]);

/* Leemos el contenido de los feeds y lo mostramos en el visor */
reader.fetchData(5).then(articles => {
    let cards = articles.map(article => Card.fromArticle(article))
    feedRenderer.Cards = cards;
});
~~~

***
[Volver a Indice](../readme.md)
