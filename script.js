/* =========================================
   CONFIGURAÇÕES GERAIS
========================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {

    --fundo: #070b17;

    --fundo-card: #111827;

    --card-secundario: #182235;

    --azul: #38bdf8;

    --azul-escuro: #0284c7;

    --roxo: #8b5cf6;

    --verde: #22c55e;

    --vermelho: #ef4444;

    --branco: #f8fafc;

    --cinza: #94a3b8;

    --borda: #263449;

}


/* =========================================
   BODY
========================================= */

body {

    min-height: 100vh;

    background:
        radial-gradient(
            circle at 10% 20%,
            rgba(56, 189, 248, 0.12),
            transparent 30%
        ),

        radial-gradient(
            circle at 90% 80%,
            rgba(139, 92, 246, 0.15),
            transparent 30%
        ),

        var(--fundo);

    color: var(--branco);

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    display: flex;

    flex-direction: column;

    align-items: center;

    justify-content: center;

    padding: 30px;
}


/* =========================================
   APP
========================================= */

.app {

    width: 100%;

    max-width: 850px;

    background: rgba(17, 24, 39, 0.95);

    border: 1px solid var(--borda);

    border-radius: 28px;

    box-shadow:
        0 30px 80px rgba(0, 0, 0, 0.5);

    overflow: hidden;

    backdrop-filter: blur(15px);

}


/* =========================================
   TELAS
========================================= */

.tela {

    padding: 55px;

}

.escondido {

    display: none !important;

}


/* =========================================
   TELA INICIAL
========================================= */

.tela-inicial {

    text-align: center;

}

.icone {

    width: 90px;

    height: 90px;

    margin: 0 auto 25px;

    display: flex;

    justify-content: center;

    align-items: center;

    font-size: 45px;

    background:
        linear-gradient(
            135deg,
            rgba(56, 189, 248, 0.2),
            rgba(139, 92, 246, 0.2)
        );

    border: 1px solid rgba(56, 189, 248, 0.3);

    border-radius: 25px;

    box-shadow:
        0 0 40px rgba(56, 189, 248, 0.15);

}


.tag {

    display: inline-block;

    padding: 8px 15px;

    border-radius: 30px;

    background: rgba(56, 189, 248, 0.1);

    color: var(--azul);

    font-size: 12px;

    font-weight: bold;

    letter-spacing: 2px;

    margin-bottom: 20px;

}


h1 {

    font-size: clamp(36px, 6vw, 62px);

    line-height: 1.05;

    margin-bottom: 25px;

}


h1 span {

    background:
        linear-gradient(
            90deg,
            var(--azul),
            var(--roxo)
        );

    -webkit-background-clip: text;

    background-clip: text;

    color: transparent;

}


.descricao {

    max-width: 600px;

    margin: auto;

    color: var(--cinza);

    font-size: 18px;

    line-height: 1.7;

}


/* =========================================
   INFORMAÇÕES
========================================= */

.informacoes {

    margin: 40px auto;

    display: flex;

    justify-content: center;

    align-items: center;

    gap: 35px;

    padding: 25px;

    background: var(--card-secundario);

    border-radius: 18px;

    max-width: 600px;

}


.info {

    display: flex;

    flex-direction: column;

    gap: 7px;

}


.info strong {

    font-size: 22px;

    color: var(--azul);

}


.info span {

    font-size: 12px;

    color: var(--cinza);

}


.linha {

    width: 1px;

    height: 35px;

    background: var(--borda);

}


/* =========================================
   BOTÕES
========================================= */

.botao {

    border: none;

    border-radius: 12px;

    padding: 16px 25px;

    font-size: 16px;

    font-weight: bold;

    cursor: pointer;

    transition: 0.25s;

}


.principal {

    color: white;

    background:
        linear-gradient(
            135deg,
            var(--azul-escuro),
            var(--roxo)
        );

    box-shadow:
        0 10px 25px rgba(56, 189, 248, 0.2);

}


.principal:hover {

    transform: translateY(-3px);

    box-shadow:
        0 15px 35px rgba(56, 189, 248, 0.3);

}


.principal:active {

    transform: translateY(0);

}


/* =========================================
   CABEÇALHO DO QUIZ
========================================= */

.cabecalho {

    display: flex;

    justify-content: space-between;

    align-items: center;

    margin-bottom: 25px;

}


.mini-titulo {

    color: var(--azul);

    font-size: 11px;

    font-weight: bold;

    letter-spacing: 2px;

}


.cabecalho h2 {

    margin-top: 5px;

    font-size: 24px;

}


.pontuacao {

    padding: 10px 16px;

    background: var(--card-secundario);

    border: 1px solid var(--borda);

    border-radius: 30px;

    font-weight: bold;

}


/* =========================================
   PROGRESSO
========================================= */

.progresso-container {

    width: 100%;

    height: 8px;

    background: #253044;

    border-radius: 20px;

    overflow: hidden;

}


.barra-progresso {

    height: 100%;

    width: 0%;

    background:
        linear-gradient(
            90deg,
            var(--azul),
            var(--roxo)
        );

    border-radius: 20px;

    transition: width 0.5s;

}


.contador {

    margin-top: 10px;

    color: var(--cinza);

    font-size: 13px;

    text-align: right;

}


/* =========================================
   PERGUNTA
========================================= */

.pergunta-container {

    margin: 45px 0 30px;

}


.numero-circulo {

    width: 50px;

    height: 50px;

    border-radius: 15px;

    display: flex;

    align-items: center;

    justify-content: center;

    background:
        linear-gradient(
            135deg,
            var(--azul),
            var(--roxo)
        );

    font-weight: bold;

    margin-bottom: 20px;

}


.pergunta-container h3 {

    font-size: clamp(24px, 4vw, 32px);

    line-height: 1.4;

}


/* =========================================
   ALTERNATIVAS
========================================= */

.alternativas {

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 15px;

}


.alternativa {

    position: relative;

    min-height: 80px;

    padding: 20px;

    text-align: left;

    border-radius: 15px;

    border: 1px solid var(--borda);

    background: var(--card-secundario);

    color: var(--branco);

    cursor: pointer;

    transition: 0.25s;

    font-size: 15px;

}


.alternativa:hover {

    border-color: var(--azul);

    transform: translateY(-3px);

    background: #1d2a40;

}


.alternativa .letra {

    display: inline-flex;

    width: 32px;

    height: 32px;

    align-items: center;

    justify-content: center;

    margin-right: 12px;

    border-radius: 9px;

    background: #263449;

    color: var(--azul);

    font-weight: bold;

}


.alternativa.correta {

    border-color: var(--verde);

    background:
        rgba(34, 197, 94, 0.12);

}


.alternativa.correta .letra {

    background: var(--verde);

    color: white;

}


.alternativa.errada {

    border-color: var(--vermelho);

    background:
        rgba(239, 68, 68, 0.12);

}


.alternativa.errada .letra {

    background: var(--vermelho);

    color: white;

}


/* =========================================
   FEEDBACK
========================================= */

.feedback {

    margin-top: 20px;

    padding: 18px;

    border-radius: 14px;

    background: var(--card-secundario);

    color: var(--cinza);

    line-height: 1.6;

}


.feedback strong {

    color: var(--branco);

}


/* =========================================
   BOTÃO PRÓXIMO
========================================= */

#botao-proximo {

    margin-top: 25px;

    width: 100%;

}


/* =========================================
   RESULTADO
========================================= */

.tela-resultado {

    text-align: center;

}


.emoji-resultado {

    font-size: 70px;

    margin-bottom: 20px;

}


.tela-resultado h1 {

    font-size: 45px;

    margin-top: 5px;

}


.tela-resultado p {

    color: var(--cinza);

    line-height: 1.7;

}


.resultado-card {

    margin: 35px auto;

    padding: 30px;

    max-width: 300px;

    border-radius: 20px;

    background:
        linear-gradient(
            135deg,
            rgba(56, 189, 248, 0.1),
            rgba(139, 92, 246, 0.1)
        );

    border: 1px solid var(--borda);

}


.resultado-numero {

    font-size: 60px;

    font-weight: bold;

    color: var(--azul);

}


.resultado-numero small {

    font-size: 25px;

    color: var(--cinza);

}


/* =========================================
   ESTATÍSTICAS
========================================= */

.estatisticas {

    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 15px;

    margin-bottom: 35px;

}


.estatisticas div {

    padding: 20px;

    background: var(--card-secundario);

    border-radius: 15px;

}


.estatisticas strong {

    display: block;

    color: var(--branco);

    font-size: 25px;

    margin-bottom: 5px;

}


.estatisticas span {

    font-size: 12px;

    color: var(--cinza);

}


/* =========================================
   FOOTER
========================================= */

footer {

    margin-top: 20px;

    color: #64748b;

    font-size: 12px;

}


/* =========================================
   RESPONSIVIDADE
========================================= */

@media (max-width: 650px) {

    body {

        padding: 15px;

    }


    .tela {

        padding: 30px 20px;

    }


    .informacoes {

        gap: 15px;

    }


    .alternativas {

        grid-template-columns: 1fr;

    }


    .estatisticas {

        grid-template-columns: 1fr;

    }


    .cabecalho h2 {

        font-size: 20px;

    }

}
