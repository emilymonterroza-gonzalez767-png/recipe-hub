let timeLeft = 15 * 60;
let timerInterval = null;

function updateTimerDisplay() {
  const display = document.getElementById("timer-display");
  if (!display) return;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function setTimer(minutes) {
  clearInterval(timerInterval);
  timerInterval = null;
  const startBtn = document.getElementById("start-timer-btn");
  if (startBtn) startBtn.textContent = "Start";
  timeLeft = minutes * 60;
  updateTimerDisplay();
}

function toggleTimer() {
  const startBtn = document.getElementById("start-timer-btn");
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = "Start";
  } else {
    startBtn.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        startBtn.textContent = "Start";
        alert("Timer is up! Check your food.");
      }
    }, 1000);
  }
}

function resetTimer() {
  setTimer(15);
}

function filterRecipes(category, clickedBtn) {
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  clickedBtn.classList.add("active");

  document.querySelectorAll(".recipe-card").forEach((card) => {
    const categories = card.getAttribute("data-category");
    if (category === "all" || categories.includes(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function scaleIngredients(clickedBtn, multiplier) {
  const card = clickedBtn.closest(".recipe-card");
  card.querySelectorAll(".scale-btn").forEach((btn) => btn.classList.remove("active"));
  clickedBtn.classList.add("active");

  card.querySelectorAll(".qty").forEach((qtyEl) => {
    const base = parseFloat(qtyEl.getAttribute("data-base"));
    qtyEl.textContent = Number((base * multiplier).toFixed(2));
  });
}

const recipeForm = document.getElementById("recipe-form");
if (recipeForm) {
  recipeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = document.getElementById("recipe-title").value.trim();
    const pan = document.getElementById("recipe-pan").value;
    const notes = document.getElementById("recipe-notes").value.trim();

    const container = document.getElementById("custom-recipes");
    const newCard = document.createElement("article");
    newCard.className = "card";
    newCard.innerHTML = `
      <span class="badge">${pan}</span>
      <h3>${title}</h3>
      <p class="instructions">${notes}</p>
    `;
    container.appendChild(newCard);
    recipeForm.reset();
  });
}