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
    performanceMessage.textContent = "Perfect Score! You've mastered basic algebra! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Strong understanding of algebra fundamentals! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You're progressing well. Keep practicing! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Review these concepts and try again. 📚";
  } else {
    performanceMessage.textContent = "Don't worry! Algebra takes practice. Keep learning! 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "2x + 5 = 13. Subtract 5 from both sides: 2x = 8. Divide by 2: x = 4."
      };
    case 'q2':
      return {
        explanation: "Combine x terms: 3x + 5x = 8x. Combine constants: 2 - 3 = -1. Result: 8x - 1."
      };
    case 'q3':
      return {
        explanation: "x² = (-3)² = (-3) × (-3) = 9. A negative times a negative is always positive."
      };
    case 'q4':
      return {
        explanation: "We need numbers that multiply to 6 and add to 5. That's 2 and 3. So: x² + 5x + 6 = (x + 2)(x + 3)."
      };
    case 'q5':
      return {
        explanation: "3y - 7 = 2y + 4. Subtract 2y: y - 7 = 4. Add 7: y = 11."
      };
    default:
      return { explanation: "" };
  }
}
