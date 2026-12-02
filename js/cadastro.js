// =========================================================
// CADASTRO.JS — Cria a conta do professor no Supabase
// (usado em cadastro.html)
// =========================================================


// ---------------------------------------------------------
// 1. SELECIONAR OS ELEMENTOS DA PÁGINA
// ---------------------------------------------------------
const formCadastro = document.querySelector("#form-cadastro");
const avisoCadastro = document.querySelector("#form-aviso");
const botaoCadastrar = document.querySelector("#btn-cadastrar");


// ---------------------------------------------------------
// 2. FUNÇÃO PARA MOSTRAR AVISOS NA TELA
// Criamos uma função porque vamos mostrar avisos várias vezes.
// Ela recebe o texto e se é um erro (true) ou não (false).
// ---------------------------------------------------------
function mostrarAviso(texto, ehErro) {
    avisoCadastro.textContent = texto;

    if (ehErro) {
        avisoCadastro.classList.add("erro");    // aviso vermelho
    } else {
        avisoCadastro.classList.remove("erro"); // aviso verde
    }
}


// ---------------------------------------------------------
// 3. QUANDO O FORMULÁRIO FOR ENVIADO...
// "async" avisa que esta função vai ESPERAR respostas da internet
// (do Supabase). Dentro dela usamos "await" para esperar.
// ---------------------------------------------------------
formCadastro.addEventListener("submit", async function (evento) {

    // 3.1 Impede o navegador de recarregar a página
    evento.preventDefault();

    // 3.2 Pega o que o usuário digitou em cada campo (.value)
    //     .trim() tira espaços sobrando no começo e no fim
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const nivel = document.querySelector("#nivel").value;
    const senha = document.querySelector("#senha").value;
    const confirmarSenha = document.querySelector("#confirmar-senha").value;

    // 3.3 Confere se as duas senhas são iguais.
    //     "!==" significa "é diferente de".
    if (senha !== confirmarSenha) {
        mostrarAviso("As senhas não são iguais. Confira e tente de novo.", true);
        return; // "return" PARA a função aqui. Nada abaixo é executado.
    }

    // 3.4 Desliga o botão enquanto espera o Supabase responder.
    //     Assim o usuário não clica duas vezes e cria duas contas.
    botaoCadastrar.disabled = true;
    botaoCadastrar.textContent = "Criando conta...";
    mostrarAviso("", false); // limpa avisos antigos

    // 3.5 PEDE AO SUPABASE PARA CRIAR A CONTA.
    //     - email e password: usados no login
    //     - options.data: informações extras do usuário (nome e nível).
    //       O Supabase guarda isso junto com a conta.
    //     "await" = espera a resposta chegar antes de continuar.
    //     A resposta tem duas partes: "data" (deu certo) e "error" (deu errado).
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                nivel: nivel
            }
        }
    });

    // 3.6 Liga o botão de novo
    botaoCadastrar.disabled = false;
    botaoCadastrar.textContent = "Criar conta";

    // 3.7 SE DEU ERRO: mostra a mensagem e para.
    //     As mensagens do Supabase vêm em inglês, então traduzimos as mais comuns.
    if (error) {
        if (error.message.includes("already registered")) {
            mostrarAviso("Este e-mail já está cadastrado. Tente fazer login.", true);
        } else {
            mostrarAviso("Não foi possível criar a conta: " + error.message, true);
        }
        return;
    }

    // 3.8 SE DEU CERTO, existem dois casos:
    //
    //   a) A confirmação de e-mail está DESLIGADA no Supabase:
    //      a conta já entra logada ("data.session" existe).
    //      Então vamos direto para o dashboard.
    //
    //   b) A confirmação de e-mail está LIGADA:
    //      o Supabase manda um e-mail e a pessoa precisa clicar no link
    //      antes de entrar. Nesse caso, só mostramos um aviso.
    if (data.session) {
        // window.location.href muda a página atual para outra
        window.location.href = "dashboard.html";
    } else {
        mostrarAviso("Conta criada! Confira seu e-mail para confirmar o cadastro e depois faça login.", false);
        formCadastro.reset(); // limpa os campos
    }
});