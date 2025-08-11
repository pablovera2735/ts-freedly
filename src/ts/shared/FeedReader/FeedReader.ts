export class FeedReader{
    /*
    a) Añade un constructor que reciba un parámetro `url` de tipo `string` y lo almacene
        en un campo público.
    */

    /*
    b)  Implementa el método asíncrono fetchData(). Su declaración se muestra a continuación:
    
        async fetchData(limit = 0) : Promise<Article[]>
    
        Este método permitirá descargar los datos del feed indicado en la propiedad url. Este
        método será asíncrono, y devolverá una promesa de tipo "array de Article". El método 
        recibirá un parámetro opcional `limit` de tipo number, cuyo valor por defecto será 0.

        Sigue los siguientes pasos para implementarlo:

        1)  Utiliza fetch() para descargar el documento XML del Feed y almacénalo en una variable local
            `response`, de tipo Response. El método fetch() trabaja de forma asíncrona, así que no olvides
            usar await al invocarlo.
            
        2)  Utliza el método text() de `response` para extraer el texto del documento XML descargado,
            y almacénalo en una variable local denominada `xmlString`, de tipo string. Este método también
            es asíncrono, así que no olvides usar await al invocarlo.
            En este punto solo hemos conseguido obtener en una variable el texto del documento XML. Ahora
            toca procesarlo y generar su XML DOM.
            
        3)  Crea un nuevo DOMParser y almacena una referencia a él en una variable `parser`, de tipo DOMParser.
        
        4)  Utiliza `parser` para construir el DOM del XML almacenado en `xmlString`. Para ello, utiliza el
            método parseFromString() de `parser`. Llámalo usando el valor de `xmlString`, y como
            segundo parámetro "text/xml". Almacena una referencia al DOM generado en una variabe
            local `xmlDoc`. La usaremos posteriormente para extraer información del Feed.

        5)  Ahora que tienes el DOM, ya puedes usar su API para extraer la información necesaria para construir
            los artículos. En concreto, debes extraer la siguiente información:

            i) Extrae el título de la fuente RSS

            ii) Obtén una colección con todos los Element <item> utilizando el método 
                getElementsByTagName():

            ii) Transforma la colección de Element en un array de Element, utilizando Array.from():

            iii) Abre Article.ts e implementa el método estático fromRSSItem() que se especifica en su apartado c)
                 Este método es esencial, ya que nos permitirá construir un Article a partir de la información
                 almacenada en un <item> RSS. Sin embargo, NO TE RECOMIENDO QUE LO IMPLEMENTES COMPLETAMENTE AHORA.

                 En su lugar, es preferible que de momento limites su funcionamiento a mera devolución de un Article
                 con los valores predeterminados, y que continúes por aquí. Posteriormente, una vez completada la
                 implementación de FeedReader, completa gradualmente la implementación de fromRSSItem()
                 hasta que consigas extraer todos los datos de cada <item> correctamente.

            iv) Construye, a partir del array de elementos <item>, un array de objetos Article. Para ello:

                a.  Genera, para cada <item>, su correspondiente objeto Article. 
                    Utiliza map() para procesar el array, y el método estático Article.fromRSSItem()
                    para construir cada artículo a partir de su item correspondiente.

                b. Ordena todos los Article por fecha, de mas a menos reciente usando el método sort()
                   pasándole la siguente función de ordenación:

                   (a ,b) => b.pubDate.getTime() - a.pubDate.getTime()

                c. Si el valor de limit es mayor que 0, úsalo para limitar la cantidad de articles a devolver.
                   Para ello usa el método slice().

        6)  Finalmente, devuelve el array de objetos Article que has construido.
    */
}