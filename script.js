const botonAbrir = document.getElementById("abrir");
const ventana = document.getElementById ("mensaje");
const botonCerrar = document.getElementById ("cerrar");

console.log (botonAbrir, botonCerrar, ventana);

botonAbrir.addEventListener("click", () => {
    console.log("Si prendió tu");
    ventana.showModal();
});

botonCerrar.addEventListener("click", () => {
    console.log("Agarra los huevos!");
    ventana.close();
})