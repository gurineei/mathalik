const dropdowns = document.querySelectorAll(".dropdown-btn");
dropdowns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const dropdownContent = btn.nextElementSibling;

    if (dropdownContent.style.display === "block") {
      dropdownContent.style.display = "none";
      btn.classList.remove("active");

      hideAllTopics();
      welcome.style.display = "flex";
      currentTopic = null;
    } else {
      dropdownContent.style.display = "block";
      btn.classList.add("active");
    }
  });
});

let currentTopic = null;
const topics = document.querySelectorAll(".topic-content");
const welcome = document.getElementById("welcome");

function hideAllTopics() {
  topics.forEach((t) => (t.style.display = "none"));
  welcome.style.display = "none";
}

function showTopic(topicId) {
  const target = document.getElementById(topicId);

  hideAllTopics();

  if (target) target.style.display = "block";

  currentTopic = topicId;
}

document.addEventListener("DOMContentLoaded", () => {
  const sideLinks = document.querySelectorAll(".sidenav a[data-target]");
  sideLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("data-target");
      showTopic(targetId);
    });
  });

  welcome.style.display = "flex";
});

document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".show-solution");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const solution = this.nextElementSibling;

      if (solution.style.display === "block") {
        solution.style.display = "none";
        this.textContent = "Show Solution";
      } else {
        solution.style.display = "block";
        this.textContent = "Hide Solution";
      }
    });
  });
});
