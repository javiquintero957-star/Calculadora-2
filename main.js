const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".btn");
    // Se agrega un evento a cada boton de la calculadora, dependiendo del boton se ejecuta una accion diferente
botones.forEach(boton => {
    boton.addEventListener("click", () => {
const botonApretado = boton.dataset.valor || boton.textContent;
// Si el boton es "C" se reinicia la pantalla a 0
if (boton.id === "c") {
            pantalla.textContent = "0";
    return;
}
// Si el boton es "borrar" se borra el ultimo caracter de la pantalla, si solo queda un caracter o hay un error se reinicia la pantalla a 0
if (boton.id === "borrar") {
            if (pantalla.textContent.length === 1 || pantalla.textContent === "Error!") {
                pantalla.textContent = "0";
                // Si solo queda un caracter o hay un error, se reinicia la pantalla a 0
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }
// Si el boton es "igual" se evalua la expresion matematica en la pantalla, si hay un error se muestra "Error!"
        if (boton.id === "igual") {
            try {
                pantalla.textContent = eval(pantalla.textContent);
            } catch {
                pantalla.textContent = "Error!";
            }
    return;
}
// Si el boton es un numero o simbolo, se agrega a la pantalla, si la pantalla esta en 0 o hay un error se reemplaza por el boton apretado
if (pantalla.textContent === "0" || pantalla.textContent === "Error!") {
            pantalla.textContent = botonApretado;
        } else {
            pantalla.textContent += botonApretado;
        }
    })
})