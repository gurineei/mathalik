let score = 0;
const totalQuestions = 5;

const questions = document.querySelectorAll(".question");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressFill = document.getElementById("progressFill");
const quizComplete = document.getElementById("quizComplete");
const finalScore = document.getElementById("finalScore");
const performanceMessage = document.getElementById("performanceMessage");

questions.forEach((q, index) => {
  const buttons = q.querySelectorAll("button");
  const feedback = q.querySelector(".feedback");
  const hint = q.querySelector(".hint");
  let answered = false;

  setTimeout(() => {
    if (!answered) {
    }
  }, 5000);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      const isCorrect = btn.getAttribute("data-answer") === "correct";
      const questionDiv = q;
      questionDiv.classList.add("answered");

      if (isCorrect) {
        score++;
        btn.classList.add("correct-answer");
        feedback.innerHTML = `<div class="correct">✅ <strong>Correct Answer!</strong><div class="explanation">${getExplanation(q.id).explanation}</div></div>`;
      } else {
        btn.classList.add("wrong-answer");
        let correctBtn = Array.from(buttons).find(
          (b) => b.getAttribute("data-answer") === "correct",
        );
        correctBtn.classList.add("correct-answer");
        const explanation = getExplanation(q.id);
        feedback.innerHTML = `<div class="wrong"><strong>❌ Incorrect!</strong><div class="explanation"><strong>Correct Answer:</strong> ${correctBtn.textContent}</div><div class="explanation" style="margin-top: 0.5rem;"><strong>Why:</strong> ${explanation.explanation}</div></div>`;
      }

      feedback.classList.add("show");

      scoreDisplay.textContent = `Score: ${score}/${totalQuestions}`;

      let progress = ((index + 1) / totalQuestions) * 100;
      progressFill.style.width = progress + "%";

      buttons.forEach((b) => {
        b.disabled = true;
        b.style.opacity = "0.6";
      });

      checkQuizComplete();
    });
  });
});

function checkQuizComplete() {
  const answeredQuestions = Array.from(questions).filter((q) =>
    q.classList.contains("answered"),
  );
  if (answeredQuestions.length === totalQuestions) {
    setTimeout(showQuizComplete, 800);
  }
}

function showQuizComplete() {
  quizComplete.classList.add("show");
  finalScore.textContent = `${score}/${totalQuestions}`;

  if (score === totalQuestions) {
    performanceMessage.textContent =
      "Perfect Score! You are a Trigonometry Master! 🚀";
  } else if (score >= 4) {
    performanceMessage.textContent =
      "Excellent Work! You have a strong understanding of trigonometry! 🌟";
  } else if (score >= 3) {
    performanceMessage.textContent =
      "Good Job! You're on the right track. Keep practicing! 💪";
  } else if (score >= 1) {
    performanceMessage.textContent =
      "Nice effort! Review the concepts and try again. 📚";
  } else {
    performanceMessage.textContent =
      "Don't worry! Trigonometry takes practice. Review and try again! 📖";
  }
}

function getExplanation(qId) {
  switch (qId) {
    case "q1":
      return {
        explanation:
          "sin θ = opposite / hypotenuse = 3 / 5 = 0.6. The sine ratio compares the side opposite to angle θ with the hypotenuse.",
      };
    case "q2":
      return {
        explanation:
          "cos 0° = 1 because at 0°, the point on the unit circle is (1, 0), so the x-coordinate (cosine) equals 1.",
      };
    case "q3":
      return {
        explanation:
          "tan θ = opposite / adjacent by definition. It's the ratio of the opposite side to the adjacent side.",
      };
    case "q4":
      return {
        explanation:
          "This is the Pythagorean Identity: sin²θ + cos²θ = 1. It's true for all values of θ and comes from the Pythagorean theorem.",
      };
    case "q5":
      return {
        explanation:
          "If the opposite side is 3, then the adjacent side is 4 (using 3-4-5 triangle). cos θ = adjacent / hypotenuse = 4 / 5 = 0.8.",
      };
    default:
      return { explanation: "" };
  }
}
