const params = new URLSearchParams(window.location.search);
const id = params.get('id');
console.log(id);

const comunidade = document.getElementById("CA");
const codCom = document.getElementById("codCA");
const codProv = document.getElementById("codP");
const prov = document.getElementById("prov");
const numInscr = document.getElementById("numIns");
const codMuni = document.getElementById("codMun");
const denomi = document.getElementById("denom");
const dataInsc = document.getElementById("dataIns");
const capital = document.getElementById("capit");
const habitantes = document.getElementById("habit");
const superficie = document.getElementById("superf");
const densidade = document.getElementById("densidad");

async function atoparDatos(params) {
    try {
        const resposta = await fetch('15-municipiosCoruna.json');

        if (!resposta.ok) throw new Error('Request Failed');

        const datos = await resposta.json();

        for (const elemento of datos) {
            if (elemento["Codigo Municipio"] == id) {
                comunidade.append(document.createTextNode(elemento["Comunidad Autónoma"]))
                codCom.append(document.createTextNode(elemento["Código de CA"]))
                codProv.append(document.createTextNode(elemento["Codigo Provincia"]))
                prov.append(document.createTextNode(elemento["Provincia"]))
                numInscr.append(document.createTextNode(elemento["Número de inscripción"]))
                codMuni.append(document.createTextNode(elemento["Codigo Municipio"]))
                denomi.append(document.createTextNode(elemento["Denominación"]))
                dataInsc.append(document.createTextNode(elemento["Fecha de inscripción"]))
                capital.append(document.createTextNode(elemento["Capitalidad"]))
                habitantes.append(document.createTextNode(elemento["Habitantes"]))
                superficie.append(document.createTextNode(elemento["Superficie"]))
                densidade.append(document.createTextNode(elemento["Densidad"]))

            }
        }


    } catch (error) {
        console.log(error);
    }
}
atoparDatos()