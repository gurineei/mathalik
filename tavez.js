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
    performanceMessage.textContent = "Perfect Score! You've mastered intermediate trigonometry! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Strong understanding of trigonometric identities! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You're progressing well. Keep practicing! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Review trigonometric identities and try again. 📚";
  } else {
    performanceMessage.textContent = "Keep practicing! Trigonometry takes time to master. 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "Using sin²θ + cos²θ = 1: (3/5)² + cos²θ = 1 → 9/25 + cos²θ = 1 → cos²θ = 16/25 → cos θ = 4/5 (positive in first quadrant)."
      };
    case 'q2':
      return {
        explanation: "tan 45° = 1 because at 45°, the opposite and adjacent sides in a right triangle are equal, so opposite/adjacent = 1."
      };
    case 'q3':
      return {
        explanation: "If tan θ = 1 and θ is in the first quadrant, then θ = 45° or π/4 radians. This is because tan 45° = 1."
      };
    case 'q4':
      return {
        explanation: "sin 30° = 1/2, so sin²30° = 1/4. cos 60° = 1/2, so cos²60° = 1/4. Therefore: 1/4 + 1/4 = 1/2."
      };
    case 'q5':
      return {
        explanation: "Cotangent is the reciprocal of tangent: cot θ = 1/tan θ. If cot θ = 4/3, then tan θ = 3/4."
      };
    default:
      return { explanation: "" };
  }
}
