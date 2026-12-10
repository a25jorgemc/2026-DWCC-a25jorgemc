// Neste exercicio vaise usar a API https://jsonplaceholder.typicode.com/ que contén,
// entre outras cousas, información falsa de posts e comentarios.

// Debes elaborar unha páxina web que conteña un formulario con un campo input,
// para introducir o id dun usuario (un número entre 1 e 10), e un botón. Ao pulsar o
// botón, farase unha petición ao servidor para que devolva todos os posts do id de
// usuario indicado no formulario. Así, por exemplo, para o usuario con id = 1, a url de
// consulta será https://jsonplaceholder.typicode.com/posts?userId=1. Tamén é válida a
// URL https://jsonplaceholder.typicode.com/users/1/posts.
// Coa información recibida debe crearse unha táboa e mostrar na páxina web toda a
// información dos posts do usuario co id indicado no formulario. Isto debe suceder sen
// necesidade de recargar a páxina web.
const botonEnviar = document.getElementById("botonEnviar");
let response = [];


function collerPost() {
    const inputId = document.getElementById("idPersoa").value;
    let cadeaEnlace = 'https://jsonplaceholder.typicode.com/posts?userId=' + inputId;
    const arrayPosts = fetch(cadeaEnlace)
        .then(response => {
            let obxecto = response.json();
            return obxecto;
        })
        .then(obxecto => {
            if (document.querySelector("table")) {
                document.querySelector("table").remove();
            }
            const tabla = document.createElement("table");
            let thId = document.createElement("th");
            thId.append("ID");
            let thTitle = document.createElement("th");
            thTitle.append("Title");
            let thBody = document.createElement("th");
            thBody.append("Body");
            tabla.append(thId)
            tabla.append(thTitle)
            tabla.append(thBody)
            document.body.append(tabla);


            for (const element of obxecto) {
                const fila = document.createElement("tr");

                const tdId = document.createElement("td");
                tdId.append(element.id)
                fila.append(tdId);

                const tdTitle = document.createElement("td");
                tdTitle.append(element.title)
                fila.append(tdTitle);

                const tdBody = document.createElement("td");
                tdBody.append(element.body)
                fila.append(tdBody);

                tabla.append(fila)
            }
        });


}



botonEnviar.addEventListener("click", collerPost)
