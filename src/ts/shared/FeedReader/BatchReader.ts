export class BatchReader{
    /*
    a)  Añade un constructor que reciba un parámetro opcional `sources` de tipo `array de string` y lo almacene
        en un campo público. Su valor por defecto será un array vacío. Este parámetro contendrá un array de 
        URLs que apuntan a feeds RSS.
    */
   
    /*
    b)  Implementa el método asíncrono fetchData(). Su declaración se muestra a continuación:
    
        async fetchData(perFeedLimit : number = 0) : Promise<Article[]>
    
        Este método permitirá descargar los datos de todos los feeds feed cuya url
        se encuentre almacenada en el array `sources`. Este método será asíncrono, y devolverá 
        una promesa de tipo "array de Article". El método recibirá un parámetro opcional `perFeedLimit` de 
        tipo number, cuyo valor por defecto será 0, y que se usará para limitar la cantidad de artículos por feed. 

        Ten en cuenta lo siguiente:
        
            - Usa, para extraer los artículos de cada feed, un objeto FeedReader y su método fetchData(), el cual es
              asíncrono. Deberás invocarlo poniendo await delante.

            - Ve metiendo los artículos extraidos en un array allArticles, que inicialmente estará vacío.

            - No olvides ordenar todos los objetos Article del array por fecha antes de devolverlos.
    */
}
  
        
  