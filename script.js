// Seleccionamos todos los botones que tengan la clase 'like'
let buttons = document.querySelectorAll(".like");

// Añadimos el evento clic a cada uno de ellos de forma dinámica
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // 1. Buscamos el elemento span que está dentro del mismo contenedor de likes
        let spanElemento = this.parentElement.querySelector('span');
        
        // 2. Convertimos el texto actual a número entero
        let likesActuales = parseInt(spanElemento.innerText);
        
        // 3. Aumentamos el valor y lo volvemos a pintar en el HTML
        spanElemento.innerText = likesActuales + 1;
    });
});
