const taboa = document.getElementById("tabla");
const cabeceiraTaboa = document.getElementById("cabeceira");
const busca = document.getElementById("buscador");
const paragrafo = document.getElementById("info");

async function collerDatos() {
    try {
        const resposta = await fetch('15-municipiosCoruna.json');

        if (!resposta.ok) throw new Error('Request Failed');

        const datos = await resposta.json();

        for (const elemento of datos) {
            const fila = document.createElement("tr");
            fila.dataset.id = elemento["Codigo Municipio"]
            const cela = document.createElement("td");
            cela.append(document.createTextNode(elemento["Denominación"]));
            fila.append(cela);

            const cela2 = document.createElement("td");
            cela2.append(document.createTextNode(elemento["Habitantes"]));
            fila.append(cela2);

            const cela3 = document.createElement("td");
            cela3.append(document.createTextNode(elemento["Superficie"]));
            fila.append(cela3);

            const cela4 = document.createElement("td");
            cela4.append(document.createTextNode(elemento["Capitalidad"]));
            fila.append(cela4);

            taboa.append(fila);
        }


    } catch (error) {
        console.log(error);
    }
}
async function verTodos(e) {
    if (e.target.tagName == "TD") {
        let url = "hola.html?id=";
        url += e.target.parentElement.dataset.id;
        for (const element of taboa.rows) {
            element.classList.remove("marcado");
        }
        e.target.parentElement.classList.add("marcado")

        let params = `width=300,height=600`

        const infoAlerta = window.open(url, "mozillaWindow", params)

    }
}

function buscar() {
    for (const row of taboa.rows) {
        if (row == cabeceiraTaboa) {
            continue;
        }
        if (!row.cells[0].textContent.toLowerCase().startsWith(busca.value.toLowerCase())) {
            row.classList.add("oculto")
        } else {
            row.classList.remove("oculto")
        }
    }
}


busca.value = "";
collerDatos();
busca.addEventListener("input", buscar);
taboa.addEventListener("click", verTodos)