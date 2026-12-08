// =========================================================
// PAINEL.JS — Código COMUM a todas as páginas do professor
// (Dashboard, Disciplinas, Atividades...)
//
// Todas essas páginas precisam das mesmas 3 coisas:
//   1. Proteger a página e mostrar os dados de quem está logado
//   2. O botão Sair (logout)
//   3. Abrir e fechar o menu lateral no celular
//
// Em vez de copiar este código em cada página, ele fica num
// arquivo só. Se precisar mudar algo, muda aqui e vale para todas.
// =========================================================


// =========================================================
// 1. PROTEGER A PÁGINA E MOSTRAR OS DADOS DO USUÁRIO
// =========================================================

// 1.1 Seleciona os lugares onde vamos escrever os dados.
//     O menu lateral e a barra de cima existem em TODAS as páginas.
const campoNomeMenu = document.querySelector("#nome-sidebar");
const campoEmailMenu = document.querySelector("#email-sidebar");
const avatarMenu = document.querySelector("#avatar-sidebar");
const avatarTopo = document.querySelector("#avatar-topo");

// Este só existe no Dashboard ("Olá, ___!"). Nas outras páginas,
// o querySelector não encontra nada e devolve null (vazio).
const campoSaudacao = document.querySelector("#nome-usuario");

// 1.2 Função que conversa com o Supabase.
//     "async" porque ela vai ESPERAR (await) a resposta da internet.
async function carregarUsuario() {

    // Pergunta ao Supabase: "quem está logado agora?"
    const { data } = await supabaseClient.auth.getUser();
    const usuario = data.user;

    // Se NÃO tem ninguém logado, volta para o login e para a função.
    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    // Pega o nome salvo no cadastro (fica em "user_metadata").
    // O "||" significa "OU": se não tiver nome, usa "Professor(a)".
    const nomeCompleto = usuario.user_metadata.nome || "Professor(a)";

    // .split(" ") quebra o texto nos espaços: "Ana Souza" vira ["Ana", "Souza"].
    // [0] pega o primeiro item da lista: "Ana".
    const primeiroNome = nomeCompleto.split(" ")[0];

    // A inicial para o avatar: a primeira letra, em maiúscula
    const inicial = nomeCompleto[0].toUpperCase();

    // Escreve os dados no menu lateral e na barra de cima
    campoNomeMenu.textContent = nomeCompleto;
    campoEmailMenu.textContent = usuario.email;
    avatarMenu.textContent = inicial;
    avatarTopo.textContent = inicial;

    // A saudação só existe no Dashboard. "if (campoSaudacao)" quer dizer
    // "SE o elemento existe nesta página". Sem esse "if", as outras páginas
    // dariam erro ao tentar escrever num elemento que não existe.
    if (campoSaudacao) {
        campoSaudacao.textContent = primeiroNome;
    }

    // Só agora mostramos a página (ela começa escondida no CSS).
    // Isso evita que alguém veja a página "piscar" antes de ir para o login.
    document.body.classList.add("carregado");
}

// Executa a função assim que a página abre
carregarUsuario();


// =========================================================
// 2. BOTÃO SAIR (LOGOUT)
// =========================================================

const botaoSair = document.querySelector("#btn-sair");

botaoSair.addEventListener("click", async function () {
    // Pede ao Supabase para encerrar a sessão (o login)...
    await supabaseClient.auth.signOut();
    // ...e volta para a tela de login
    window.location.href = "login.html";
});


// =========================================================
// 3. MENU LATERAL NO CELULAR
// No celular o menu fica escondido. O botão ☰ coloca a classe
// "aberta", o botão ✕ tira, e o CSS faz o menu deslizar.
// =========================================================

const menuLateral = document.querySelector("#sidebar");
const botaoAbrirMenu = document.querySelector("#btn-menu-lateral");
const botaoFecharMenu = document.querySelector("#btn-fechar-menu");

// Botão ☰ (na barra de cima): abre o menu
botaoAbrirMenu.addEventListener("click", function () {
    menuLateral.classList.add("aberta");
});

// Botão ✕ (dentro do menu): fecha o menu
botaoFecharMenu.addEventListener("click", function () {
    menuLateral.classList.remove("aberta");
});