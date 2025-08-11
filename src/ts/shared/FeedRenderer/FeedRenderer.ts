export class FeedRenderer{
    /*----------------------------------------------------------------------------------------
    a) Implementa una propiedad de solo lectura HTMLTemplate, en cuyo getter devolverás la
        plantilla en que se basará el componente FeedRenderer. La plantilla será la siguiente:

        <div class="container">
            <div class="row g-3">
            </div>
        </div>
        
        IMPORTANTE: Observa que dentro del div interior es donde engancharemos todos los
        componentes Card que se desee visualizar.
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
    c)  Implementa el constructor de la clase. Este recibirá los siguientes parámetros
        opcionales, cuyos valores por defecto indico aquí. Usa el tipo de datos adecuado:

        PARÁMETRO   TIPO                    VALOR POR DEFECTO
        -----------------------------------------------------
        cards       Array de objetos Card   Array vacío

        Dentro de él:
            - Haz una llamada al método _build() para construir el HTML DOM del componente FeedRenderer.
              A partir de este momento podrás acceder a él a través de la propiedad root, definida anteriormente.
            - El parámetro "cards" no lo usaremos hasta que implementemos la propiedad Cards en el apartado d).
    */
   
    /*----------------------------------------------------------------------------------------
    d) Implementa la propiedad Cards, de tipo Card[]. Para ello:
        - Declara un campo privado _cards de tipo Card[].
        - Implementa el getter de Cards. En él simplemente devuelves el valor de _cards.
        - Impementa el setter de Cards. En él realizarás lo siguiente:
            - Asignas a _cards el nuevo valor.
            - Obtienes una referencia al <div> interior de la plantilla (clase .row) usando
              para ello el método querySelector() de root y almacénala en una variable
              llamada, por ejemplo, "mainDiv" de tipo HTMLDivElement.
            - Eliminas todos los hijos que pueda tener este <div>.
            - Haces que los elementos root de todas las cartas sean hijos de este <div>, usando
              el método appendChild() de "mainDiv".
        
        Una vez impementada, vé al constructor y asigna a Cards el valor cards que se recibe
        como parámetro. Haz esto después de la llamada a _build(), sino se generará un error.
        
        PROPUESTA DE MEJORA: Idea un mecanismo que evite tener que hacer una llamada a 
        querySelector() cada vez que se use el setter de Cards.
    */
   
}
