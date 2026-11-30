// 1. Seleciona todos os botões com a classe .btn-mais
const botoesMais = document.querySelectorAll('.btn-mais');

// 2. Percorre cada botão encontrado
botoesMais.forEach(function(botao) {
  
  // 3. Adiciona o evento de clique
  botao.addEventListener('click', function() {
    
    // Encontra o <article class="jogo"> correspondente ao botão clicado
    const cardJogo = this.closest('.jogo');
    
    // Encontra a <div class="mostrar-mais"> dentro desse card
    const info = cardJogo.querySelector('.mostrar-mais');

    // Alterna a classe 'ativo' para mostrar ou esconder
    info.classList.toggle('ativo');

    // Verifica se está aberto para atualizar o texto e a acessibilidade (aria-expanded)
    const estaAberto = info.classList.contains('ativo');
    
    this.setAttribute('aria-expanded', estaAberto);
    this.textContent = estaAberto ? '- mostrar menos' : '+ mostrar mais';
  });
});
