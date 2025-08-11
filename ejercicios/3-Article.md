DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 3. La clase `Article`.
***

En este apartado vas a implementar la clase `Article`, que ofrecerá todo lo necesario para poder generar artículos a partir de los `items` de un feed.La idea es que, cuando leamos el contenido de un feed, cada `item` sea procesado y de lugar a un objeto de la clase Article.

Para implementar la clase `Article`, abre el archivo [/src/ts/shared/FeedReader/Article.ts](/src/ts/shared/FeedReader/Article.ts) y realiza los apartados a) y b). El apartado c) no lo hagas aún, lo dejaremos para más adelante.

Para ir probando el correcto funcionamiento de esta clase, puedes crear el artículo de ejemplo que indicábamos más arriba empleanddo el siguiente código dentro de [/src/ts/pages/Home/index.js](/src/ts/pages/Home/index.js):

~~~TypeScript
import { Article } from '../../shared/FeedReader/Article.js';

let article = new Article();

article.title = 'La única tecnología realista para colonizar Marte es la propulsión nuclear térmica. Y la NASA ya está en ello';
article.pubDate = new Date('31/1/2023, 11:30:43');
article.link = 'https://www.xataka.com/espacio/unica-tecnologia-realista-para-colonizar-marte-propulsion-nuclear-termica-nasa-esta-ello';
article.mediaURL = '../img/1024_2000.jpeg';
article.author = 'Javier Jiménez';
article.abstract = `
    Que DARPA, la agencia de proyectos de investigación avanzada de defensa de EEUU, lleva años tratando de
    desarrollar un motor de propulsión nuclear térmico lo sabemos desde hace años. Pero DARPA desarrolla
    muchas cosas y la mayoría de ellas no van a ningún sitio.`;
article.description = `
    Que DARPA, la agencia de proyectos de investigación avanzada de defensa de EEUU, lleva años tratando de
    desarrollar un motor de propulsión nuclear térmico lo sabemos desde hace años. Pero DARPA desarrolla
    muchas cosas y la mayoría de ellas no van a ningún sitio.`;
article.site = 'Xataka';

console.log(article); // Mostramos el artículo por la consola
~~~

***
[Volver a Indice](../readme.md)
