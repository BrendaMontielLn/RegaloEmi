

const btnTema = document.getElementById("cambiar-tema");

if (btnTema) {
    btnTema.addEventListener("click", function () {
        document.body.classList.toggle("modo-oscuro");

        if (document.body.classList.contains("modo-oscuro")) {
            btnTema.textContent = "𖤓";
        } else {
            btnTema.textContent = "☾⋆";
        }
    });
}

const fotografias = {
    flores: [
        "IMG/dalia.jpeg",
        "IMG/them.jpeg",
        "IMG/floresrosas.jpeg"
    ],
    gatitos: [
        "IMG/gatoboca.jpeg",
        "IMG/gatocorazon.jpeg",
        "IMG/gatonaraf.jpeg"
    ],
    paisajes: [
        "IMG/arbolbonito.jpeg",
        "IMG/yolo.jpeg",
        "IMG/nueva.jpeg"
    ]
};

const botonesCategoria = document.querySelectorAll(".categoria");
const imagenPrincipal = document.getElementById("imagen-principal");
const botonAnterior = document.getElementById("foto-anterior");
const botonSiguiente = document.getElementById("foto-siguiente");
const numeroFoto = document.getElementById("numero-foto");

let categoriaActual = "flores";
let indiceFoto = 0;

function mostrarFoto() {
    if (!imagenPrincipal || !numeroFoto) return;

    const fotos = fotografias[categoriaActual];
    imagenPrincipal.src = fotos[indiceFoto];
    imagenPrincipal.alt = "Fotografía de " + categoriaActual;
    numeroFoto.textContent = (indiceFoto + 1) + " / " + fotos.length;
}

botonesCategoria.forEach(function (boton) {
    boton.addEventListener("click", function () {
        categoriaActual = boton.dataset.categoria;
        indiceFoto = 0;

        botonesCategoria.forEach(function (elemento) {
            elemento.classList.remove("activa");
        });

        boton.classList.add("activa");
        mostrarFoto();
    });
});

if (botonSiguiente) {
    botonSiguiente.addEventListener("click", function () {
        const fotos = fotografias[categoriaActual];
        indiceFoto++;
        if (indiceFoto >= fotos.length) {
            indiceFoto = 0;
        }
        mostrarFoto();
    });
}

if (botonAnterior) {
    botonAnterior.addEventListener("click", function () {
        const fotos = fotografias[categoriaActual];
        indiceFoto--;
        if (indiceFoto < 0) {
            indiceFoto = fotos.length - 1;
        }
        mostrarFoto();
    });
}




/* opiniones */

const botonesAcordeon = document.querySelectorAll(".boton-acordeon");

botonesAcordeon.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const contenido = boton.nextElementSibling;
        const simbolo = boton.querySelector(".simbolo");
        const estaAbierto = contenido.classList.contains("abierta");

        if (!estaAbierto) {
            contenido.classList.add("abierta");
            contenido.style.maxHeight = (contenido.scrollHeight + 45) + "px";
            contenido.style.opacity = "1";
            if (simbolo) simbolo.textContent = "-";
            boton.setAttribute("aria-expanded", "true");
        } else {
            contenido.classList.remove("abierta");
            contenido.style.maxHeight = "0px";
            contenido.style.opacity = "0";
            if (simbolo) simbolo.textContent = "+";
            boton.setAttribute("aria-expanded", "false");
        }
    });
});


/* mis respuestas*/

const botonesRespuesta = document.querySelectorAll(".opcion");

const mensajes = {
    1: {
        "No le sabes": "ok gay",
        "Estoy de acuerdo": "pos siiiii",
        "Estás loca": "nombre como creeeeees."
    },
    2: {
        "No, está horrible": "a bueno",
        "Más o menos": "si, la verdad esta rancio",
        "Me encantó": "ma te vale"
    },
    3: {
        "Sí, porque está horrible": "gracia gracia",
        "No, un poco": "ya se.",
        "No, está perfecto": "gracia gracia"
    }
};

botonesRespuesta.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const pregunta = boton.dataset.pregunta;
        const respuesta = boton.dataset.respuesta;
        const espacioRespuesta = document.getElementById("respuesta-" + pregunta);
        const opciones = document.querySelectorAll('.opcion[data-pregunta="' + pregunta + '"]');

        opciones.forEach(function (opcion) {
            opcion.classList.remove("seleccionada");
        });

        boton.classList.add("seleccionada");

        if (espacioRespuesta && mensajes[pregunta] && mensajes[pregunta][respuesta]) {
            espacioRespuesta.textContent = mensajes[pregunta][respuesta];
        }
    });
});


/* CALIFICACIÓN */

const estrellas = document.querySelectorAll(".estrella");
const resultadoCalificacion = document.getElementById("resultado-calificacion");

let calificacionActual = 0;

function pintarEstrellas(limite) {
    estrellas.forEach(function (estrella, indice) {
        const valorEstrella = Number(estrella.dataset.calificacion) || (indice + 1);
        if (valorEstrella <= limite) {
            estrella.classList.add("seleccionada");
        } else {
            estrella.classList.remove("seleccionada");
        }
    });
}

estrellas.forEach(function (estrella, indice) {
    estrella.addEventListener("click", function () {
        calificacionActual = Number(estrella.dataset.calificacion) || (indice + 1);
        pintarEstrellas(calificacionActual);

        if (resultadoCalificacion) {
            resultadoCalificacion.textContent =
                "gracias por mi " + calificacionActual + " de calificacion, pero tu no puedes hacer una pagina, gay";
        }
    });
});



mostrarFoto();

/* CARRUSEL DE CANCIONES */

const listaCanciones = [
    {
        titulo: "sin documentos",
        artista: "los daniels",
        imagen: "IMG/acasa.jpeg",
        link: "https://youtu.be/jnDZ_W4DJD4?si=VZeTna3VDgWiiDhf"
    },
    {
        titulo: "punk",
        artista: "girl ultra",
        imagen: "IMG/punk.jpeg",
        link: "https://youtu.be/aSvRlSofYH4?si=nPeh5iOi1bWJ5rMq"
    },
    {
        titulo: "five string serenade",
        artista: "mazzy Star",
        imagen: "IMG/albumorado.jpeg",
        link: "https://youtu.be/IbfKJoh1lNA?si=Pf1WGtjsbmfnn4Se"
    },
    {
        titulo: "Puddles",
        artista: "Not For Radio",
        imagen: "IMG/maria.jpeg",
        link: "https://youtu.be/4d4aPdYCtkQ?si=zSg4fXpt2FyW6wid"
    },

    {
        titulo: "No ordinary love",
        artista: "sade",
        imagen: "IMG/sade.jpeg",
        link: "https://youtu.be/k1k6EUW0czc?si=7D1RRBWizEJAd_6h"
    },

    {
        titulo: "Chinga Tu Madre",
        artista: "Molotov",
        imagen: "IMG/ctm.jpeg",
        link: "https://youtu.be/-u7TJZiaIIk?si=Lp3PUK_bLLjcOdp4"
    }

    
];

const contenedorCanciones = document.getElementById("lista-canciones");
const btnCancionAnterior = document.getElementById("cancion-anterior");
const btnCancionSiguiente = document.getElementById("cancion-siguiente");
const numeroCancion = document.getElementById("numero-cancion");

let indiceCancion = 0;

function mostrarCanciones() {
    if (!contenedorCanciones || listaCanciones.length === 0) return;

    contenedorCanciones.innerHTML = "";
    const cuantasMostrar = Math.min(3, listaCanciones.length);

    for (let i = 0; i < cuantasMostrar; i++) {
        const idx = (indiceCancion + i) % listaCanciones.length;
        const cancion = listaCanciones[idx];

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-cancion";
        tarjeta.innerHTML = `
            <img src="${cancion.imagen}" alt="Portada de ${cancion.titulo}">
            <h3>${cancion.titulo}</h3>
            <p>${cancion.artista}</p>
            <a href="${cancion.link}" target="_blank" rel="noopener noreferrer" class="boton-cancion">
                Escuchar canción
            </a>
        `;

        contenedorCanciones.appendChild(tarjeta);
    }

    if (numeroCancion) {
        numeroCancion.textContent = (indiceCancion + 1) + " / " + listaCanciones.length;
    }
}

if (btnCancionSiguiente) {
    btnCancionSiguiente.addEventListener("click", function () {
        indiceCancion = (indiceCancion + 1) % listaCanciones.length;
        mostrarCanciones();
    });
}

if (btnCancionAnterior) {
    btnCancionAnterior.addEventListener("click", function () {
        indiceCancion = (indiceCancion - 1 + listaCanciones.length) % listaCanciones.length;
        mostrarCanciones();
    });
}

mostrarCanciones();

/* MÚSICA DE FONDO */

const audioFondo = document.getElementById("musica-fondo");
const btnMusica = document.getElementById("boton-musica");

if (audioFondo && btnMusica) {
    audioFondo.volume = 0.35; // Volumen suave (de 0.0 a 1.0)

    btnMusica.addEventListener("click", function () {
        if (audioFondo.paused) {
            audioFondo.play();
            btnMusica.textContent = "🔊";
        } else {
            audioFondo.pause();
            btnMusica.textContent = "🔇";
        }
    });
}