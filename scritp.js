// Atributos Iniciais do Jogador
let moedas = 100;
let producao = 50;
let ambiente = 50;
let rodadaAtual = 0;

// Banco de dados de situações e dilemas do Agro Sustentável
const rodadas = [
    {
        texto: "Pragas estão atacando a plantação de soja. O que você faz?",
        opcoes: [
            {
                texto: "Aplicar agrotóxicos pesados imediatamente (Mais rápido).",
                Efeito: () => { moedas -= 10; producao += 20; ambiente -= 25; }
            },
            {
                texto: "Adotar o Manejo Integrado de Pragas (MIP) e controle biológico.",
                Efeito: () => { moedas -= 20; producao += 10; ambiente += 15; }
            }
        ]
    },
    {
        texto: "O período de seca começou. Como você vai irrigar o solo?",
        opcoes: [
            {
                texto: "Usar irrigação por inundação (gasta mais água subterrânea).",
                Efeito: () => { moedas -= 5; producao += 15; ambiente -= 20; }
            },
            {
                texto: "Instalar sistema de gotejamento automatizado (maior investimento).",
                Efeito: () => { moedas -= 40; producao += 15; ambiente += 10; }
            }
        ]
    },
    {
        texto: "Uma área de Mata Ciliar (beira dos rios) na sua fazenda precisa ser recuperada por lei.",
        opcoes: [
            {
                texto: "Ignorar a lei para usar o espaço para pasto de gado.",
                Efeito: () => { moedas += 25; producao += 10; ambiente -= 30; }
            },
            {
                texto: "Plantar árvores nativas e cercar a área para proteção.",
                Efeito: () => { moedas -= 15; producao -= 5; ambiente += 35; }
            }
        ]
    },
    {
        texto: "O solo de uma das áreas de plantio está ficando esgotado e sem nutrientes.",
        opcoes: [
            {
                texto: "Comprar mais fertilizantes químicos sintéticos concentrados.",
                Efeito: () => { moedas -= 25; producao += 15; ambiente -= 15; }
            },
            {
                texto: "Fazer rotação de culturas plantando leguminosas (fixam nitrogênio).",
                Efeito: () => { moedas -= 10; producao += 10; ambiente += 15; }
            }
        ]
    }
];

// Atualiza os dados na tela
function atualizarInterface() {
    document.getElementById("dinheiro").innerText = moedas;
    document.getElementById("producao").innerText = producao + "%";
    document.getElementById("ambiente").innerText = ambiente + "%";

    // Limites de segurança para os atributos
    if (producao > 100) producao = 100;
    if (ambiente > 100) ambiente = 100;
    if (producao < 0) producao = 0;
    if (ambiente < 0) ambiente = 0;
}

// Inicia o fluxo de perguntas
function iniciarJogo() {
    moedas = 100;
    producao = 50;
    ambiente = 50;
    rodadaAtual = 0;
    atualizarInterface();
    proximaRodada();
}

// Mostra a pergunta atual ou finaliza o jogo
function proximaRodada() {
    // Verifica condições de derrota imediata
    if (ambiente <= 0) {
        finalizarJogo("Fim de Jogo! O Meio Ambiente da sua região colapsou. Secas extremas e solo infértil faliram a fazenda.");
        return;
    }
    if (moedas <= 0) {
        finalizarJogo("Fim de Jogo! Você ficou sem moedas para investir e faliu.");
        return;
    }
    if (producao <= 0) {
        finalizarJogo("Fim de Jogo! Sua produção zerou e você não tem alimentos para vender.");
        return;
    }

    // Se passou de todas as rodadas com sucesso
    if (rodadaAtual >= rodadas.length) {
        if (ambiente >= 60 && producao >= 50) {
            finalizarJogo("🏆 Vitória! Você provou que o Agro pode ser forte e sustentável! Sua fazenda dá lucro e respeita a natureza.");
        } else {
            finalizarJogo("Parabéns por terminar! Mas cuidado: sua fazenda sobreviveu, mas o equilíbrio ainda está frágil. Tente melhorar o ambiente ou a produção!");
        }
        return;
    }

    // Renderiza a pergunta atual
    const rodada = rodadas[rodadaAtual];
    document.getElementById("cenario-texto").innerText = rodada.texto;

    const conteinerBotoes = document.getElementById("botoes-acao");
    conteinerBotoes.innerHTML = ""; // Limpa botões anteriores

    rodada.opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.innerText = {texto: opcao.texto}.texto;
        botao.onclick = () => {
            opcao.Efeito();
            rodadaAtual++;
            atualizarInterface();
            proximaRodada();
        };
        conteinerBotoes.appendChild(botao);
    });
}

// Tela Final
function finalizarJogo(mensagem) {
    document.getElementById("cenario-texto").innerText = mensagem;
    const conteinerBotoes = document.getElementById("botoes-acao");
    conteinerBotoes.innerHTML = `<button onclick="iniciarJogo()">Jogar Novamente</button>`;
}