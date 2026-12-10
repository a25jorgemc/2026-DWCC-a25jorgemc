const xhr = new XMLHttpRequest();
xhr.open("GET", "sample.json");
xhr.responseType = 'json'
xhr.send();

xhr.addEventListener("load", function () {
    const obxecto = xhr.response;
    let frase = "Os nomes das gatas son "
    let fraseInfo = "Hai "
    let pequenosNum = 0;
    let femias = 0;
    let machos = 0;

    for (let index = 0; index < obxecto.length; index++) {
        const gata = obxecto[index];
        if ((index == obxecto.length - 2)) {
            frase += gata.name + " e ";

        } else if ((index == obxecto.length - 1)) {
            frase += gata.name + ".";
        } else {
            frase += gata.name + ", ";
        }
        pequenosNum += gata.kittens.length;

        for (const gatito of gata.kittens) {
            if (gatito.gender == "f") {
                femias++;
            } else {
                machos++;
            }
        }
    }
    fraseInfo += pequenosNum + " gatiños: " + femias + " femias e " + machos + " machos.";

    const paragrafo1 = document.createElement("p");
    paragrafo1.append(frase);
    const paragrafo2 = document.createElement("p");
    paragrafo2.append(fraseInfo);

    document.body.append(paragrafo1);
    document.body.append(paragrafo2);

});
