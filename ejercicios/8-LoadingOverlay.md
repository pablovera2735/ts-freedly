DESARROLLO DE UN AGREGADOR RSS
==============================

[Volver a Indice](../readme.md)

***
## Ejercicio 8. El componente `LoadingOverlay`.
***

Este componente resultará útil de cara a mostrar al usuario una animación de carga mientras se realizan operaciones de entrada/salida.

Para implementarlo, abre el archivo [/src/ts/shared/LoadingOverlay/LoadingOverlay.ts](/src/ts/shared/LoadingOverlay/LoadingOverlay.ts) y realiza todos los apartados que se indican en los comentarios.

Una vez creado, lo podremos usar del siguiente modo:

~~~TypeScript
// Importamos la clase LoadingOverlay
import { LoadingOverlay } from '../../shared/LoadingOverlay/LoadingOverlay.js';

// Usamos la clase LoadingOverlay para crear un objeto LoadingOverlay
let loadingOverlay = new LoadingOverlay();

// Mostramos el LoadingOverlay
loadingOverlay.bVisible = true;

// Ocultamos el LoadingOverlay cuando hayan pasado dos segundos
setTimeout(()=>{
    console.log("La carga ha finalizado");
    loadingOverlay.bVisible = false;
}, 2000);
~~~

Inclúyelo en tu aplicación para mostrar una animación de carga mientras se están leyendo los feeds.

***
[Volver a Indice](../readme.md)
