
let buttons = document.querySelectorAll(".like");


buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        
        let spanElemento = this.parentElement.querySelector('span');
        
        
        let likesActuales = parseInt(spanElemento.innerText);
        
        
        spanElemento.innerText = likesActuales + 1;
    });
});
