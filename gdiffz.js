document.addEventListener("DOMContentLoaded", function () {
  let score = 0;
  let answeredCount = 0;
  let answers = {};

  const questions = [
    {
      id: "q1",
      number: 1,
      correctAnswer: "(0, 3)",
      hint: "For parabola x² = 4py, the focus is at (0, p) and directrix is y = -p",
    },
    {
      id: "q2",
      number: 2,
      correctAnswer: "5/3",
      hint: "For hyperbola (x²/a²) - (y²/b²) = 1, c² = a² + b²; e = c/a",
    },
    {
      id: "q3",
      number: 3,
      correctAnswer: "3x + 4y = 25",
      hint: "For tangent to x² + y² = r² at (x₀, y₀): xx₀ + yy₀ = r²",
    },
    {
      id: "q4",
      number: 4,
      correctAnswer: "2x + 3y = 8",
      hint: "Parametric form: x = x₀ + at, y = y₀ + bt. Standard form: (y - y₀)/(b) = (x - x₀)/(a)",
    },
    {
      id: "q5",
      number: 5,
      correctAnswer: "≈70.53°",
      hint: "For planes with normals n₁ and n₂: cos(θ) = |n₁·n₂|/(|n₁||n₂|)",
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
        "For the parabola x² = 12y, comparing with x² = 4py gives 4p = 12, so p = 3. The focus is at (0, p) = (0, 3).",
      q2:
        "From (x²/9) - (y²/16) = 1: a² = 9 (a = 3), b² = 16 (b = 4). Using c² = a² + b² = 9 + 16 = 25, so c = 5. Eccentricity e = c/a = 5/3.",
      q3:
        "Using the tangent formula for circle x² + y² = 25 at point (3, 4): The tangent is 3x + 4y = 25 (since 3·3 + 4·4 = 9 + 16 = 25).",
      q4:
        "With point (1, 2) and direction vector (3, -2), we get parametric equations x = 1 + 3t, y = 2 - 2t. Eliminating t: -2x + 3y = -2 + 6 = 4, or 2x - 3y = -4. Wait, let me recalculate: From direction vector ratio: (y-2)/(-2) = (x-1)/(3) → 3(y-2) = -2(x-1) → 3y - 6 = -2x + 2 → 2x + 3y = 8.",
      q5:
        "Normal vectors: n₁ = (1, 1, -1) and n₂ = (2, -1, 2). Dot product: n₁·n₂ = 2 - 1 - 2 = -1. Magnitudes: |n₁| = √3, |n₂| = √9 = 3. cos(θ) = |-1|/(√3·3) = 1/(3√3) ≈ 0.333. θ ≈ 70.53°.",
    };
    return explanations[qId] || "Review the advanced geometry concepts.";
  }

  function showCompletion() {
    document.getElementById("quizComplete").classList.add("show");
    document.getElementById("finalScore").textContent = `${score}/5`;

    let message = "";
    if (score === 5) {
      message = "🚀 Perfect Score! You are an analytical geometry expert!";
    } else if (score === 4) {
      message = "🌟 Excellent! Mastery of advanced geometry demonstrated!";
    } else if (score === 3) {
      message = "💪 Good job! Advanced geometry requires careful study!";
    } else if (score === 2) {
      message = "📚 Nice effort! Review advanced geometric principles!";
    } else {
      message = "📖 Keep learning! Complex geometry improves with practice!";
    }

    document.getElementById("performanceMessage").textContent = message;
  }
});
