const ventana = document.getElementById ("mensaje");
const botonCerrar = document.getElementById ("cerrar");
const titulo = document.getElementById ("titulo");
const texto = document.getElementById ("texto");
const reproductor = document.getElementById ("reproductor");

const botonesAbrir = document.querySelectorAll("button[data-cancion]")

// Agregar fondo, incluyendo imagen y si su layout es a la izquierda o derecha.
// Objeto canciones
const canciones = {
    Telomeres: {
        titulo: "Telomeres",
        texto: "mensaje para regis",
        audio: "assets/songs/telomeres.mp3",
        fondo: src="",
        layout: "left"
    },

    TNDNBTG: {
        titulo: "TNDNBTG",
        texto:"mensaje para regis",
        audio: "assets/songs/tndnbtg.mp3"
    },

    Rain: {
        titulo: "Rain",
        texto: "mensaje para regis",
        audio: "assets/songs/rain.mp3"
    },

    Provider: {
        titulo:"Provider",
        texto:"mensaje para regis",
        audio: "assets/songs/provider.mp3"
    }

}

function mostrarCancion (seleccion){
    const cancion = canciones[seleccion];
    texto.textContent = cancion.texto;
    titulo.textContent = cancion.titulo;
    reproductor.src = cancion.audio;
    ventana.dataset.tema = seleccion;
    ventana.showModal();
    }

botonesAbrir.forEach(boton => {
    boton.addEventListener("click", () => {
        console.log("Si prendió tu");
        mostrarCancion(boton.dataset.cancion);
        reproductor.play();
});
});

botonCerrar.addEventListener("click", () => {
    console.log("Agarra los huevos!");
    ventana.close();
})

ventana.addEventListener("close", () => {
    console.log("Oh si hermano, funciona");
    reproductor.pause()
})
