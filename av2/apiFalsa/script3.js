let enlace = "https://pokeapi.co/api/v2/pokemon/";

const nome = document.getElementById("nomePoke");
const imaxe = document.getElementById("imaxePoke");
const listaHabilidades = document.getElementById("habilidadesPoke");

function collerPokemon() {
    let num = Math.random() * 1000;
    enlace += Math.ceil(num);
    const pokemon = fetch(enlace)
        .then(response => {
            let obxectoPokemon = response.json();
            return obxectoPokemon;
        })
        .then(obxectoPokemon => {
            nome.textContent += obxectoPokemon.name;
            imaxe.src = obxectoPokemon.sprites.other.home.front_shiny;
            for (const habilidad of obxectoPokemon.abilities) {
                const li = document.createElement("li");
                const enlaceHab = document.createElement("a");

                enlaceHab.href = habilidad.ability.url;
                li.append(enlaceHab);
                enlaceHab.append(habilidad.ability.name);

                listaHabilidades.append(li);
                const fetchHabilidad = fetch(habilidad.ability.url)
                    .then(response2 => {
                        let obxectoHabilidades = response2.json();
                        return obxectoHabilidades;
                    })
                    .then(obxectoHabilidades => {
                        enlaceHab.append(" (" + obxectoHabilidades.names[5].name + ")")
                    })

            }

        })
}
collerPokemon();