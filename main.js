// let nombre: string = "Serena";
// console.log(nombre.length);
// function obtenerLongitud<T extends {length: number}>(obj: T): number{
//     let longitud: number = obj.length;
//     let tipo: string = typeof obj;
//     console.log(`El tipo de dato es: ${tipo} y la longitud es: ${longitud}`);
//     return obj.length;
// }
// console.log(obtenerLongitud("Hola"));
// console.log(obtenerLongitud([1, 2, 3, 4, 5, 6, 7, 8, 9]));
//Ejercicio
// // Objetivo
// Crear una funcion generica que pueda obtener tanto la longitud como una descripcion personalizada de cualquier objeto que tenga una propiedad lenth. ademas pueda recibir un parametro adicional opcional para mostrar
function analizarElemento(elemento, descripcion) {
    var tipo = typeof elemento;
    var longitud = elemento.length;
    var mensaje = descripcion
        ? "descripcion: ".concat(descripcion)
        : "No se proporciono una descripcion";
    console.log("Tipo: ".concat(tipo));
    console.log("longitud: ".concat(longitud));
    console.log(mensaje);
    return {
        tipo: tipo,
        longitud: longitud,
        description: descripcion !== null && descripcion !== void 0 ? descripcion : "Sin descripcion"
    };
}
// Pruebas
// console.log(analizarElemento("Cristobal es un nombre"));
// console.log(analizarElemento([1,2,34,5], "Arreglo con numeros"));
console.log(analizarElemento({ length: 5 }, "Personalizado con length"));
