document.addEventListener("DOMContentLoaded", function () {
  let score = 0;
  let answeredCount = 0;
  let answers = {};

  const questions = [
    {
      id: "q1",
      number: 1,
      correctAnswer: "5",
      hint: "Use the distance formula: d = √[(x₂-x₁)² + (y₂-y₁)²]",
    },
    {
      id: "q2",
      number: 2,
      correctAnswer: "(5, 7)",
      hint: "Midpoint formula: M = ((x₁+x₂)/2, (y₁+y₂)/2)",
    },
    {
      id: "q3",
      number: 3,
      correctAnswer: "2",
      hint: "Slope m = (y₂-y₁)/(x₂-x₁) = rise/run",
    },
    {
      id: "q4",
      number: 4,
      correctAnswer: "(x-3)² + (y-4)² = 25",
      hint: "Circle equation: (x-h)² + (y-k)² = r², where (h,k) is center",
    },
    {
      id: "q5",
      number: 5,
      correctAnswer: "y = 3x - 2",
      hint: "Slope-intercept form: y = mx + b, where m is slope and b is y-intercept",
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
        "Using the distance formula: d = √[(4-1)² + (7-3)²] = √[9 + 16] = √25 = 5 units.",
      q2:
        "Using the midpoint formula: M = ((2+8)/2, (4+10)/2) = (10/2, 14/2) = (5, 7).",
      q3:
        "Using the slope formula: m = (9-3)/(5-2) = 6/3 = 2. The line rises 2 units for every 1 unit to the right.",
      q4:
        "For a circle with center (h, k)=(3, 4) and radius r=5, the equation is (x-3)² + (y-4)² = 5² = 25. Remember r² not r.",
      q5:
        "In slope-intercept form y = mx + b, we have m = 3 (slope) and b = -2 (y-intercept), giving us y = 3x - 2.",
    };
    return explanations[qId] || "Review the basic geometry formulas.";
  }

  function showCompletion() {
    document.getElementById("quizComplete").classList.add("show");
    document.getElementById("finalScore").textContent = `${score}/5`;

    let message = "";
    if (score === 5) {
      message = "🚀 Perfect Score! You're a geometry master!";
    } else if (score === 4) {
      message = "🌟 Excellent work! Strong understanding of geometry!";
    } else if (score === 3) {
      message = "💪 Good job! Keep practicing geometry concepts!";
    } else if (score === 2) {
      message = "📚 Nice effort! Review the key formulas!";
    } else {
      message = "📖 Keep learning! Geometry takes practice and review!";
    }

    document.getElementById("performanceMessage").textContent = message;
  }
});
