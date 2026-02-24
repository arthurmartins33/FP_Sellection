const botoesSeta = document.querySelectorAll('.arrows button')
const slides = document.querySelectorAll('.item')
const indicadores = document.querySelectorAll('.indicators ul li')
const numeroIndicador = document.querySelector('.number')

let slideAtual = 0
const totalSlides = slides.length


function atualizarSlide(direcao) {

  // Remove active do slide atual
  const slideAtivo = document.querySelector('.item.active')
  if (slideAtivo) slideAtivo.classList.remove('active')

  // Calcula novo índice
  slideAtual = (slideAtual + direcao + totalSlides) % totalSlides

  // Ativa novo slide
  slides[slideAtual].classList.add('active')

  // Atualiza indicadores (bolinhas)
  indicadores.forEach(indicador => indicador.classList.remove('active'))
  if (indicadores[slideAtual]) {
    indicadores[slideAtual].classList.add('active')
  }

  // Atualiza número
  if (numeroIndicador) {
    numeroIndicador.textContent =
      String(slideAtual + 1).padStart(2, '0')
  }
}


// BOTÃO ESQUERDA
botoesSeta[0].addEventListener('click', () => {
  atualizarSlide(-1)
})

// BOTÃO DIREITA
botoesSeta[1].addEventListener('click', () => {
  atualizarSlide(1)
})