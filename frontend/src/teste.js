let texto = document.getElementById("texto")

function habilitarMenu(){
    let menuCores = document.getElementById("menuCores")
    if(menuCores.style.display === "none"){
        menuCores.style.display = "inline-block"
    }
    else{
        menuCores.style.display = "none"
    }
}
function alterarCor(valor){
    texto.style.color = valor;
}

function negrito(){
    let texto = document.getElementById("texto")
    if(texto.style.fontWeight === "bold"){
        texto.style.fontWeight = "normal"
    }
    else{
        texto.style.fontWeight = "bold"
    }
}
function italico(){
    let texto = document.getElementById("texto")
    if(texto.style.fontStyle === "italic"){
        texto.style.fontStyle = "normal"
    }
    else{
        texto.style.fontStyle = "italic"
    }
}
function sublinhado(){
    let texto = document.getElementById("texto")
    if(texto.style.textDecoration === "underline"){
        texto.style.textDecoration = "normal"
    }
    else{
        texto.style.textDecoration = "underline"
    }
}
/*
function alterarCor(){
    let texto = document.getElementById("texto");
    if(texto.style.color === "gray"){
        texto.style.color = "red"
    }
    else{
        texto.style.color = "gray"
    }
}
*/
function alterarFonte(valor){
    texto.style.fontFamily = valor;
}
 
let tamanhoZoom = 16;
function zoom(valor){
let texto = document.getElementById("texto")
    if(valor === 'aumentar'){
        tamanhoZoom = tamanhoZoom + 1
    }
    else{
        if(tamanhoZoom>12){
        tamanhoZoom = tamanhoZoom - 1
        }
    }
    texto.style.fontSize = tamanhoZoom + "px"
}
     
function ligarLampada(){
 
}
function alterarTema(){
    let corpo = document.body;
    let tema = document.getElementById("tema");
    corpo.classList.toggle("dark-mode")
    if(corpo.classList.contains("dark-mode")){
        tema.innerText = "☀️"
    }
    else{
        tema.innerText = "🌑"
    }
    }