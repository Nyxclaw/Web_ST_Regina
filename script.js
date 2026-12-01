const ventana = document.getElementById ("mensaje");
const botonCerrar = document.getElementById ("cerrar");
const titulo = document.getElementById ("titulo");
const texto = document.getElementById ("texto");

const botonesAbrir = document.querySelectorAll("button[data-cancion]")

const canciones = {
    Telomeres: {
        titulo: "Telomeres",
        texto: "mensaje para regis"
    },

    TNDNBTG: {
        titulo: "TNDNBTG",
        texto:"mensaje para regis"
    },

    Rain: {
        titulo: "Rain",
        texto: "mensaje para regis"
    },

    Provider: {
        titulo:"Provider",
        texto:"mensaje para regis"
    }

}

function mostrarCancion (seleccion){
    const cancion = canciones[seleccion];
    texto.textContent = cancion.texto;
    titulo.textContent = cancion.titulo;
    ventana.showModal();
    }

botonesAbrir.forEach(boton => {
    boton.addEventListener("click", () => {
        console.log("Si prendió tu");
        mostrarCancion(boton.dataset.cancion);
});
});

botonCerrar.addEventListener("click", () => {
    console.log("Agarra los huevos!");
    ventana.close();
})
