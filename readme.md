DESARROLLO DE UN AGREGADOR RSS
==============================
## Feeds. Los lenguajes RSS y ATOM
***
Un __feed__ es un medio de redifusión de contenido web. Se utiliza para suministrar información actualizada frecuentemente a sus suscriptores. En su jerga, cuando una página web redifunde su contenido mediante una fuente web, los internautas pueden suscribirse a ella para estar informados de sus novedades. Los interesados pueden usar un programa agregador para acceder a sus fuentes suscritas desde un mismo lugar.

Actualmente se usan mayoritariamente dos formatos de feed: RSS y Atom.  Estos formatos presentan las siguientes características:

* __Están escritos en XML__. Ello hace que sean muy fácil su procesamiento por parte de las aplicaciones, de ahí que existan muchas que nos permiten leer y consumir feed. Tales aplicaciones se pueden denominar clientes RSS, agregadores, etc.
* __Para consumir un feed nos debemos suscribir a él__, y para ello solo necesitamos su URL. Una vez contemos con ella solo tendremos que registrarla en nuestro agregador o cliente RSS.
* __Los feeds pueden ser leídos desde aplicaciones de cualquier tipo__: aplicaciones Web, aplicaciones instaladas en nuestro PC, aplicación móvil instalada en un smartphone o tablet, etc. Es decir, el feed de un blog lo podemos consumir en cualquier sitio y momento.

***
## Objetivo: Freedly, un agregador de contenidos sencillo
***
El objetivo de esta práctica es implementar un agregador de contenidos RSS básico, que llamaremos __Freedly__. Lo vamos a implementar, como no podría ser de otro modo, a modo de Aplicación Web.

En principio, Freedly __solo soportará el formato RSS__ ([Ver documentación aquí](https://www.w3schools.com/xml/xml_rss.asp)), el cual resulta ser más frecuente que el formato Atom. No obstante, cuando acabes la práctica podrás incluir soporte para este otro formato si te atreves a implementarlo. El aspecto de la aplicación una vez la hayamos finalizado será el siguiente:

<img src="img/desktop-view.png" alt="Vista de escritorio" height="300"/>

La aplicación será totalmente responsive. Eso significa que su diseño se adaptará automáticamente a cualquier tamaño de pantalla. Así, si visualizamos la aplicación en el navegador de un smartphone, su aspecto será el siguiente:

<img src="img/smartphone-view.png" alt="Vista de smartphone" height="500"/>

***
## Tecnologías a emplear: Vanilla TypeScript y Bootstrap 5
***
Para su desarrollo, además de emplear lo que sabemos de HTML y CSS, también usaremos las siguientes tecnologías:
* __Vanilla TypeScript__. Este término alude al uso de TypeScript sin ningún tipo de librería o framework adicional. Es simplemente el lenguaje de programación TypeScript sin ninguna adición, como lo podría ser el uso de algún framework como Angular, React, VueJS o jQuery.
* __Bootstrap 5__. Se trata de un framework CSS muy útil para la construcción de diseños web modernos y responsive. Ahorra mucho trabajo y ofrece resultados de calidad profesional. Su uso también requiere la incorporación de algunas librerías JavaScript cuyo funcionamiento será totalmente transparente para nosotros. Gracias al uso de Bootstrap, podemos conseguir con relativa facilidad que el diseño de la aplicación sea responsive; es decir, que se adapte de forma adecuada a todo tipo de pantallas, desde escritorio hasta dispositivos móviles como smartphones y tablets.

***
## Feeds de prueba
***
Nuestra aplicación estará configurada por defecto para leer noticias de los siguientes feeds RSS:

+ https://www.genbeta.com/feedburner.xml
+ https://es.gizmodo.com/rss
+ https://www.microsiervos.com/index.xml
+ https://www.xataka.com/feedburner.xml

Sin embargo, para evitar tener problemas con [CORS](https://developer.mozilla.org/es/docs/Web/HTTP/CORS), trabajaremos sobre copias locales de estos feeds que se almacenarán en el directorio [./feeds](./feeds/). Si lo deseas, puedes actualizar estos archivos xml a la versión que se puede descargar en la actualidad.

Una vez terminada la aplicación, veremos un método que permita descargar directamente desde la URL de cada feed sin que CORS nos cause problemas.

Puedes probar a abrir cualquiera de estos enlaces en el navegador, verás que se trata de meros documentos XML, ya que RSS no es más que un dialecto XML, y uno bastante sencillo. También te dejo aquí un feed Atom, por si quieres comparar los formatos:

+ https://www.tecnoblog.guru/feeds/posts/default

***
## Desarrollo de la aplicación
***

Para desarrollar Freedly, realiza los siguientes ejercicios:

* [Ejercicio 1. Diseño HTML y CSS.](/ejercicios/1-HTML-CSS.md)
* [Ejercicio 2. El archivo `index.ts`.](/ejercicios/2-index.ts.md)
* [Ejercicio 3. La clase `Article`.](/ejercicios/3-Article.md)
* [Ejercicio 4. El componente `Card`.](/ejercicios/4-Card.md)
* [Ejercicio 5. El componente `FeedRenderer`.](/ejercicios/5-FeedRenderer.md)
* [Ejercicio 6. La clase `FeedReader`.](/ejercicios/6-FeedReader.md)
* [Ejercicio 7. La clase `BatchReader`.](/ejercicios/7-BatchReader.md)
* [Ejercicio 8. El componente `LoadingOverlay`.](/ejercicios/8-LoadingOverlay.md)