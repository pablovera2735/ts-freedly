export class Article{
    /*----------------------------------------------------------------------------------------
    a) Declara las siguientes propiedades públicas:

        title       Título del artículo (string)
        pubDate     Fecha de publicación (Date)
        link        URL donde se puede leer el artículo (string)
        mediaURL    URL de una imagen representativa del artículo (string)
        author      Nombre del autor del artículo (string)
        abstract    Primer párrafo del artículo, o resumen del artículo (string)
        description Contenido completo del artículo (string)
        site        Nombre del sitio web de donde se ha extraido el artículo (string)
    */
    
    /*----------------------------------------------------------------------------------------
    b) Añade un constructor con el cuerpo vacío. Si quieres, ha que los valores de las
       propiedades anteriormente definidas se puedan establecer directamente desde el
       constructor.
    */

    /*----------------------------------------------------------------------------------------
    c)  Implementa el método estático fromRSSItem(). Su declaración se muestra a continuación:
    
        static fromRSSItem(item : Element, site : string = "") : Article
    
        Este método analizará el elemento RSS <item> que recibe como parámetro y extraerá la 
        información que contiene. El resultado es un objeto de la clase Article cuyo contenido
        ha sido extraido a partir de `item`. Para implementarlo, sigue los siguientes pasos:

        i)   Crea un objeto de la clase Article.

        ii)  Asigna a su propiedad `site` el valor del parámetro site.

        iii) Busca el título del artículo usando item.querySelector("title") y asígnaselo a la
             propiedad `title`.

        iv)  Extrae y almacena en sus campos correspondientes los valores `pubDate`, `autor`, 
             `link` y `description`, de forma similar a como has hecho con `title`. Recuerda que 
             `pubDate` es de tipo Date, así que tendrás que crear un objeto Date para asignarle
             la fecha.

        v)   Extrae el primer párrafo de `description` y asígnaselo a la propiedad `draft`. Para ello, ten en 
             cuenta que probablemente el valor de `description` no será una simple cadena de texto sencillo, 
             sino tratarse de código HTML. Asumiendo esto, lo que haremos será generar el HTML DOM de `description`
             y asignar a `draft` el innerText del primer <p> encontrado. Procede del siguiente modo:

             -  Construye el HTML DOM contenido del artículo usando <template>. Puedes crear este elemento mediante
                document.createElement('template'). Una vez creado, asigna description.trim() a template.innerHTML,
                con ello generarás el HTML DOM. El uso de trim() es para eliminar posibles espcios blanco delante y 
                detrás del texto contenido en description.
    
             -  Ahora que tienes el HTML DOM, haz una búsqueda en él de todos los <p> del cuerpo del artículo, usando
                el método querySelectorAll() de template.content. Quédate solo con los <p> con contenido; es decir,
                aquellos en los que innerText no sea la cadena vacía o una secuencia de espacios en blanco. Para
                hacerlo te recomiendo usar Array.from() y el método filter(). Por cierto, para comprobar si la propiedad
                innerText del <p> contiene texto o no, házle trim() (para eliminar posibles espacios en blanco) y compara
                el resultado con la cadena vacía "".

             -  Si la búsqueda ha devuelto al menos un párrafo, usaremos el `innerText` del primero de ellos como
                valor para `draft`. Si no hay párrafos, probablemente se deba a que description es una cadena de
                texto simple, sin HTML, que ya sea de por sí un resumen del artículo; así que asignaremos su valor,
                tal cual, a `draft`.

        vi) Necesitamos un valor para `mediaURL`. Usa querySelectorAll() de template.content para buscar elementos <img>,
            quédate con el primero de ellos y asigna a `mediaURL` el valor de su atributo `src`. 
    */
}