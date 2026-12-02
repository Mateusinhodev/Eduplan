// =========================================================
// DASHBOARD.JS — Tela inicial do professor logado
// (usado em dashboard.html)
// =========================================================


// ---------------------------------------------------------
// 1. SELECIONAR OS ELEMENTOS DA PÁGINA
// ---------------------------------------------------------
const campoNome = document.querySelector("#nome-usuario");
const campoNomeTopo = document.querySelector("#nome-topo");
const campoEmail = document.querySelector("#email-usuario");
const campoNivel = document.querySelector("#nivel-usuario");
const botaoSair = document.querySelector("#btn-sair");


// ---------------------------------------------------------
// 2. CARREGAR OS DADOS DE QUEM ESTÁ LOGADO
// Esta função faz duas coisas:
//   - PROTEGE a página: se ninguém estiver logado, manda para o login;
//   - MOSTRA o nome, o e-mail e o nível do professor.
// ---------------------------------------------------------
async function carregarDashboard() {

    // 2.1 Pergunta ao Supabase: "quem está logado agora?"
    const { data } = await supabaseClient.auth.getUser();
    const usuario = data.user;

    // 2.2 Se NÃO tem ninguém logado (usuario é null), volta para o login.
    //     Assim, quem digitar "dashboard.html" sem entrar não vê a página.
    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    // 2.3 Pega os dados que salvamos no cadastro (options.data).
    //     Eles ficam guardados em "user_metadata".
    const nome = usuario.user_metadata.nome;
    const nivel = usuario.user_metadata.nivel;

    // 2.4 Escreve os dados na tela
    campoNome.textContent = nome;
    campoNomeTopo.textContent = nome;
    campoEmail.textContent = usuario.email;
    campoNivel.textContent = nivel;

    // 2.5 Só agora mostramos a página (ela começa escondida no CSS).
    //     Isso evita que alguém veja o dashboard "piscar" antes de ser
    //     mandado de volta ao login.
    document.body.classList.add("carregado");
}

// Chama (executa) a função assim que a página abre
carregarDashboard();


// ---------------------------------------------------------
// 3. BOTÃO SAIR (LOGOUT)
// ---------------------------------------------------------
botaoSair.addEventListener("click", async function () {

    // 3.1 Pede ao Supabase para encerrar a sessão (o login)
    await supabaseClient.auth.signOut();

    // 3.2 Volta para a tela de login
    window.location.href = "login.html";
});