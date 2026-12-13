/*  ————— Tutoriais ———————— */

const passos = document.querySelectorAll('.passo');             // Busca no HTML todos os itens de classe .passo e guarda eles em uma lista, comecando no indice 0
const botao  = document.getElementById('botaoProximo');         // Guarda o botão para sabermos quando ele for clicado
let atual = 0;                                                  // Variavel que guarda em que passo estamos

// Função que anima a abertura e o fechamento de cada <details>
function animarPasso(details, abrir) {
    if (!details || details.open === abrir) return;                         // Se o estado atual já for igual ao que foi pedido, não faz nada

    const summary = details.querySelector('summary');           // Pega apenas o cabeçalho desse passo para saber a altura dele fechado

    if (details._animacao) {
        details._animacao.cancel();                             // Se já existir uma animação rodando, cancela antes de comecar outra
    }

    if (!abrir) {                                               // Se NÃO for para abrir
        const alturaInicial = `${details.offsetHeight}px`;      // Mede a altura atual do cartao inteiro aberto
        const alturaFinal   = `${summary.offsetHeight}px`;      // Mede a altura apenas do título (como ele vai ficar fechado)

        details._animacao = details.animate(                    // Cria a animação deslizando da altura aberta até a altura fechada
            { height: [alturaInicial, alturaFinal] },
            { duration: 250, easing: 'ease-out' }               // Dura 250ms (0,25s) e desacelera suavemente no final
        );

        details._animacao.onfinish = () => {                    // Executa essas 3 linhas assim que os 250ms da animacao terminam
            details.open = false;                               // Avisa oficialmente ao HTML que o cartão agora está fechado, pois o details ainda precisava estar open para ser visível
            details.style.height = '';                          // Reseta a altura para automática (devolve o controle ao CSS)
            details._animacao = null                            // Avisa que não há mais animação rodando
        };

    } else {                                                    // Caso contrário, se FOR para abrir
        const alturaInicial = `${details.offsetHeight}px`;      // Mede a altura dele fechado
        details.open = true;                                    // ABRE o <details> para que o navegador consiga medir o tamanho com o texto dentro
        const alturaFinal   = `${details.offsetHeight}px`;      // Mede a altura total dele aberto, agora que o texto de dentro está visível

        details._animacao = details.animate(                    // Cria a animação deslizando da altura fechada até a altura total aberta
            { height: [alturaInicial, alturaFinal] },
            { duration: 300, easing: 'ease-out' }
        );

        details._animacao.onfinish = () => {                    // Assim que animação de abrir terminar executa:
            details.style.height = '';                          // Reseta a altura para automática (devolve o controle ao CSS)
            details._animacao    = null;                        // Avisai que a animação acabou
        }
    }
}

// So executa a lógica se o botão e os passos existirem na página atual
if (botao && passos.length > 0) {

    passos.forEach((details, index) => {
        const summary = details.querySelector('summary');
        summary.addEventListener('click', (e) => {
            e.preventDefault();
            const vaiAbrir = !details.open;
            animarPasso(details, vaiAbrir);

            if (vaiAbrir) {
                // Se abriu este passo, ele passa a ser o atual
                atual = index;
            } else {
                // Se fechou este passo, procura se algum OUTRO passo ficou aberto
                const outroAberto = Array.from(passos).findIndex((item, i) => i !== index && item.open);
                atual = outroAberto;        // Se nenhum estiver aberto, findIndex retorna -1 automaticamente
            }

            // Mostra ou esconde o botão dependendo se o último passo está aberto
            if (atual === passos.length - 1) {
                botao.style.display = 'none';
            } else {
                botao.style.display = 'inline-block';
            }
        });
    });

    // Lógica do botão "Próximo passo"
    botao.addEventListener('click', function() {
        if (atual >= passos.length - 1) return;

        // Só tenta fechar o passo atual se houver algum aberto (atual >= 0)
        if (atual >= 0) {
            animarPasso(passos[atual], false);
        }

        atual++;        // Se estava em -1 (todos fechados), vira 0 e abre o Passo 

        // Abre suavemente o próximo passo
        animarPasso(passos[atual], true);

        // Quando chegar no último passo, esconde o botão
        if (atual === passos.length - 1) {
            botao.style.display = 'none';
        }

        passos[atual].scrollIntoView({ behavior: "smooth", block: "center" });
    });
}
