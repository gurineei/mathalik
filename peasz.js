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
    performanceMessage.textContent = "Perfect Score! You have mastered basic physics! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Strong understanding of fundamental concepts! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You're progressing well. Keep practicing! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Review the basic concepts and try again. 📚";
  } else {
    performanceMessage.textContent = "Don't worry! Physics takes practice. Keep learning! 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "The Newton (N) is the SI unit of force. It's defined as the force required to accelerate 1 kg of mass at 1 m/s²."
      };
    case 'q2':
      return {
        explanation: "Speed = Distance ÷ Time = 100 m ÷ 5 s = 20 m/s. This is the average speed of the car."
      };
    case 'q3':
      return {
        explanation: "Acceleration is the rate of change of velocity over time. It tells us how quickly an object's velocity is changing."
      };
    case 'q4':
      return {
        explanation: "Using F = ma, we can rearrange to find a = F/m = 10 N ÷ 2 kg = 5 m/s². This is the acceleration of the object."
      };
    case 'q5':
      return {
        explanation: "Newton's First Law states that an object at rest will remain at rest, and an object in motion will remain in motion, unless acted upon by an external force."
      };
    default:
      return { explanation: "" };
  }
}
