const colores = ["green", "blue", "red"];

function colorAletorioABC() {
    const indice = Math.floor(Math.random()* colores.length);
    return colores [indice]    
}

const titulosH5 = document.querySelectorAll("h5");

titulosH5.forEach(function(h5) {
    h5.addEventListener ("click", function(){
        h5.style.color = colorAletorioABC();
    });
});  