let promesa = fetch(
    'https://randomuser.me/api/'
)
const imaxe = document.getElementById("imaxePersoa");
const nome = document.getElementById("nome");
const correo = document.getElementById("correo");
const telefono = document.getElementById("tlf");
const cidade = document.getElementById("cidade");
const pais = document.getElementById("pais");
const idade = document.getElementById("idade");
const botonXerar = document.querySelector("button");
const cargando = document.querySelector("p");

function xerar(params) {
    promesa = fetch(
        'https://randomuser.me/api/'
    )
    promesa.then((response) => {
        cargando.style.display = "block";
        let obxecto = response.json();
        return obxecto;
    }).then((data) => {
        cargando.style.display = "none";
        nome.textContent = "";
        correo.textContent = "";
        telefono.textContent = "";
        cidade.textContent = "";
        pais.textContent = "";
        idade.textContent = "";

        for (const campo of data.results) {
            imaxe.src = campo.picture.large;

            nome.append(document.createTextNode("Nome: " + campo.name.first + " " + campo.name.last))
            correo.append(document.createTextNode("Email: " + campo.email))
            telefono.append(document.createTextNode("Teléfono: " + campo.phone))
            cidade.append(document.createTextNode("Cidade: " + campo.location.city))
            pais.append(document.createTextNode("País:" + campo.location.country))
            idade.append(document.createTextNode("Idade: " + campo.dob.age))

        }

    })
}
xerar();
botonXerar.addEventListener("click", xerar)