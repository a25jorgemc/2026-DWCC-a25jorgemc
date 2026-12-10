let url = 'https://starwarsgallery.netlify.app/assets/';

const inputPersoa = document.getElementById("persona");
const inputEspecie = document.getElementById("especie");

const buttonPersoa = document.getElementById("botonPersoa");
const buttonEspecie = document.getElementById("botonEspecie");

const imagen = document.getElementById("imaxe");

function xerarImaxe(ruta) {
    fetch(ruta)
        .then(response => {
            if (!response.ok) {
                throw new Error("Non se atopou a imaxe")
            }
            imagen.src = ruta;
        })
        .catch(erro => {
            console.log(erro.message);

        })
}
function xerarPersoa() {
    if (inputPersoa.value.trim() != "") {
        xerarImaxe(url + "people/" + inputPersoa.value + ".jpg");
    }
}

function xerarEspecie() {
    if (inputEspecie.value.trim() != "") {
        xerarImaxe(url + "species/" + inputEspecie.value + ".jpg");
    }
}

inputEspecie.value = "";
inputPersoa.value = "";

buttonPersoa.addEventListener("click", xerarPersoa)
buttonEspecie.addEventListener("click", xerarEspecie)
