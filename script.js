
// Observação: Inicialização do jogo ao carregar a página
let secretNumber = Math.floor(Math.random() * 100) + 1; // Gera número aleatório de 1 a 100
const maxAttempts = 10; // Define o limite de 10 tentativas
let attemptsLeft = maxAttempts; // Começa com 10 tentativas disponíveis

// Observação: Função que verifica o palpite do jogador
function chute() {
    // Observação: Captura os elementos do HTML
    const palpite = document.getElementById("palpite");
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts"); // Corrigido: 'attemptsDiplay' para 'attemptsDisplay'
    const guess = parseInt(palpite.value);

    // Observação: Valida se o palpite é um número entre 1 e 100
    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.textContent = 'Por favor, insira um número válido entre 1 e 100.';
        return;
    }

    // Observação: Decrementa as tentativas e atualiza na tela
    attemptsLeft--;
    attemptsDisplay.textContent = `Tentativas restantes: ${attemptsLeft}`;

    // Observação: Compara o palpite com o número secreto
    if (guess === secretNumber) {
        // Caso acerte, exibe mensagem de vitória e desativa input e botão
        message.textContent = 'Você acertou!';
        palpite.disabled = true; // Corrigido: 'guessInput' para 'palpite'
        document.querySelector('button').disabled = true;
    } else if (attemptsLeft === 0) {
        // Caso esgote as tentativas, exibe mensagem de derrota
        message.textContent = `Você perdeu! O número secreto era ${secretNumber}.`;
        palpite.disabled = true; // Corrigido: 'guessInput' para 'palpite'
        document.querySelector('button').disabled = true;
    } else if (guess < secretNumber) {
        // Dica se o palpite for menor
        message.textContent = 'O número secreto é maior.';
    } else {
        // Dica se o palpite for maior
        message.textContent = 'O número secreto é menor.';
    }

    // Observação: Limpa o campo de entrada após o palpite
    palpite.value = '';
}
