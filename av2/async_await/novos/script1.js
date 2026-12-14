let enlace = "https://pokeapi.co/api/v2/pokemon/";

const nome = document.getElementById("nomePoke");
const imaxe = document.getElementById("imaxePoke");
const listaHabilidades = document.getElementById("habilidadesPoke");

async function collerPokemon() {

    let num = Math.random() * 1000;
    enlace += Math.ceil(num);

    const response = await fetch(enlace);
    const obxectoPokemon = await response.json();

    nome.textContent += obxectoPokemon.name;
    imaxe.src = obxectoPokemon.sprites.other.home.front_shiny;

    for (const habilidad of obxectoPokemon.abilities) {
        const li = document.createElement("li");
        const enlaceHab = document.createElement("a");

        enlaceHab.href = habilidad.ability.url;
        li.append(enlaceHab);
        enlaceHab.append(habilidad.ability.name);

        listaHabilidades.append(li);

        const response2 = await fetch(habilidad.ability.url);
        const obxectoHabilidades = await response2.json();

        enlaceHab.append(" (" + obxectoHabilidades.names[5].name + ")");

    }
}
collerPokemon();