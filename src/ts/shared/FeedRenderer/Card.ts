export class Card{
    /*----------------------------------------------------------------------------------------
    a) Implementa una propiedad de solo lectura HTMLTemplate, en cuyo getter devolverás la
        plantilla en que se basará el componente Card. La plantilla será la siguiente:

        <div class="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-4 col-xxl-3">
            <div class="card">
                <div><img class="card-img-top"></div>
                <div class="card-body">
                    <h5 class="card-title"></h5>
                    <h6 class="card-subtitle mb-2 text-muted"></h6>
                    <p class="card-text"></p>
                    <p><a class="card-link"></a></p>
                </div>
            </div>
        </div>
        
        IMPORTANTE: Observa que no hemos incluido el contenido de los elementos, sino que los 
        hemos dejado vacíos. Posteriormente lo estableceremos desde código.
        Además de esto, observa que el diseño de nuestra Card está basado al 100% en Bootstrap 5.
    */

    /*----------------------------------------------------------------------------------------
    b) Implementa un método privado _build() que instancie en un HTML DOM la plantilla HTML 
       devuelta por la propiedad HTMLTemplate. Para ello:

        - Añade un campo privado _root, de tipo HTMLDivElement.
        - Declara el método privado _build(), y dentro de él haz lo siguiente:
        - Crea un elemento <template> usando el método createElement() de document.
        - Asigna el valor de HTMLTemplate a la propiedad innerHTML de <template>.
          Con ello crearemos el DOM de la plantilla.
        - Almacena en _root una referencia al elemento raíz del DOM que acabas de crear,
          al cual puedes acceder a través de content.firstChild. Adapta su valor a HTMLDivElement.
        - Crea un getter público llamado root, que devuelve el valor de _root.
    */
   
    /*----------------------------------------------------------------------------------------
    c) Implementa el constructor de la clase. Este recibirá los siguientes parámetros
        opcionales, cuyos valores por defecto indico aquí. Usa el tipo de datos adecuado:

        PARÁMETRO   VALOR POR DEFECTO
        -----------------------------
        title       Título de la tarjeta 
        subtitle    Subtítulo de la tarjeta 
        text        Un párrafo de texto Lorem ipsum 
        url         #, 
        urlCaption  Abrir
        mediaUrl    ./img/def-img.svg

        Haz una llamada al método _build() para construir el HTML DOM del componente Card. A partir
        de este momento podrás acceder a él a través de la propiedad root, definida anteriormente.

        Aún no haremos nada con los parámetros recibidos por el constructor, pero más adelante los
        mapearemos a las diferentes partes del componente Card.
    */
   
    /*----------------------------------------------------------------------------------------
    d) Implementa una propiedad Title, de tipo string. Para ello:
        - Declara un campo privado _title de tipo string.
        - Implementa el getter de Title. En él simplemente devuelves el valor de _title.
        - Impementa el setter de Title. En él realizarás lo siguiente:
            - Asignas a _title el nuevo valor.
            - Obtienes una referencia al <h5> que contiene el título de la plantilla. 
              Para ello utiliza el método querySelector() de root.
            - Establece como contenido de este elemento el nuevo valor.
        
        Una vez impementada, vé al constructor y asigna a Title el valor title que se recibe
        como parámetro. Haz esto despues de la llamada a _build(), sino se generará un error.
        
        PROPUESTA DE MEJORA: Idea un mecanismo que evite tener que hacer una llamada a 
        querySelector() cada vez que se use el setter de Title.
    */
   
    /*----------------------------------------------------------------------------------------
    e) Implementa las propiedades Subtitle, Text, Url, UrlCaption y MediaUrl de forma similar
       a como hiciste con Title en el apartado anterior. Una vez implementadas, usalas en el 
       constructor para asignarles el valor recibido.
    */
   
    /*----------------------------------------------------------------------------------------
    f)  Implementa un método estático fromArticle(). Su declaración se muestra a continuación:
    
        static fromArticle(article : Article)

        Este método permitirá construir un componente Card a partir de la información contenida
        en el objeto Article recibido como parámetro. Para ello, ten en cuenta lo siguiente:
    
       - Primero tienes que crear un componente Card.

       - Seguidamente asignarás los siguientes valores para sus propiedades:
            Title        "titulo"
            Subtitle     Concatenar "sitio", "autor" y "pubDate", separados por comas. Poner "autor" en cursiva
            Text         "abstract"
            MediaUrl     "mediaUrl" solo si está especificada, sino mantener el valor actual
            Url          "link" solo si está especificada, sino mantener el valor actual
            UrlCaption   `Leer en ${article.site}` solo si 'site' está especificada, sino mantener el valor actual

       - Finalmente, lo devuelves.

    */

}
