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
    performanceMessage.textContent = "Perfect Score! You have mastered intermediate physics! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Strong grasp of intermediate concepts! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You're advancing well in physics. Keep it up! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Review these concepts and practice more. 📚";
  } else {
    performanceMessage.textContent = "Keep practicing! Physics requires time and dedication. 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "At maximum height, velocity = 0. Using v² = u² - 2gh: 0 = 20² - 2(10)h, so h = 400/20 = 20 m."
      };
    case 'q2':
      return {
        explanation: "Work done W = Force × Distance = 20 × 10 = 200 J. By work-energy theorem, KE gained = 200 J."
      };
    case 'q3':
      return {
        explanation: "Conservation of momentum: (2)(10) + (3)(0) = (2+3)v → 20 = 5v → v = 4 m/s."
      };
    case 'q4':
      return {
        explanation: "Linear velocity v = ωr = 4 × 0.5 = 2 m/s. This is the tangential velocity at the edge of the wheel."
      };
    case 'q5':
      return {
        explanation: "Maximum velocity v_max = ωA where ω = 2πf = 2π(10) = 20π rad/s. So v_max = (20π)(0.05) = π m/s."
      };
    default:
      return { explanation: "" };
  }
}
