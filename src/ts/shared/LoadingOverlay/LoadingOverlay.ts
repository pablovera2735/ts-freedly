export class LoadingOverlay {
  /*----------------------------------------------------------------------------------------
  a)  Implementa una propiedad HTMLTemplate de tipo string, solo lectura.
      Esta propiedad devolverá la plantilla HTML del componente que se superpondrá en pantalla
      mientras se realizan operaciones de carga de datos. El código HTML para ello es el siguiente:

      <div class="loading-overlay container text-center">
        <div class="row align-items-center">
          <div class="col">
            <div class="spinner-border" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>

      IMPORTANTE: Observa que, a excepción de la clase .loading-overlay, todas las demás que hemos
      utilizado forman parte de Bootstrap 5. Con respecto a .loading-overlay, su declaración es la
      siguiente:

      .loading-overlay .row{
          position: absolute;
          margin: 0;
          top: 0;
          z-index: 1;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0,0,0,0.2);
      }

      .loading-overlay{
        display: none;
      }

      No olvides incluir estas reglas CSS en tu documento HTML. Te recomiendo incluir estas reglas
      en un archivo LoadingOverlay.css, e incluir este archivo en tu documento html de forma externa.
  */

  /*----------------------------------------------------------------------------------------
  b) Declara el constructor de la clase. De momento estará vacío.
  */

  /*----------------------------------------------------------------------------------------
  c) Implementa un método privado _build() que instancie en un HTML DOM la plantilla HTML devuelta por
     la propiedad HTMLTemplate. Para ello:
      - Añade un campo privado _root, de tipo HTMLDivElement.
      - Declara el método privado _build(), y dentro de él haz lo siguiente:
        - Crea un elemento <template> usando el método createElement() de document.
        - Asigna el valor de HTMLTemplate a la propiedad innerHTML de <template>.
          Con ello crearemos el DOM de la plantilla.
        - Almacena en _root una referencia al elemento raíz del DOM que acabas de crear,
          al cual puedes acceder a través de content.firstChild. Adapta su valor a HTMLDivElement.
      - Crea un getter público llamado root, que devuelve el valor de _root.
    
     ¡No olvides invocar el método _build() desde el constructor!
  */

  /*----------------------------------------------------------------------------------------
  d) Implementa una propiedad de solo lectura bodyElement, con un getter que devuelva el 
     elemento <body> del documento HTML actual. Utiliza para ello document.getElementsByTagName()
     Esta propiedad la vamos a usar para "enganchar" el LoadingOverlay al DOM general.

     Una vez implementada, usa esta propiedad en constructor() para engancharle el elemento
     _root de LoadingOverlay. 
  */
 
  /*----------------------------------------------------------------------------------------
  e)  Implementa una propiedad bVisible que permita mostrar/ocultar el LoadingOverlay sin más 
      que establecer su valor a true/false. Para ello:
      - Añade un campo privado _bVisible de tipo boolean, inicializado a false.
      - Añade un getter bVisible que únicamente devolverá el valor de _bVisible.
      - Añade un setter bVisible que realizará las siguientes acciones con el valor recibido:
        - Modifica la propiedad CSS display del element root de LoadingOverlay, estableciéndola a 
          'block' si el valor que se asigna es true, o a 'none' si el valor que se asigna es false.
        - Modifica la propiedad CSS overflow del elemento body, estableciéndola a 'unset' si el valor
          que se recibe es true, o 'auto', si el valor que se recibe es false.
        - Asigna a _bVisible el valor que se recibe.
      
        NOTA: Las propiedades CSS de cualquier elemento HTML se pueden modificar a través de la
        propiedad style.
  */
 
}
