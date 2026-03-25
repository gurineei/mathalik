document.addEventListener("DOMContentLoaded", function () {
  let score = 0;
  let answeredCount = 0;
  let answers = {};

  const questions = [
    {
      id: "q1",
      number: 1,
      correctAnswer: "y = -½x + 4.5",
      hint: "Perpendicular lines have slopes that are negative reciprocals: m₁ × m₂ = -1",
    },
    {
      id: "q2",
      number: 2,
      correctAnswer: "6",
      hint: "Area = ½|base × height|. Alternatively use: Area = ½|x₁(y₂-y₃) + x₂(y₃-y₁) + x₃(y₁-y₂)|",
    },
    {
      id: "q3",
      number: 3,
      correctAnswer: "(x²/25) + (y²/9) = 1",
      hint: "Ellipse equation: (x²/a²) + (y²/b²) = 1, where a > b",
    },
    {
      id: "q4",
      number: 4,
      correctAnswer: "4.8",
      hint: "Distance from (x₀,y₀) to line ax+by+c=0: d = |ax₀+by₀+c|/√(a²+b²)",
    },
    {
      id: "q5",
      number: 5,
      correctAnswer: "≈63.43°",
      hint: "Slope m = tan(θ), where θ is the angle with positive x-axis. Find m first, then tan⁻¹(m)",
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
        "Original line: y = 2x + 3 has slope m = 2. Perpendicular slope = -1/2. Using point-slope form with (1, 4): y - 4 = -½(x - 1), which gives y = -½x + 4.5.",
      q2:
        "The triangle has base AB = 4 (along x-axis from 0 to 4) and height = 3 (from C perpendicular to AB). Area = ½ × 4 × 3 = 6 square units.",
      q3:
        "For an ellipse with center at origin, horizontal semi-major axis a = 5, and vertical semi-minor axis b = 3, the equation is (x²/25) + (y²/9) = 1.",
      q4:
        "Using the point-to-line distance formula: d = |4(3) - 3(0) + 12|/√(16+9) = |12 + 12|/√25 = 24/5 = 4.8 units.",
      q5:
        "Slope m = (5-(-3))/(4-0) = 8/4 = 2. Angle θ = arctan(2) ≈ 63.43° with the positive x-axis.",
    };
    return explanations[qId] || "Review the intermediate geometry concepts.";
  }

  function showCompletion() {
    document.getElementById("quizComplete").classList.add("show");
    document.getElementById("finalScore").textContent = `${score}/5`;

    let message = "";
    if (score === 5) {
      message = "🚀 Perfect Score! Advanced geometry skills demonstrated!";
    } else if (score === 4) {
      message = "🌟 Excellent! You have strong intermediate geometry knowledge!";
    } else if (score === 3) {
      message = "💪 Good work! Keep exploring geometry concepts!";
    } else if (score === 2) {
      message = "📚 Nice effort! Study the formulas more carefully!";
    } else {
      message = "📖 Keep practicing! Geometry improves with dedicated study!";
    }

    document.getElementById("performanceMessage").textContent = message;
  }
});
