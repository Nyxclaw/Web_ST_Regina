const ventana = document.getElementById ("mensaje");
const botonCerrar = document.getElementById ("cerrar");
const titulo = document.getElementById ("titulo");
const texto = document.getElementById ("texto");
const reproductor = document.getElementById ("reproductor");

const botonesAbrir = document.querySelectorAll("button[data-cancion]")
const progreso = document.getElementById("progreso");
const tiempoActual = document.getElementById("tiempoActual");
const duracion = document.getElementById("duracion");

const botonReproducir = document.getElementById("reproducir");
const botonRetroceder = document.getElementById("retroceder");
const botonAdelantar = document.getElementById("adelantar");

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

botonReproducir.addEventListener("click", () => {
    if (reproductor.paused) {
        reproductor.play();
    } else {
        reproductor.pause();
    }
});

reproductor.addEventListener("play", () => {
    botonReproducir.classList.add("is-playing");
    botonReproducir.setAttribute("aria-label", "Pausar");
});

reproductor.addEventListener("pause", () => {
    botonReproducir.classList.remove("is-playing");
    botonReproducir.setAttribute("aria-label", "Reproducir");
});

reproductor.addEventListener("ended", () => {
    botonReproducir.classList.remove("is-playing");
    botonReproducir.setAttribute("aria-label", "Reproducir");
});

function formatearTiempo(segundos) {
    if (!Number.isFinite(segundos)) {
        return "0:00";
    }

    const minutos = Math.floor(segundos / 60);
    const resto = Math.floor(segundos % 60);

    return `${minutos}:${String(resto).padStart(2, "0")}`;
}

reproductor.addEventListener("loadedmetadata", () => {
    duracion.textContent = formatearTiempo(
        reproductor.duration
    );

    progreso.max = reproductor.duration;
});

reproductor.addEventListener("timeupdate", () => {
    tiempoActual.textContent = formatearTiempo(
        reproductor.currentTime
    );

    progreso.value = reproductor.currentTime;
});

reproductor.addEventListener("loadstart", () => {
    progreso.value = 0;
    tiempoActual.textContent = "0:00";
    duracion.textContent = "0:00";
});

progreso.addEventListener("input", () => {
    if (Number.isFinite(reproductor.duration)) {
        reproductor.currentTime = Number(progreso.value);
    }
});

botonRetroceder.addEventListener("click", () => {
    reproductor.currentTime = Math.max(
        0,
        reproductor.currentTime - 10
    );
});

botonAdelantar.addEventListener("click", () => {
    if (Number.isFinite(reproductor.duration)) {
        reproductor.currentTime = Math.min(
            reproductor.duration,
            reproductor.currentTime + 10
        );
    }
});