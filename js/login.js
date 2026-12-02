// =========================================================
// LOGIN.JS — Faz o login do professor no Supabase
// (usado em login.html)
// =========================================================


// ---------------------------------------------------------
// 1. SELECIONAR OS ELEMENTOS DA PÁGINA
// ---------------------------------------------------------
const formLogin = document.querySelector("#form-login");
const avisoLogin = document.querySelector("#form-aviso");
const botaoEntrar = document.querySelector("#btn-entrar");


// ---------------------------------------------------------
// 2. QUANDO O FORMULÁRIO FOR ENVIADO...
// "async" + "await": a função espera a resposta do Supabase.
// ---------------------------------------------------------
formLogin.addEventListener("submit", async function (evento) {

    // 2.1 Impede o navegador de recarregar a página
    evento.preventDefault();

    // 2.2 Pega o e-mail e a senha digitados
    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value;

    // 2.3 Desliga o botão enquanto espera a resposta
    botaoEntrar.disabled = true;
    botaoEntrar.textContent = "Entrando...";
    avisoLogin.textContent = "";

    // 2.4 PEDE AO SUPABASE PARA FAZER O LOGIN com e-mail e senha.
    //     O Supabase confere se a conta existe e se a senha está certa.
    //     A senha NUNCA fica guardada no nosso código: quem confere é o Supabase.
    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    // 2.5 Liga o botão de novo
    botaoEntrar.disabled = false;
    botaoEntrar.textContent = "Entrar";

    // 2.6 SE DEU ERRO: e-mail ou senha errados, ou e-mail ainda não confirmado
    if (error) {
        if (error.message.includes("Email not confirmed")) {
            avisoLogin.textContent = "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).";
        } else {
            avisoLogin.textContent = "E-mail ou senha incorretos.";
        }
        avisoLogin.classList.add("erro"); // deixa o aviso vermelho
        return; // para a função aqui
    }

    // 2.7 SE DEU CERTO: o Supabase guarda a "sessão" (o login) no navegador
    //     e nós vamos para o dashboard.
    window.location.href = "dashboard.html";
});