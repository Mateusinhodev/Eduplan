// =========================================================
// SUPABASE.JS — A "PONTE" ENTRE O EDUPLAN E O SUPABASE
// ---------------------------------------------------------
// O Supabase é um serviço na internet que guarda os dados do
// nosso sistema. Ele já vem com uma parte pronta de
// AUTENTICAÇÃO (cadastro, login e logout), então não
// precisamos criar nosso próprio servidor agora.
//
// Este arquivo é carregado nas páginas de cadastro, login e
// dashboard. Ele cria a "conexão" que os outros arquivos usam.
// =========================================================


// 1. Os DOIS dados do SEU projeto no Supabase.
//    Onde encontrar: no painel do Supabase, abra o projeto e vá em
//    "Project Settings" (engrenagem) > "API" (ou "API Keys").
//
//    - SUPABASE_URL: o endereço do projeto (termina em .supabase.co)
//    - SUPABASE_CHAVE: a chave PÚBLICA, chamada "anon" ou "publishable".
//
//    ATENÇÃO: NUNCA coloque aqui a chave "service_role" (ou "secret").
//    Ela é secreta e dá acesso total ao banco. A chave pública pode
//    ficar no navegador, a secreta NÃO.
const SUPABASE_URL = "https://rjfhqhxglxeoyxpmsqsc.supabase.co";
const SUPABASE_CHAVE = "sb_publishable_l6laTAqzhu6c9vHI7BGO6Q_W5-HIBD_";


// 2. Cria a conexão (chamada de "cliente").
//    "supabase" (com letra minúscula) vem da biblioteca que carregamos
//    no HTML com a tag <script src="...supabase-js...">.
//    "createClient" cria a conexão usando o endereço e a chave acima.
//
//    Daqui para frente, sempre que quisermos falar com o Supabase,
//    usamos a variável "supabaseClient".
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_CHAVE);