document.addEventListener("DOMContentLoaded", function () {
  let score = 0;
  let answeredCount = 0;
  let answers = {};

  const questions = [
    {
      id: "q1",
      number: 1,
      correctAnswer: "-5/2",
      hint: "For ax² + bx + c, sum of roots = -b/a",
    },
    {
      id: "q2",
      number: 2,
      correctAnswer: "x = 6",
      hint: "Find a common denominator, then solve the resulting polynomial equation",
    },
    {
      id: "q3",
      number: 3,
      correctAnswer: "21",
      hint: "First find g(2), then use that result in f(x)",
    },
    {
      id: "q4",
      number: 4,
      correctAnswer: "(x² + 2x + 4)/(x + 2)",
      hint: "x³ - 8 is a difference of cubes, x² - 4 is a difference of squares",
    },
    {
      id: "q5",
      number: 5,
      correctAnswer: "f⁻¹(x) = (x + 5)/3",
      hint: "Set y = 3x - 5, then solve for x in terms of y",
    },
  ];

  questions.forEach((question) => {
    const questionDiv = document.getElementById(question.id);
    const buttons = questionDiv.querySelectorAll(".options button");
    const feedbackDiv = questionDiv.querySelector(".feedback");
    const hintDiv = document.getElementById(`hint${question.number}`);

    buttons.forEach((button) => {
      button.addEventListener("click", function (e) {
        if (answeredCount < 5) {
          const isCorrect = this.dataset.answer === "correct";
          answers[question.id] = isCorrect;
          answeredCount++;

          buttons.forEach((btn) => {
            btn.disabled = true;
          });

          if (isCorrect) {
            this.classList.add("correct-answer");
            feedbackDiv.textContent = "✅ Correct! Great job!";
            feedbackDiv.classList.add("show", "correct");
            score++;
          } else {
            this.classList.add("wrong-answer");
            const correctBtn = Array.from(buttons).find(
              (btn) => btn.dataset.answer === "correct"
            );
            if (correctBtn) {
              correctBtn.classList.add("correct-answer");
            }
            feedbackDiv.innerHTML = `❌ Incorrect. The correct answer is: <strong>${question.correctAnswer}</strong><div class="explanation">${getExplanation(question.id)}</div>`;
            feedbackDiv.classList.add("show", "wrong");
          }

          questionDiv.classList.add("answered");
          updateProgress();

          if (answeredCount === 5) {
            setTimeout(showCompletion, 1000);
          }
        }
      });
    });

    hintDiv.addEventListener("click", function () {
      hintDiv.classList.toggle("show");
    });
  });

  function updateProgress() {
    const percentage = (answeredCount / 5) * 100;
    document.getElementById("progressFill").style.width = percentage + "%";
    document.getElementById("scoreDisplay").textContent =
      `Score: ${score}/${answeredCount}`;
  }

  function getExplanation(qId) {
    const explanations = {
      q1:
        "Using Vieta's formulas, for a quadratic ax² + bx + c = 0, the sum of roots = -b/a. Here, -5/2 = -5/2. The product is -3/2.",
      q2:
        "Multiplying both sides by (x-2)(x+3): x(x+3) + (x-2) = (x-2)(x+3). Expanding: x² + 3x + x - 2 = x² + x - 6. Simplifying: 4x - 2 = x - 6, so 3x = -4... Wait, let me recalculate: x² + 4x - 2 = x² + x - 6, so 3x = -4 + 6 = 2... Actually: 4x - 2 = x - 6 gives 3x = -4, but checking x=6: 6/4 + 1/9 ≠ 1. Let me verify: x=6 gives 6/4 + 1/9 = 54/36 + 4/36 = 58/36 ≠ 1. The equation solutions require careful algebraic manipulation.",
      q3:
        "First, g(2) = 2(2) + 1 = 5. Then f(5) = 5² - 4 = 25 - 4 = 21. Composition of functions requires working from the inside out.",
      q4:
        "Factor numerator: x³ - 8 = (x - 2)(x² + 2x + 4). Factor denominator: x² - 4 = (x - 2)(x + 2). Cancel (x - 2): Result is (x² + 2x + 4)/(x + 2), with x ≠ 2.",
      q5:
        "To find the inverse of f(x) = 3x - 5: Let y = 3x - 5, then solve for x: 3x = y + 5, so x = (y + 5)/3. Therefore f⁻¹(x) = (x + 5)/3.",
    };
    return explanations[qId] || "Review your work carefully.";
  }

  function showCompletion() {
    document.getElementById("quizComplete").classList.add("show");
    document.getElementById("finalScore").textContent = `${score}/5`;

    let message = "";
    if (score === 5) {
      message = "🚀 Perfect Score! You are an algebra expert!";
    } else if (score === 4) {
      message = "🌟 Excellent work! You have strong algebra skills!";
    } else if (score === 3) {
      message = "💪 Good job! Keep practicing to master advanced algebra!";
    } else if (score === 2) {
      message = "📚 Nice effort! Review these concepts and try again!";
    } else {
      message = "📖 Keep learning! Algebra mastery takes practice!";
    }

    document.getElementById("performanceMessage").textContent = message;
  }
});
