//cal e o resultado deste código e por que
let promise = new Promise(function (resolve, reject) {
    resolve(1);
    setTimeout(() => resolve(2), 1000);
});
promise.then(console.log);

//1, xa que en caso de q se resolva o console log, vai devolver 1 porq solo se resolve 1 vez