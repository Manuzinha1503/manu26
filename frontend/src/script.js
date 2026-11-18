function somar(){
    let n1 = Number(document.getElementById("n1").value); 
    let n2 = Number(document.getElementById("n2").value);
    let soma = n1 + n2
    let resultado = document.getElementById("resultado")
    resultado.innerHTML= "Resultado: " + soma
}

function verificar(){
    let senha = document.getElementById("senha")
    let aviso = document.getElementById("aviso")
    let tamanho = senha.value.length
    if(tamanho <= 4){
        aviso.style.color = ("red")
        aviso.innerText = "Senha fraca"
    }
    else if(tamanho <= 8){
        aviso.style.color = ("orange")
        aviso.innerText = "Senha media"
    }
    else{
        aviso.style.color = ("green")
        aviso.innerText = "Deu bom"
    }
}

function alteraTema(){
    let corpo = document.body;
    corpo.classList.toggle("dark-mode");
    let botao = document.getElementById("botao");
    if(corpo.classList.contains = "darck-mode"){
        botao.innerText = "Escuro";
    }
    else{
        botao.innerText = "Claro";
    }
}