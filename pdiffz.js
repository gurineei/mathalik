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
    performanceMessage.textContent = "Perfect Score! You are a physics expert! 🚀🏆";
  } else if (score >= 4) {
    performanceMessage.textContent = "Excellent Work! Mastery of advanced physics concepts! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent = "Good Job! You understand complex physics well! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent = "Nice effort! Advanced physics is challenging. Keep learning! 📚";
  } else {
    performanceMessage.textContent = "Don't give up! Review advanced concepts and retry. 📖";
  }
}

function getExplanation(qId) {
  switch(qId) {
    case 'q1':
      return {
        explanation: "At t = 1/12 s: x = 5sin(π/6) = 2.5 m. KE = ½m·100π²·cos²(π/6) = ½m·100π²·(3/4), PE = ½m·100π²·sin²(π/6) = ½m·100π²·(1/4). Ratio = 3:1."
      };
    case 'q2':
      return {
        explanation: "Using parallel axis theorem: I = I_cm + Md². We need M such that 4 + M(0.5)² = 5. For M = 4 kg: I = 4 + 4(0.25) = 5 kg⋅m²."
      };
    case 'q3':
      return {
        explanation: "Wavelength λ = v/f = 440/440 = 1 m. For constructive interference, path difference = nλ = n(1) = n meters, where n is an integer."
      };
    case 'q4':
      return {
        explanation: "For adiabatic process: T·V^(γ-1) = constant. T₀·V₀^0.4 = T·(V₀/2)^0.4. T = T₀(2)^0.4 ≈ 1.32T₀."
      };
    case 'q5':
      return {
        explanation: "For the electron to move straight, electric and magnetic forces must balance: eE = evB. Solving for v: v = E/B. This is the velocity selector condition."
      };
    default:
      return { explanation: "" };
  }
}
