// Elementos do HTML

const perguntaElemento = document.querySelector("#pergunta");
const alternativasElemento = document.querySelector("#alternativas");
const resultadoElemento = document.querySelector("#resultado");


// Lista de perguntas

const perguntas = [

    {
        pergunta: "Como você costuma usar a Inteligência Artificial no seu dia a dia?",

        alternativas: [
            "Para estudar e aprender coisas novas",
            "Para trabalhar e organizar tarefas",
            "Para criar textos, imagens ou ideias",
            "Ainda não uso IA"
        ]
    },

    {
        pergunta: "Qual dessas atividades você gostaria que a IA ajudasse mais?",

        alternativas: [
            "Estudos",
            "Trabalho",
            "Criatividade",
            "Organização"
        ]
    },

    {
        pergunta: "Ao usar Inteligência Artificial, o que é mais importante?",

        alternativas: [
            "Conferir as informações",
            "Usar a IA para tudo",
            "Nunca verificar os resultados",
            "Compartilhar qualquer informação pessoal"
        ]
    },

    {
        pergunta: "Qual é uma boa maneira de usar a IA?",

        alternativas: [
            "Como ferramenta para ajudar no aprendizado",
            "Para substituir completamente o pensamento humano",
            "Para tomar todas as decisões importantes",
            "Para espalhar informações sem verificar"
        ]
    }

];


// Variável que controla a pergunta atual

let perguntaAtual = 0;


// Variável que armazena as escolhas

let respostas = [];


// Função responsável por mostrar a pergunta

function mostraPergunta() {

    // Verifica se chegamos ao final

    if (perguntaAtual >= perguntas.length) {

        mostraResultado();

        return;
    }


    // Limpa o resultado anterior

    resultadoElemento.innerHTML = "";


    // Pega a pergunta atual

    const pergunta = perguntas[perguntaAtual];


    // Coloca o texto da pergunta na tela

    perguntaElemento.textContent = pergunta.pergunta;


    // Limpa os botões anteriores

    alternativasElemento.innerHTML = "";


    // Cria os botões das alternativas

    for (let i = 0; i < pergunta.alternativas.length; i++) {

        const botao = document.createElement("button");

        botao.classList.add("botao-alternativa");

        botao.textContent = pergunta.alternativas[i];


        // Quando o botão for clicado

        botao.addEventListener("click", function () {

            selecionaResposta(i);

        });


        // Coloca o botão na página

        alternativasElemento.appendChild(botao);
    }
}


// Função responsável por registrar a resposta

function selecionaResposta(indice) {

    respostas.push({
        pergunta: perguntaAtual,
        resposta: indice
    });


    // Vai para a próxima pergunta

    perguntaAtual++;


    // Mostra a próxima pergunta

    mostraPergunta();
}


// Função que mostra o resultado final

function mostraResultado() {

    // Limpa a pergunta

    perguntaElemento.textContent = "";


    // Remove os botões

    alternativasElemento.innerHTML = "";


    // Cria a mensagem final

    resultadoElemento.innerHTML = `
        🎉 Parabéns! Você chegou ao final!

        <br><br>

        A Inteligência Artificial pode ser uma grande aliada
        nos estudos, no trabalho e na criatividade.

        <br><br>

        O mais importante é usar a IA com responsabilidade,
        criatividade e senso crítico.

        <br><br>

        🤖 Continue aprendendo e construindo o futuro!
    `;
}


// Inicia o programa

mostraPergunta();
