// 3. Crea unha función que reciba un parámetro e devolva unha promesa.
//     a.Se o parámetro non é un número, debe rexeitar a promesa inmediatamente e
// devolver un Erro indicando “Erro.O parámetro non é un número”.
// b.Se o parámetro é un número impar, debe resolver a promesa despois de 1
// segundo e devolver “Impar”.
// c.Se o parámetro é un número par, debe rexeitar a promesa despois de 2
// segundos e devolver un erro co texto “Par”

function promesasPar(parametro) {
    let promesa = new Promise(function (resolve, reject) {
        if (!Number(parametro)) {
            reject(new Error("Erro. O parámetro non é un número"))
        } else if (parametro % 2 != 0) {
            setTimeout(() => resolve("Impar"), 1000);
        } else if (parametro % 2 == 0) {
            setTimeout(() => reject(new Error("Par")), 2000);
        }
    });

    return promesa;
}

const promesaFora = promesasPar(2);

promesaFora.then(
    (result) => console.log(result))
    .catch(
        (error) => console.log(error));


