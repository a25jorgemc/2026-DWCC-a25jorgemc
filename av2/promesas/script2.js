// Crea unha función á que se lle pase un parámetro e que devolva unha promesa. A
// promesa debe resolverse despois de tres segundos dende que se chamou á función
// e debe devolver o parámetro pasado á función.
// Para probala, fai unha chamada á túa función e mostra por consola o valor devolto
// pola promesa.

function devolvePromesa(parametro) {
    let promesa = new Promise(function (resolve, reject) {
        setTimeout(() => resolve(parametro), 3000);
    });
    return promesa;
}
const promesaFora = devolvePromesa(3);
promesaFora.then(console.log);


