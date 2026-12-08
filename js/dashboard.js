// =========================================================
// DASHBOARD.JS — Código que é SÓ do Dashboard
// (usado em dashboard.html)
//
// A proteção da página, o botão Sair e o menu do celular estão
// no painel.js, que é comum a todas as páginas do professor.
// Aqui fica só o que é exclusivo do Dashboard: o calendário.
// =========================================================


// =========================================================
// CALENDÁRIO
// Em vez de escrever 30 dias à mão no HTML, o JavaScript monta
// o mês sozinho. As setas trocam para o mês anterior ou o seguinte.
// =========================================================

// 1. Seleciona os elementos do calendário
const tituloCalendario = document.querySelector("#calendario-titulo");
const diasCalendario = document.querySelector("#calendario-dias");
const botaoMesAnterior = document.querySelector("#mes-anterior");
const botaoMesSeguinte = document.querySelector("#mes-seguinte");

// 2. Lista com os nomes dos meses.
//     ATENÇÃO: no JavaScript os meses começam em 0 (janeiro = 0, dezembro = 11)
const nomesDosMeses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

// 3. Guarda a data de hoje e o mês que está aparecendo na tela.
//     Usamos "let" (e não "const") porque estes valores vão MUDAR
//     quando o usuário clicar nas setas.
const hoje = new Date();
let mesMostrado = hoje.getMonth();    // ex.: 11 (dezembro)
let anoMostrado = hoje.getFullYear(); // ex.: 2026

// 4. Função que desenha o calendário do mês que está em mesMostrado
function desenharCalendario() {

    // Escreve o título, ex.: "Dezembro 2026"
    tituloCalendario.textContent = nomesDosMeses[mesMostrado] + " " + anoMostrado;

    // Apaga os dias do mês anterior antes de desenhar os novos
    diasCalendario.innerHTML = "";

    // Em que dia da semana o mês começa? (0 = domingo ... 6 = sábado)
    const primeiroDiaDaSemana = new Date(anoMostrado, mesMostrado, 1).getDay();

    // Quantos dias o mês tem?
    // Truque: o "dia 0" do mês seguinte é o último dia deste mês
    const totalDeDias = new Date(anoMostrado, mesMostrado + 1, 0).getDate();

    // Espaços vazios antes do dia 1, para ele cair na coluna certa
    for (let i = 0; i < primeiroDiaDaSemana; i++) {
        diasCalendario.appendChild(document.createElement("span"));
    }

    // Cria os dias: 1, 2, 3... até o último
    for (let dia = 1; dia <= totalDeDias; dia++) {
        const elementoDia = document.createElement("span"); // cria um <span> novo
        elementoDia.textContent = dia;

        // Se for o dia de hoje (mesmo dia, mês e ano), ganha a bolinha azul
        if (dia === hoje.getDate() && mesMostrado === hoje.getMonth() && anoMostrado === hoje.getFullYear()) {
            elementoDia.classList.add("hoje");
        }

        diasCalendario.appendChild(elementoDia); // coloca o dia dentro da grade
    }
}

// 5. Seta da esquerda: volta um mês
botaoMesAnterior.addEventListener("click", function () {
    mesMostrado = mesMostrado - 1;

    // Se passou de janeiro (0) para trás, vai para dezembro do ano anterior
    if (mesMostrado < 0) {
        mesMostrado = 11;
        anoMostrado = anoMostrado - 1;
    }

    desenharCalendario();
});

// 6. Seta da direita: avança um mês
botaoMesSeguinte.addEventListener("click", function () {
    mesMostrado = mesMostrado + 1;

    // Se passou de dezembro (11) para frente, vai para janeiro do ano seguinte
    if (mesMostrado > 11) {
        mesMostrado = 0;
        anoMostrado = anoMostrado + 1;
    }

    desenharCalendario();
});

// 7. Desenha o calendário pela primeira vez, quando a página abre
desenharCalendario();