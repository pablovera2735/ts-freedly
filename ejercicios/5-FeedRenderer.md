DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 5. El componente `FeedRenderer`.
***

Vamos a implementar un componente `FeedRenderer`, el cual permitirá visualizar una colección de objetos `Article`. Para ello hace uso del componente `Card`, implementado en el ejercicio anterior.

Para implementar el componente `FeedRenderer`, abre el archivo [/src/ts/shared/FeedRenderer/FeedRenderer.ts](/src/ts/shared/FeedRenderer/FeedRenderer.ts) y realiza todos los apartados que se indican en los comentarios.

Puedes probar el correcto funcionamiento de `FeedRenderer`. Para ello:
* Modifica [/src/index.html](/src/index.html) para que el elemento `<main>` quede así:
  ~~~HTML
  <main class="p-3 card-viewer">
    <!-- Aquí se mostrará el contenido de los feeds -->
  </main>
  ~~~
  
* Modifica [/src/ts/pages/Home/index.ts](/src/ts/pages/Home/index.ts) para que quede así:

  ~~~TypeScript
  import { FeedRenderer } from '../../shared/FeedRenderer/FeedRenderer.js';

  /* Creamos el componente donde se mostrará el contenido de los feeds */
  let feedRenderer = new FeedRenderer();

  let cardViewerMain = document.querySelector("main.card-viewer");
  cardViewerMain.appendChild(feedRenderer.root);

  // Metemos 12 tarjetas de prueba
  let cards : Card[] = [];
  for(let i=1;i<=12;i++) cards.push(new Card(`Card ${i}`));
  feedRenderer.Cards = cards;
  ~~~

***
[Volver a Indice](../readme.md)
