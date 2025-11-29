const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

/**
 * @param {string} sectionId - ID da seção para navegar
 */
function navigateToSection(sectionId) {
  // Remove active de todas as seções e links
  sections.forEach(section => section.classList.remove('active'));
  navLinks.forEach(link => link.classList.remove('active'));
  
  // Ativa a seção e link correspondente
  const targetSection = document.getElementById(sectionId);
  const targetLink = document.querySelector(`a[href="#${sectionId}"]`);
  
  if (targetSection) {
    targetSection.classList.add('active');
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  if (targetLink) {
    targetLink.classList.add('active');
  }
  
  navMenu.classList.remove('active');
}

function navegarIndex() {
    window.location.href = '../index.html';
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('href').substring(1);
    navigateToSection(sectionId);
  });
});

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

const audioToggle = document.getElementById('audioToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;

if (audioToggle && backgroundMusic) {
  audioToggle.addEventListener('click', () => {
    if (isPlaying) {
      backgroundMusic.pause();
      audioToggle.textContent = '🔇';
      audioToggle.classList.add('muted');
    } else {
      backgroundMusic.play();
      audioToggle.textContent = '🔊';
      audioToggle.classList.remove('muted');
    }
    isPlaying = !isPlaying;
  });
}

function startPixelAnimation() {
  const canvas = document.getElementById('pixelAnimation');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const pixelSize = 20;
  const cols = Math.floor(width / pixelSize);
  const rows = Math.floor(height / pixelSize);
  
  let frame = 0;
  const maxFrames = cols * rows;
  
  const colors = [
    '#4863f7', '#3a4fd9', '#2d3db0', '#1f2b87',
    '#049b48', '#037a38', '#a10101', '#7d0101'
  ];
  
  function animate() {
    if (frame >= maxFrames) {
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 32px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Imagem Formada!', width / 2, height / 2);
      return;
    }
    
    const col = frame % cols;
    const row = Math.floor(frame / cols);
    const x = col * pixelSize;
    const y = row * pixelSize;
    
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.fillRect(x, y, pixelSize - 2, pixelSize - 2);
    
    frame++;
    setTimeout(animate, 20);
  }
  
  ctx.fillStyle = '#121214';
  ctx.fillRect(0, 0, width, height);
  animate();
}

function startCompressionAnimation() {
  const canvas = document.getElementById('compressionAnimation');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  let step = 0;
  const maxSteps = 100;
  
  function animate() {
    ctx.fillStyle = '#121214';
    ctx.fillRect(0, 0, width, height);
    
    const progress = step / maxSteps;
    
    const originalSize = 200 - (progress * 150); 
    ctx.fillStyle = '#a10101';
    ctx.fillRect(50, height / 2 - originalSize / 2, 150, originalSize);
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Original', 125, height - 30);
    ctx.fillText(`${Math.round(500 - progress * 450)} MB`, 125, height - 10);
    
    ctx.strokeStyle = '#4863f7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(220, height / 2);
    ctx.lineTo(280, height / 2);
    ctx.moveTo(270, height / 2 - 10);
    ctx.lineTo(280, height / 2);
    ctx.lineTo(270, height / 2 + 10);
    ctx.stroke();
    
    ctx.fillStyle = '#4863f7';
    ctx.fillText('Compressão', 250, height / 2 - 20);
    ctx.fillText(`${Math.round(progress * 100)}%`, 250, height / 2 + 35);
    
    const compressedSize = 50 + (progress * 100);
    ctx.fillStyle = '#049b48';
    ctx.fillRect(400, height / 2 - compressedSize / 2, 150, compressedSize);
    
    ctx.fillStyle = '#fff';
    ctx.fillText('Comprimido', 475, height - 30);
    ctx.fillText(`${Math.round(50 + progress * 0)} MB`, 475, height - 10);
    
    step++;
    
    if (step <= maxSteps) {
      requestAnimationFrame(animate);
    } else {
      ctx.fillStyle = '#4863f7';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓ Compressão 90% concluída!', width / 2, 30);
    }
  }
  
  animate();
}

const resolutionButtons = document.querySelectorAll('.resolution-btn');
const resolutionImage = document.getElementById('resolutionImage');
const currentResolutionText = document.getElementById('currentResolution');
const totalPixelsText = document.getElementById('totalPixels');

const resolutions = {
  hd: {
    text: '1280x720',
    pixels: '921,600',
    image: 'assets/images/sample-hd.jpg'
  },
  fullhd: {
    text: '1920x1080',
    pixels: '2,073,600',
    image: 'assets/images/sample-fullhd.jpg'
  },
  '4k': {
    text: '3840x2160',
    pixels: '8,294,400',
    image: 'assets/images/sample-4k.jpg'
  }
};

resolutionButtons.forEach(button => {
  button.addEventListener('click', () => {
    resolutionButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
        const resolution = button.dataset.resolution;
    const data = resolutions[resolution];
    
    if (currentResolutionText) currentResolutionText.textContent = data.text;
    if (totalPixelsText) totalPixelsText.textContent = data.pixels;
    if (resolutionImage) resolutionImage.src = data.image;
  });
});

const $startGameButton = document.querySelector('.start-quiz');
const $nextQuestionButton = document.querySelector('.next-question');
const $questionsContainer = document.querySelector('.questions-container');
const $questionText = document.querySelector('.question');
const $answersContainer = document.querySelector('.answers-container');
const $currentQuestionNumber = document.getElementById('currentQuestion');
const $totalQuestionsNumber = document.getElementById('totalQuestions');

let currentQuestionIndex = 0;
let totalCorrect = 0;
let selectedQuestions = [];

if ($startGameButton) {
  $startGameButton.addEventListener('click', startQuiz);
}

if ($nextQuestionButton) {
  $nextQuestionButton.addEventListener('click', displayNextQuestion);
}

/**
 * @param {Array} questionsArray - Array com todas as perguntas
 * @param {Number} numberOfQuestions - Quantidade de perguntas a sortear
 * @returns {Array} - Array com perguntas sorteadas
 */
function getRandomQuestions(questionsArray, numberOfQuestions) {
  const shuffled = [...questionsArray].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, numberOfQuestions);
}

function startQuiz() {
  $startGameButton.classList.add('hide');
  $questionsContainer.classList.remove('hide');
  
  selectedQuestions = getRandomQuestions(questions, 5);
  currentQuestionIndex = 0;
  totalCorrect = 0;
  
  if ($totalQuestionsNumber) {
    $totalQuestionsNumber.textContent = selectedQuestions.length;
  }
  
  displayNextQuestion();
}


function displayNextQuestion() {
  resetState();
  
  if (selectedQuestions.length === currentQuestionIndex) {
    return finishQuiz();
  }

  if ($currentQuestionNumber) {
    $currentQuestionNumber.textContent = currentQuestionIndex + 1;
  }

  $questionText.textContent = selectedQuestions[currentQuestionIndex].question;
  
  selectedQuestions[currentQuestionIndex].answers.forEach(answer => {
    const newAnswer = document.createElement('button');
    newAnswer.classList.add('answer');
    newAnswer.textContent = answer.text;
    
    if (answer.correct) {
      newAnswer.dataset.correct = answer.correct;
    }
    
    $answersContainer.appendChild(newAnswer);
    newAnswer.addEventListener('click', selectAnswer);
  });
}

function resetState() {
  while($answersContainer.firstChild) {
    $answersContainer.removeChild($answersContainer.firstChild);
  }

  document.body.removeAttribute('class');
  $nextQuestionButton.classList.add('hide');
}

/**
 * @param {Event} event - Evento de clique
 */
function selectAnswer(event) {
  const answerClicked = event.target;

  if (answerClicked.dataset.correct) {
    document.body.classList.add('correct');
    totalCorrect++;
  } else {
    document.body.classList.add('incorrect');
  }

  document.querySelectorAll('.answer').forEach(button => {
    button.disabled = true;

    if (button.dataset.correct) {
      button.classList.add('correct');
    } else {
      button.classList.add('incorrect');
    }
  });
  
  $nextQuestionButton.classList.remove('hide');
  currentQuestionIndex++;
}


function finishQuiz() {
  const totalQuestions = selectedQuestions.length;
  const performance = Math.floor(totalCorrect * 100 / totalQuestions);
  
  let message = '';
  let emoji = '';

  switch (true) {
    case (performance >= 90):
      message = 'Excelente! Você domina o assunto!';
      emoji = '🏆';
      break;
    case (performance >= 70):
      message = 'Muito bom! Continue estudando!';
      emoji = '🎉';
      break;
    case (performance >= 50):
      message = 'Bom trabalho! Revise alguns conceitos.';
      emoji = '👍';
      break;
    default:
      message = 'Continue praticando! Revise o conteúdo.';
      emoji = '📚';
  }

  $questionsContainer.innerHTML = 
  `
    <div class="final-message">
      <p>${emoji}</p>
      <p>Você acertou <strong>${totalCorrect}</strong> de <strong>${totalQuestions}</strong> questões!</p>
      <span>Aproveitamento: ${performance}%</span>
      <p>${message}</p>
    </div>
    <button onclick="location.reload()" class="btn-primary">
      🔄 Refazer Quiz
    </button>
    <button onclick="navegarIndex()" class="btn-secondary">
      ← Voltar ao Início
    </button>
  `;
}


const questions = [
  {
    question: 'O que significa FPS em vídeo digital?',
    answers: [
      { text: 'Frames Por Segundo', correct: true },
      { text: 'Formato de Pixel Superior', correct: false },
      { text: 'Função de Pixel Simultâneo', correct: false },
      { text: 'Frequência de Pixel Secundário', correct: false }
    ]
  },
  {
    question: 'Qual é a resolução padrão do Full HD?',
    answers: [
      { text: '1280x720 pixels', correct: false },
      { text: '1920x1080 pixels', correct: true },
      { text: '3840x2160 pixels', correct: false },
      { text: '2560x1440 pixels', correct: false }
    ]
  },
  {
    question: 'O que é um codec de vídeo?',
    answers: [
      { text: 'Um tipo de resolução', correct: false },
      { text: 'Software que comprime e descomprime vídeo', correct: true },
      { text: 'Uma taxa de quadros', correct: false },
      { text: 'Um formato de tela', correct: false }
    ]
  },
  {
    question: 'Qual formato de vídeo é mais adequado para web?',
    answers: [
      { text: 'AVI', correct: false },
      { text: 'MP4', correct: true },
      { text: 'MOV', correct: false },
      { text: 'WMV', correct: false }
    ]
  },
  {
    question: 'O que é bitrate em vídeo?',
    answers: [
      { text: 'Quantidade de dados processados por segundo', correct: true },
      { text: 'Número de pixels na tela', correct: false },
      { text: 'Velocidade de reprodução', correct: false },
      { text: 'Tamanho total do arquivo', correct: false }
    ]
  },
  {
    question: 'Qual codec é mais eficiente para compressão moderna?',
    answers: [
      { text: 'MPEG-2', correct: false },
      { text: 'H.264', correct: false },
      { text: 'H.265 (HEVC)', correct: true },
      { text: 'MJPEG', correct: false }
    ]
  },
  {
    question: 'O que é aspect ratio em vídeo?',
    answers: [
      { text: 'Proporção entre largura e altura', correct: true },
      { text: 'Qualidade do vídeo', correct: false },
      { text: 'Taxa de compressão', correct: false },
      { text: 'Formato do arquivo', correct: false }
    ]
  },
  {
    question: 'Qual a diferença entre vídeo progressivo e entrelaçado?',
    answers: [
      { text: 'Progressivo desenha todas as linhas de uma vez', correct: true },
      { text: 'Não há diferença significativa', correct: false },
      { text: 'Entrelaçado é mais moderno', correct: false },
      { text: 'Progressivo sempre usa menos dados', correct: false }
    ]
  },
  {
    question: 'O que representa 4K em resolução de vídeo?',
    answers: [
      { text: '1920x1080 pixels', correct: false },
      { text: '2560x1440 pixels', correct: false },
      { text: '3840x2160 pixels', correct: true },
      { text: '4096x2160 pixels', correct: false }
    ]
  },
  {
    question: 'Para que serve o container de vídeo (ex: MP4, MKV)?',
    answers: [
      { text: 'Comprimir o vídeo', correct: false },
      { text: 'Armazenar vídeo, áudio e legendas juntos', correct: true },
      { text: 'Aumentar a qualidade', correct: false },
      { text: 'Definir a taxa de quadros', correct: false }
    ]
  },
  {
    question: 'O que é chroma subsampling em vídeo?',
    answers: [
      { text: 'Técnica para reduzir dados de cor', correct: true },
      { text: 'Aumento de brilho', correct: false },
      { text: 'Tipo de codec', correct: false },
      { text: 'Formato de áudio', correct: false }
    ]
  },
  {
    question: 'Qual a taxa de FPS padrão do cinema?',
    answers: [
      { text: '24 FPS', correct: true },
      { text: '30 FPS', correct: false },
      { text: '60 FPS', correct: false },
      { text: '120 FPS', correct: false }
    ]
  },
  {
    question: 'O que é streaming adaptativo?',
    answers: [
      { text: 'Ajuste automático de qualidade conforme internet', correct: true },
      { text: 'Tipo de codec', correct: false },
      { text: 'Formato de vídeo', correct: false },
      { text: 'Técnica de compressão', correct: false }
    ]
  },
  {
    question: 'Qual a vantagem do formato WebM para web?',
    answers: [
      { text: 'É gratuito e otimizado para navegadores', correct: true },
      { text: 'Tem maior qualidade que MP4', correct: false },
      { text: 'É menor que todos os outros', correct: false },
      { text: 'Funciona apenas no Chrome', correct: false }
    ]
  },
  {
    question: 'O que são keyframes (quadros-chave) em vídeo?',
    answers: [
      { text: 'Quadros completos usados como referência', correct: true },
      { text: 'Quadros com melhor qualidade', correct: false },
      { text: 'Primeiro e último quadro apenas', correct: false },
      { text: 'Quadros em câmera lenta', correct: false }
    ]
  },
  {
    question: 'Qual a diferença entre codificação com perdas e sem perdas?',
    answers: [
      { text: 'Com perdas reduz tamanho mas perde qualidade', correct: true },
      { text: 'Sem perdas é sempre melhor', correct: false },
      { text: 'Com perdas mantém qualidade original', correct: false },
      { text: 'Não há diferença prática', correct: false }
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  navigateToSection('inicio');
});