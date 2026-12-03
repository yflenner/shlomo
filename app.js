const QUESTIONS = [
  {
    category: "Science",
    question: "What planet in our solar system has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1
  },
  {
    category: "Tech",
    question: "What does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transmission Text Process",
      "Hyperlink Tracking Terminal Protocol",
      "Host Transfer Transport Path"
    ],
    answer: 0
  },
  {
    category: "Geography",
    question: "Which river is the longest in South America?",
    options: ["Orinoco", "Parana", "Amazon", "Sao Francisco"],
    answer: 2
  },
  {
    category: "History",
    question: "In which year did the Apollo 11 mission first land humans on the Moon?",
    options: ["1965", "1969", "1971", "1973"],
    answer: 1
  },
  {
    category: "Science",
    question: "What is the chemical symbol for gold?",
    options: ["Gd", "Ag", "Au", "Go"],
    answer: 2
  },
  {
    category: "Tech",
    question: "Which data structure operates on a Last-In, First-Out (LIFO) principle?",
    options: ["Queue", "Stack", "Linked List", "Hash Table"],
    answer: 1
  },
  {
    category: "Geography",
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: 2
  },
  {
    category: "History",
    question: "Which ancient civilization built Machu Picchu?",
    options: ["Aztec", "Maya", "Inca", "Olmec"],
    answer: 2
  },
  {
    category: "Science",
    question: "What gas do plants primarily absorb from the atmosphere for photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2
  },
  {
    category: "Geography",
    question: "Which is the smallest country in the world by land area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answer: 2
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");
const categoryBadge = document.getElementById("category-badge");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackRow = document.getElementById("feedback-row");
const feedbackText = document.getElementById("feedback-text");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}

function startGame() {
  shuffledQuestions = shuffle(QUESTIONS);
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const current = shuffledQuestions[currentIndex];
  const total = shuffledQuestions.length;

  questionCounter.textContent = `Question ${currentIndex + 1} / ${total}`;
  scoreDisplay.textContent = `Score: ${score}`;
  progressBar.style.width = `${(currentIndex / total) * 100}%`;
  categoryBadge.textContent = current.category;
  questionText.textContent = current.question;

  feedbackRow.classList.add("hidden");
  feedbackText.textContent = "";
  feedbackText.className = "feedback-text";

  optionsContainer.innerHTML = "";
  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    optionsContainer.appendChild(btn);
  });

  nextBtn.textContent = currentIndex === total - 1 ? "See Results" : "Next Question";
}

function handleAnswer(selectedIndex, selectedBtn) {
  const current = shuffledQuestions[currentIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;
  });

  if (selectedIndex === current.answer) {
    score++;
    selectedBtn.classList.add("correct");
    feedbackText.textContent = "Correct!";
    feedbackText.classList.add("correct");
  } else {
    selectedBtn.classList.add("wrong");
    buttons[current.answer].classList.add("correct");
    feedbackText.textContent = `Wrong — "${current.options[current.answer]}" is correct.`;
    feedbackText.classList.add("wrong");
  }

  scoreDisplay.textContent = `Score: ${score}`;
  progressBar.style.width = `${((currentIndex + 1) / shuffledQuestions.length) * 100}%`;
  feedbackRow.classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < shuffledQuestions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const total = shuffledQuestions.length;
  const pct = Math.round((score / total) * 100);
  finalScore.textContent = `${score} / ${total} (${pct}%)`;

  if (pct >= 80) {
    resultMessage.textContent = "Impressive! You really know your stuff.";
  } else if (pct >= 50) {
    resultMessage.textContent = "Solid effort! Play again to beat your score.";
  } else {
    resultMessage.textContent = "Good warm-up! Give it another shot.";
  }

  showScreen(resultScreen);
}

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startGame);
