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
        texto: `Cada vez que escucho esta canción, es inevitable regresar al momento en el que te pedí que te casaras conmigo. No solamente por lo que significó aquel día, sino por todo aquello que estaba comenzando.
                Desde que llegaste a mi vida, el futuro dejó de ser una incertidumbre y se convirtió en algo que deseo descubrir. Me emociona pensar en las etapas que aún nos quedan por vivir, en las decisiones que tomaremos juntos y en todos aquellos momentos que todavía no sabemos que se convertirán en nuestros recuerdos favoritos.
                Me emociona pensar en tener una casa contigo, aunque sé que mi hogar no estará definido por sus paredes. Podremos cambiar de casa, de ciudad o incluso de país, y seguiré sintiendo que estoy en casa mientras esté a tu lado.
                Contigo he encontrado una confianza que me permite mirar hacia adelante con tranquilidad.
                Y quiero que sepas que, en cada nuevo comienzo, en cada sueño y en cada etapa de tu vida, siempre contarás conmigo.
                Qué hermoso es saber que todavía tenemos toda una vida de comienzos por compartir.`,
        audio: "assets/songs/telomeres.mp3",
        fondo: src="",
        layout: "left"
    },

    TNDNBTG: {
        titulo: "The Night Does Not Belong to God",
        texto:`Hay algo en los primeros segundos de esta canción que me recuerda a la sensación de haberte conocido. Es algo etéreo, difícil de describir con palabras, pero capaz de acelerar mi corazón incluso ahora.
                Desde el primer momento sentí una conexión contigo cuya profundidad no imaginaba que pudiera existir.
                Me encanta cómo el mundo parece detenerse cuando estamos juntos. Cuando estamos acostados escuchando música, cuando nos abrazamos o incluso cuando simplemente dormimos. No necesitamos que suceda algo extraordinario para que esos momentos sean especiales.
                Contigo puedo existir tal y como soy. Puedo compartir mis pensamientos, mis sueños, mis gustos y hasta las partes más extrañas de mí, sin sentir la necesidad de ocultar absolutamente nada.
                Amo la manera en la que nuestros cuerpos, nuestras mentes y nuestras almas parecen encontrarse. Amo poder compartir contigo tanto la intensidad de nuestras emociones como la tranquilidad del silencio.
                Y si pudiera detener el tiempo en algún instante, probablemente elegiría uno de esos momentos en los que estamos acostados, abrazados, sin ninguna preocupación más allá de lo rápido que parece pasar el tiempo cuando estoy contigo`,
        audio: "assets/songs/tndnbtg.mp3"
    },

    Rain: {
        titulo: "Rain",
        texto: `Antes de conocerte, solía pensar que mis sueños no podían llegar a ser demasiado grandes. No estaba seguro de cuál era mi lugar en el mundo ni de todo aquello que podía llegar a hacer.
                Entonces llegaste tú.
                Comencé a observar la manera en la que hablas de aquello que te apasiona, el amor que depositas en tus proyectos y la determinación con la que persigues tus sueños. Y, sin darte cuenta, me ayudaste a comprender que yo también podía encontrar algo que despertara esa misma pasión dentro de mí.
                Me has inspirado a confiar más en mis capacidades, a creer en mis ideas y a dejar de limitar aquello que puedo imaginar para mi futuro.
                Una de las cosas que más amo de ti es que, además de enamorarme de la persona que eres, me permites descubrir a la persona que yo puedo llegar a ser.
                Quiero que sepas cuánto admiro a la mujer que eres, tus sueños y todo aquello que deseas construir. Me hace inmensamente feliz poder acompañarte mientras tú también descubres hasta dónde puedes llegar.
                Cuando cierro los ojos e imagino mi futuro, encuentro sueños, proyectos y posibilidades que antes no habría considerado.
                Y en medio de todo ello, estás tú.
                No puedo evitar sonreír al imaginarlo.`,
        audio: "assets/songs/rain.mp3"
    },

    Provider: {
        titulo:"Provider",
        texto:`Siempre he sentido que existen muchas maneras de decirte que te amo sin necesidad de pronunciar esas palabras.
                Puedo hacerlo cuidando de ti, escuchándote, acompañándote en tus proyectos o dedicando parte de mi tiempo a crear algo que pueda hacerte sonreír.
                De hecho, lo que estás viendo en este momento es una de esas maneras.
                Cada pequeña parte de este regalo nació de pensar en ti, de escuchar estas canciones y de preguntarme cómo podría convertir todo aquello que me hacen sentir en algo que pudiera compartir contigo.
                Me hace feliz utilizar lo que sé, e incluso aprender aquello que todavía no sé, simplemente porque existe la posibilidad de hacerte feliz.
                No sé qué posibilidades tendré a lo largo de nuestra vida, pero hay algo que sé que nunca te faltará: mi amor. Encontraré distintas maneras de entregártelo, desde los gestos más pequeños hasta aquellas cosas que requieran lo mejor de mí.
                Quiero que, incluso en tus días más difíciles, recuerdes que puedes acercarte a mí. Que puedes encontrar consuelo en mis brazos, confianza en mis palabras y compañía en mi presencia.
                No tienes que estar bien para que yo quiera estar a tu lado.
                Quiero amarte en todas las etapas de tu vida y encontrar, cada día, una nueva manera de demostrártelo.
                Y aunque pasen los años, espero nunca dejar de sorprenderte con todas las formas en las que puedo decirte que te amo.`,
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