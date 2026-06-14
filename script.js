let contador = 0;

let forcaClique = 1;
let amigos = 0;

let precoMaisUm = 20;
let precoAmigo = 100;

let jogoFinalizado = false;


function atualizarTela() {
    document.getElementById("contador").innerText = contador;

    verificarVitoria();
}


function umClick() {
    contador = contador + forcaClique;
    atualizarTela();
}


function melhoriaMaisUm() {

    if (contador >= precoMaisUm) {

        contador = contador - precoMaisUm;

        forcaClique++;

        precoMaisUm = precoMaisUm * 2;

        atualizarTela();

        document.getElementById("melhoriaMaisUm").innerText =
        "Mais Força! (+" + forcaClique + " por clique) - Custo: " + precoMaisUm;

    } else {
        document.getElementById("mensagemModal").innerText =
        "Você precisa de " + precoMaisUm + " pontos.";

        document.getElementById("telaMensagem").style.display = "flex";
    }
}

function melhoriaAmigo() {

    if (contador >= precoAmigo) {

        contador = contador - precoAmigo;

        amigos++;

        precoAmigo = precoAmigo * 2;

        atualizarTela();

        document.getElementById("melhoriaAmigo").innerText =
        "Amigo de anos (+"
        + amigos +
        " a cada 2 segundos) - Custo: "
        + precoAmigo;

    } else {
        document.getElementById("mensagemModal").innerText =
        "Você precisa de " + precoAmigo + " pontos.";

        document.getElementById("telaMensagem").style.display = "flex";
    }
}

setInterval(function () {

    contador = contador + amigos;

    atualizarTela();

}, 2000);


function verificarVitoria() {

    if (contador >= 500 && !jogoFinalizado) {

        jogoFinalizado = true;

        document.getElementById("telaVitoria").style.display = "flex";
    }
}

function reiniciarJogo() {
    location.reload();
}

