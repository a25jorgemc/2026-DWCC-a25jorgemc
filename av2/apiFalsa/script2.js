const listaTarefas = document.getElementById("lista");
const engadir = document.getElementById("botonEngadir");
const inputEngadir = document.getElementById("tarefas");
inputEngadir.value = "";
let li;
let botonBorrar;
const arrayTarefas = fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
    .then(response => {
        let obxecto = response.json();
        return obxecto;
    })
    .then(obxecto => {
        for (const element of obxecto) {
            botonBorrar = document.createElement("button");
            botonBorrar.append("X");
            li = document.createElement("li");
            li.dataset.id = element.id;
            let estado = "";
            if (element.completed) {
                li.classList.toggle("completada")
            }
            let cadea = "Título: " + element.title + "  ";
            li.append(cadea);
            li.append(botonBorrar)
            listaTarefas.append(li)
        }
    })

function engadirTarefa() {
    if (inputEngadir.value.trim() != "") {
        fetch('https://jsonplaceholder.typicode.com/todos', {
            method: 'POST',
            body: JSON.stringify({
                completed: false,
                title: inputEngadir.value,
                userId: 1,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(json => {
                li = document.createElement("li");
                li.dataset.id = json.id;
                botonBorrar = document.createElement("button");
                botonBorrar.append("X");
                if (json.completed) {
                    li.classList.toggle("completada");
                }
                cadea = "Título: " + json.title;
                li.append(cadea);
                li.append(botonBorrar)
                listaTarefas.append(li);
                inputEngadir.value = ""
            })
    }

}

function borrarTarefa(e) {
    if (e.target.tagName == "BUTTON") {
        let enlace = 'https://jsonplaceholder.typicode.com/todos/' + e.target.parentElement.dataset.id;
        fetch(enlace, {
            method: 'DELETE',
        })
            .then(response => response.json())
            .then(json => {
                e.target.parentElement.remove();
            })
    }
}

function actualizarElemento(e) {
    if (e.target.tagName == "LI") {
        enlace = 'https://jsonplaceholder.typicode.com/todos/' + e.target.dataset.id;
        let completa;

        if (e.target.classList.contains("completada")) {
            completa = false;
        } else {
            completa = true;
        }
        console.log(e.target);

        fetch(enlace, {
            method: 'PATCH',
            body: JSON.stringify({
                completed: completa,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(json => {
                e.target.classList.toggle("completada");
                console.log(json)
            })
    }
}
listaTarefas.addEventListener("click", borrarTarefa)
engadir.addEventListener("click", engadirTarefa)
listaTarefas.addEventListener("click", actualizarElemento)
