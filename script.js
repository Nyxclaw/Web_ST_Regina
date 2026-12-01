const ventana = document.getElementById ("mensaje");
const botonCerrar = document.getElementById ("cerrar");
const titulo = document.getElementById ("titulo");
const texto = document.getElementById ("texto");

const botonesAbrir = document.querySelectorAll("button[data-cancion]")

console.log (botonesAbrir, botonCerrar, ventana, titulo, texto);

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
    titulo.textContent = canciones[seleccion].titulo;
    texto.textContent = canciones[seleccion].texto;
    ventana.showModal();
    };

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
