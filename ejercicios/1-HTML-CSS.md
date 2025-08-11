DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 1. Diseño HTML y CSS.
***

Vamos a pasar muy por encima en lo que se refiere al diseño con HTML y CSS, para poder entrar rápidamente en la parte de programación con TypeScript. Realiza lo siguiente:

1) Crea un nuevo documento index.html en [/src](/src).
1) Incluye en él la plantilla HTML.
1) Incorpora Bootstrap:
    * Añade, dentro de `<head>`, el siguiente código:
        ~~~HTML
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" >
        ~~~ 
    * Añade, al final de `<body>`, el siguiente código:
        ~~~HTML
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"></script>
        ~~~ 
1) Añade una barra de navegación responsive. Para ello, introduce el siguiente código HTML dentro de `<body>`:
    ~~~HTML
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">
          <img src="./img/rss-flat.png" width="30" height="30" class="d-inline-block align-top" alt="">
          Freedy
        </a>
        <button class="navbar-toggler" type="button" 
            data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" 
            aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Setup</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    ~~~
1) Añade, tras la barra de navegación, el siguiente código para definir el lugar en que se mostrará el contenido de los feeds:
    ~~~HTML
    <main class="p-3 card-viewer">
        <div class="container">
            <div class="row g-3">
                <!-- Aquí se mostrará el contenido de los feeds -->
            </div>
        </div>
    </main>
    ~~~
1) Cada uno de los `item` que extraigamos de los feeds se representará mediante una estructura HTML similar a la que se muestra a continuación. Prueba a incluir varias de estas donde indica el comentario del punto anterior, así verás como funciona el diseño que estamos empleando:
    ~~~HTML
    <div class="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-4 col-xxl-3">
        <div class="card">
            <div><img class="card-img-top" src="../img/1024_2000.jpeg"></div>
            <div class="card-body">
                <h5 class="card-title">La única tecnología realista para colonizar Marte es la propulsión nuclear térmica.
                Y la NASA ya está en ello</h5>
                <h6 class="card-subtitle mb-2 text-muted">Xataka · <i>Javier Jiménez</i> · 31/1/2023, 11:30:43</h6>
                <p class="card-text">
                Que DARPA, la agencia de proyectos de investigación avanzada de defensa de EEUU, lleva años tratando de
                desarrollar un motor de propulsión nuclear térmico lo sabemos desde hace años. Pero DARPA desarrolla
                muchas cosas y la mayoría de ellas no van a ningún sitio.
                </p>
                <div>
                  <a href="https://www.xataka.com/espacio/unica-tecnologia-realista-para-colonizar-marte-propulsion-nuclear-termica-nasa-esta-ello"
                      class="card-link">Leer en Xataka</a>
                </div>
            </div>
        </div>
    </div>
    ~~~
1) Para limitar la longitud tamaño del texto que resume cada artículo, vamos a emplear la siguiente regla css. Inclúyela en el documento HTML del modo que estimes conveniente:

    ~~~CSS
    p.card-text {
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      /* Número máximo de líneas por artículo a mostrar: 3 */
      -webkit-line-clamp: 3;
      line-clamp: 3;
      -webkit-box-orient: vertical;
    }
    ~~~

***
[Volver a Indice](../readme.md)
