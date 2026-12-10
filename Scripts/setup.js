const userData = {
  age: 22,
  sex: "Female",
  height: 165,
  weight: 72,
  goal: "Lose weight",
  targetWeight: 65,
  activityLevel: "Lightly active",
  eatingStyle: "West African Heritage",
};

const steps = [
  {
    topTitle: "About you",
    mainHeading: "Tell us about you",
    subHeading: "We use this to work out your calories",
    buttonText: "Next",
    render() {
      return `
        <div class="two-col-grid">
          <div class="input-block">
            <label for="ageInput" class="input-label">Age</label>
            <input id="ageInput" type="number" class="setup-input" value="${userData.age}" />
          </div>
          <div class="input-block">
            <label for="sexInput" class="input-label">Sex</label>
            <input id="sexInput" type="text" class="setup-input" value="${userData.sex}" />
          </div>
        </div>

        <div class="two-col-grid">
          <div class="input-block">
            <label for="heightInput" class="input-label">Height (cm)</label>
            <input id="heightInput" type="number" class="setup-input" value="${userData.height}" />
          </div>
          <div class="input-block">
            <label for="weightInput" class="input-label">Weight (kg)</label>
            <input id="weightInput" type="number" class="setup-input" value="${userData.weight}" />
          </div>
        </div>
      `;
    },
    bindEvents() {
      document.getElementById("ageInput").addEventListener("input", (e) => {
        userData.age = e.target.value;
      });
      document.getElementById("sexInput").addEventListener("input", (e) => {
        userData.sex = e.target.value;
      });
      document.getElementById("heightInput").addEventListener("input", (e) => {
        userData.height = e.target.value;
      });
      document.getElementById("weightInput").addEventListener("input", (e) => {
        userData.weight = e.target.value;
      });
    },
  },
  {
    topTitle: "Your goal",
    mainHeading: "What's your goal?",
    subHeading: "We set your calories to match",
    buttonText: "Next",
    options: [
      { title: "Lose weight", desc: "Eat a little less than you burn" },
      { title: "Maintain weight", desc: "Stay where you are" },
      { title: "Gain weight", desc: "Eat a little more than you burn" },
    ],
    render() {
      const cardsHtml = this.options
        .map(
          (opt) => `
          <button
            type="button"
            class="option-card ${userData.goal === opt.title ? "selected" : ""}"
            data-value="${opt.title}"
          >
            <strong class="option-title">${opt.title}</strong>
            <span class="option-desc">${opt.desc}</span>
          </button>
        `
        )
        .join("");

      return `
        <div class="option-cards">${cardsHtml}</div>
        <div class="input-block mt-target">
          <label for="targetWeightInput" class="input-label">Target weight (kg)</label>
          <input
            id="targetWeightInput"
            type="number"
            class="setup-input"
            value="${userData.targetWeight}"
          />
        </div>
      `;
    },
    bindEvents() {
      attachCardSelection("goal");
      document.getElementById("targetWeightInput").addEventListener("input", (e) => {
        userData.targetWeight = e.target.value;
      });
    },
  },
  {
    topTitle: "Activity level",
    mainHeading: "How active are you?",
    subHeading: "",
    buttonText: "Next",
    options: [
      { title: "Mostly sitting", desc: "Desk or classes most of the day" },
      { title: "Lightly active", desc: "Walking around campus" },
      { title: "Moderately active", desc: "Exercise 3 to 4 days a week" },
      { title: "Very active", desc: "Hard exercise most days" },
    ],
    render() {
      const cardsHtml = this.options
        .map(
          (opt) => `
          <button
            type="button"
            class="option-card ${userData.activityLevel === opt.title ? "selected" : ""}"
            data-value="${opt.title}"
          >
            <strong class="option-title">${opt.title}</strong>
            <span class="option-desc">${opt.desc}</span>
          </button>
        `
        )
        .join("");

      return `<div class="option-cards">${cardsHtml}</div>`;
    },
    bindEvents() {
      attachCardSelection("activityLevel");
    },
  },
  {
    topTitle: "Eating style",
    mainHeading: "How do you like to eat?",
    subHeading: "",
    buttonText: "Finish",
    options: [
      { title: "West African Heritage", desc: "Rice, swallows, soups and stews" },
      { title: "High Protein", desc: "More fish, eggs, beans and meat" },
      { title: "Balanced", desc: "A bit of everything" },
      { title: "Low Carb", desc: "Fewer swallows and rice" },
    ],
    render() {
      const cardsHtml = this.options
        .map(
          (opt) => `
          <button
            type="button"
            class="option-card ${userData.eatingStyle === opt.title ? "selected" : ""}"
            data-value="${opt.title}"
          >
            <strong class="option-title">${opt.title}</strong>
            <span class="option-desc">${opt.desc}</span>
          </button>
        `
        )
        .join("");

      return `<div class="option-cards">${cardsHtml}</div>`;
    },
    bindEvents() {
      attachCardSelection("eatingStyle");
    },
  },
];

let currentStep = 0;

const topTitle = document.getElementById("topTitle");
const stepIndicator = document.getElementById("stepIndicator");
const progressFill = document.getElementById("progressFill");
const mainHeading = document.getElementById("mainHeading");
const subHeading = document.getElementById("subHeading");
const stepBody = document.getElementById("stepBody");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");

function attachCardSelection(stateKey) {
  const cards = stepBody.querySelectorAll(".option-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      userData[stateKey] = card.dataset.value;
    });
  });
}

function renderStep(index) {
  const step = steps[index];
  const stepNumber = index + 1;

  topTitle.textContent = step.topTitle;
  stepIndicator.textContent = `Step ${stepNumber} of ${steps.length}`;
  progressFill.style.width = `${(stepNumber / steps.length) * 100}%`;
  mainHeading.textContent = step.mainHeading;
  subHeading.textContent = step.subHeading;
  nextBtn.textContent = step.buttonText;

  stepBody.innerHTML = step.render();
  step.bindEvents();
}

nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep++;
    renderStep(currentStep);
  } else {
    // Finish setup and redirect to Dashboard
    window.location.href = "ready.html";
  }
});

backBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    renderStep(currentStep);
  } else {
    // On Step 1, go back to Sign up page
    window.location.href = "signup.html";
  }
});

// Initialize Step 1
renderStep(currentStep);