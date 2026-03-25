let score = 0;
const totalQuestions = 5;

const questions = document.querySelectorAll('.question');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressFill = document.getElementById('progressFill');
const quizComplete = document.getElementById('quizComplete');
const finalScore = document.getElementById('finalScore');
const performanceMessage = document.getElementById('performanceMessage');

questions.forEach((q, index) => {
  const buttons = q.querySelectorAll('button');
  const feedback = q.querySelector('.feedback');
  const hint = q.querySelector('.hint');
  let answered = false;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      
      const isCorrect = btn.getAttribute('data-answer') === 'correct';
      const questionDiv = q;
      questionDiv.classList.add('answered');
      
      if (isCorrect) {
        score++;
        btn.classList.add('correct-answer');
        feedback.innerHTML = `<div class="correct">✅ <strong>Correct Answer!</strong><div class="explanation">${getExplanation(q.id).explanation}</div></div>`;
      } else {
        btn.classList.add('wrong-answer');
        let correctBtn = Array.from(buttons).find(b => b.getAttribute('data-answer') === 'correct');
        correctBtn.classList.add('correct-answer');
        const explanation = getExplanation(q.id);
        feedback.innerHTML = `<div class="wrong"><strong>❌ Incorrect!</strong><div class="explanation"><strong>Correct Answer:</strong> ${correctBtn.textContent}</div><div class="explanation" style="margin-top: 0.5rem;"><strong>Why:</strong> ${explanation.explanation}</div></div>`;
      }

      feedback.classList.add('show');

      scoreDisplay.textContent = `Score: ${score}/${totalQuestions}`;
      
      let progress = ((index + 1) / totalQuestions) * 100;
      progressFill.style.width = progress + '%';

      buttons.forEach(b => {
        b.disabled = true;
        b.style.opacity = '0.6';
      });

      checkQuizComplete();
    });
  });
});

function checkQuizComplete() {
  const answeredQuestions = Array.from(questions).filter(q => q.classList.contains('answered'));
  if (answeredQuestions.length === totalQuestions) {
    setTimeout(showQuizComplete, 800);
  }
}

function showQuizComplete() {
  quizComplete.classList.add('show');
  finalScore.textContent = `${score}/${totalQuestions}`;
  
  if (score === totalQuestions) {
    performanceMessage.textContent = "Outstanding! You are a Trigonometry Expert! 🏆";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Performance! You have mastered advanced trigonometry! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Great Job! You have strong trigonometric skills! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Good Try! Advanced trigonometry takes practice. Study the formulas! 📚";
  } else {
    performanceMessage.textContent = "Keep practicing! Review trigonometric identities and formulas. 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "Using sin(2θ) = 2sin(θ)cos(θ): sin(2θ) = 2 × (3/5) × (4/5) = 24/25. This is the double angle formula for sine."
      };
    case 'q2':
      return {
        explanation: "If sin(θ) + cos(θ) = √2, squaring both sides: sin²(θ) + 2sin(θ)cos(θ) + cos²(θ) = 2. Since sin²(θ) + cos²(θ) = 1, we get 1 + sin(2θ) = 2, so sin(2θ) = 1, which occurs at θ = 45°."
      };
    case 'q3':
      return {
        explanation: "Using tan(α + β) = (tan α + tan β)/(1 - tan α tan β): tan(α + β) = (3/4 + 1/2)/(1 - 3/4 × 1/2) = (5/4)/(5/8) = 2. This is the tangent addition formula."
      };
    case 'q4':
      return {
        explanation: "sin⁴θ - cos⁴θ = (sin²θ - cos²θ)(sin²θ + cos²θ) = (sin²θ - cos²θ) × 1 = sin²θ - cos²θ = -cos(2θ). Using the difference of squares factorization and Pythagorean identity."
      };
    case 'q5':
      return {
        explanation: "sin(15°) = sin(45° - 30°) = sin(45°)cos(30°) - cos(45°)sin(30°) = (√2/2)(√3/2) - (√2/2)(1/2) = (√6 - √2)/4. This applies the sine difference formula."
      };
    default:
      return { explanation: "" };
  }
}
