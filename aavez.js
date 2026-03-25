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
    performanceMessage.textContent = "Perfect Score! You've mastered intermediate algebra! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Strong understanding of algebraic concepts! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You're advancing well in algebra. Keep it up! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Review these concepts and practice more. 📚";
  } else {
    performanceMessage.textContent = "Keep practicing! Algebra requires dedication. 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "2x² - 8 = 0. Add 8: 2x² = 8. Divide by 2: x² = 4. Take the square root: x = ±2, so x = 2 or x = -2."
      };
    case 'q2':
      return {
        explanation: "Distribute the negative: x² + 3x - 4 - 2x² + x - 5. Combine: -x² + 4x - 9."
      };
    case 'q3':
      return {
        explanation: "If (x + 3)(x - 2) = 0, then either x + 3 = 0 or x - 2 = 0. So x = -3 or x = 2."
      };
    case 'q4':
      return {
        explanation: "For x² - 5x + 6, a=1, b=-5, c=6. Discriminant = (-5)² - 4(1)(6) = 25 - 24 = 1."
      };
    case 'q5':
      return {
        explanation: "GCF of 2x³ and 4x² is 2x². Factor out: 2x²(x + 2)."
      };
    default:
      return { explanation: "" };
  }
}
