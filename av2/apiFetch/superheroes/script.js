const promesa = fetch(
    'superheroes.json'
)
const cabeceira = document.querySelector("header");
const seccion = document.querySelector("section");
promesa.then((response) => {
    let obxecto = response.json();
    return obxecto;
}).then((obxecto) => {

    const titulo = document.createElement("h1");
    const paragrafoHome = document.createElement("p");

    let fraseHeader = "Hometown: ";
    fraseHeader += obxecto.homeTown + " // Formed: " + obxecto.formed;
    paragrafoHome.append(fraseHeader);

    for (const membro of obxecto.members) {
        const artigo = document.createElement("article");
        const subtitulo = document.createElement("h2");
        const parrIdentidade = document.createElement("p");
        const parrAge = document.createElement("p");
        const parrSuperpower = document.createElement("p");
        const listaPoderes = document.createElement("ul");

        subtitulo.append(membro.name);
        parrIdentidade.append("Secret identity: " + membro.secretIdentity);
        parrAge.append("Age: " + membro.age);
        parrSuperpower.append("Superpowers:")

        artigo.append(subtitulo);
        artigo.append(parrIdentidade);
        artigo.append(parrAge);
        artigo.append(parrSuperpower);
        artigo.append(listaPoderes);
        for (const poder of membro.powers) {
            const li = document.createElement("li");
            li.append(poder);
            listaPoderes.append(li);
        }
        seccion.append(artigo)
    }


    titulo.append(obxecto.squadName);
    cabeceira.append(titulo);
    cabeceira.append(paragrafoHome);
})