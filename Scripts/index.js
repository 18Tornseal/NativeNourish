const slides = [
  {
    title: "Food you actually eat",
    description:
      "Jollof, egusi, moi moi and more. Native Nourish knows African meals and the portions you really use.",
    buttonText: "Next",
    svg: `
      <svg class="slide-svg" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 112C46 71.1309 79.1309 38 120 38C160.869 38 194 71.1309 194 112H46Z" fill="#F9BD29" />
        <circle cx="94" cy="81" r="7.5" fill="#EA7824" />
        <circle cx="120" cy="90" r="5" fill="#EA7824" />
        <circle cx="146" cy="81" r="7.5" fill="#EA7824" />
        <circle cx="106" cy="101" r="6" fill="#EA7824" />
        <circle cx="134" cy="101" r="6" fill="#EA7824" />
        <path d="M120 21C120 21 104 34 104 47C104 56.5 111.163 63 120 63C128.837 63 136 56.5 136 47C136 34 120 21 120 21Z" fill="#0B6F38" />
        <path d="M120 21C128.837 30 136 38 136 47C136 56.5 128.837 63 120 63V21Z" fill="#075229" />
        <path d="M37 118H203C203 161.63 165.839 197 120 197C74.1604 197 37 161.63 37 118Z" fill="#EA7824" />
        <rect x="30" y="110" width="180" height="12" rx="6" fill="#DC6817" />
        <rect x="90" y="192" width="60" height="9" rx="4.5" fill="#DC6817" />
      </svg>
    `,
  },
  {
    title: "Snap your plate, we count the calories",
    description:
      "Take a photo of your meal and Native Nourish estimates the calories. You can always fix the numbers.",
    buttonText: "Next",
    svg: `
      <svg class="slide-svg" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Bowl -->
        <path d="M46 118C46 77.1309 79.1309 44 120 44C160.869 44 194 77.1309 194 118H46Z" fill="#F9BD29" />
        <circle cx="94" cy="87" r="7.5" fill="#EA7824" />
        <circle cx="120" cy="96" r="5" fill="#EA7824" />
        <circle cx="146" cy="87" r="7.5" fill="#EA7824" />
        <circle cx="106" cy="107" r="6" fill="#EA7824" />
        <circle cx="134" cy="107" r="6" fill="#EA7824" />
        <path d="M120 27C120 27 104 40 104 53C104 62.5 111.163 69 120 69C128.837 69 136 62.5 136 53C136 40 120 27 120 27Z" fill="#0B6F38" />
        <path d="M120 27C128.837 36 136 44 136 53C136 62.5 128.837 69 120 69V27Z" fill="#075229" />
        <path d="M37 124H203C203 167.63 165.839 203 120 203C74.1604 203 37 167.63 37 124Z" fill="#EA7824" />
        <rect x="30" y="116" width="180" height="12" rx="6" fill="#DC6817" />
        <rect x="90" y="198" width="60" height="9" rx="4.5" fill="#DC6817" />

        <!-- Floating Orange Camera Badge -->
        <circle cx="195" cy="36" r="26" fill="#F48024" />
        <g stroke="#222222" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M186 32h2.5l1.5-2h10l1.5 2h2.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-18a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 186 32z" />
          <circle cx="195" cy="37.5" r="3" />
        </g>
      </svg>
    `,
  },
  {
    title: "Track steps, water and fasting",
    description:
      "See your whole day in one place: meals, movement, water and fasting.",
    buttonText: "Get started",
    svg: `
      <svg class="slide-svg" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Background Track Ring -->
        <circle cx="110" cy="110" r="82" stroke="#E5DEC9" stroke-width="14" />

        <!-- Green Progress Arc (~65% around, rotated to start at 12 o'clock) -->
        <circle
          cx="110"
          cy="110"
          r="82"
          stroke="#39A84F"
          stroke-width="14"
          stroke-linecap="round"
          stroke-dasharray="515.2"
          stroke-dashoffset="180"
          transform="rotate(-90 110 110)"
        />

        <!-- Step Counter Text -->
        <text
          x="110"
          y="108"
          text-anchor="middle"
          fill="#2D2D2B"
          font-family="DM Sans, sans-serif"
          font-size="34"
          font-weight="800"
          letter-spacing="-0.03em"
        >
          6,420
        </text>
        <text
          x="110"
          y="131"
          text-anchor="middle"
          fill="#6E6C65"
          font-family="DM Sans, sans-serif"
          font-size="14"
          font-weight="500"
        >
          steps
        </text>
      </svg>
    `,
  },
];

let currentSlide = 0;

const illustrationContainer = document.getElementById("illustrationContainer");
const slideTitle = document.getElementById("slideTitle");
const slideDesc = document.getElementById("slideDesc");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const dots = document.querySelectorAll(".dot");

function renderSlide(index) {
  const slide = slides[index];
  illustrationContainer.innerHTML = slide.svg;
  slideTitle.textContent = slide.title;
  slideDesc.textContent = slide.description;
  nextBtn.textContent = slide.buttonText;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

nextBtn.addEventListener("click", () => {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    renderSlide(currentSlide);
  } else {
    // Final "Get started" action (loops back to start for demo purposes)
    currentSlide = 0;
    renderSlide(currentSlide);
  }
});

// Clicking Skip jumps straight to the final slide
skipBtn.addEventListener("click", () => {
  currentSlide = slides.length - 1;
  renderSlide(currentSlide);
});

// Clicking any pagination dot jumps to that slide
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentSlide = Number(dot.dataset.index);
    renderSlide(currentSlide);
  });
});

// Render the first slide on load
renderSlide(currentSlide);