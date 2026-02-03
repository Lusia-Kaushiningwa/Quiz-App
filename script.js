// ------------------------------
// QUESTIONS ARRAY
// ------------------------------
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Mark Language"
    ],
    correct: 1
  },
  {
    question: "Which CSS property changes text color?",
    answers: ["font-color", "text-color", "color", "background-color"],
    correct: 2
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answers: ["var", "let", "const", "define"],
    correct: 2
  }
];

// ------------------------------
// VARIABLES
// ------------------------------
let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;
let userAnswers = []; // store user answers

// ------------------------------
// SELECT ELEMENTS
// ------------------------------
const quizContainer = document.querySelector(".quiz-container");
const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll(".answer-btn");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

// ------------------------------
// LOAD QUESTION
// ------------------------------
function loadQuestion() {
  resetTimer();

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  progressEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  buttons.forEach((btn, index) => {
    btn.textContent = q.answers[index];
    btn.disabled = false;
    btn.style.backgroundColor = "";
    btn.onclick = () => selectAnswer(index);
  });

  startTimer();
}

// ------------------------------
// SELECT ANSWER
// ------------------------------
function selectAnswer(index) {
  userAnswers.push(index);

  if (index === questions[currentQuestion].correct) {
    score++;
  }

  nextQuestion();
}

// ------------------------------
// TIMER
// ------------------------------
function startTimer() {
  timeLeft = 10;
  timerEl.textContent = `Time: ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}`;

    if (timeLeft === 0) {
      userAnswers.push(null); // no answer selected
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
}

// ------------------------------
// NEXT QUESTION
// ------------------------------
function nextQuestion() {
  resetTimer();
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// ------------------------------
// SHOW RESULTS (WITH QUESTIONS)
// ------------------------------
function showResults() {
  let resultHTML = `
    <h2>Quiz Completed 🎉</h2>
    <p><strong>Your Score:</strong> ${score} / ${questions.length}</p>
    <hr>
  `;

  questions.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    const correctAnswer = q.correct;

    resultHTML += `
      <div>
        <p><strong>Q${i + 1}: ${q.question}</strong></p>
        <p>Your Answer: 
          <span style="color:${userAnswer === correctAnswer ? 'green' : 'red'}">
            ${userAnswer !== null ? q.answers[userAnswer] : "No answer"}
          </span>
        </p>
        <p>Correct Answer: <span style="color:green">${q.answers[correctAnswer]}</span></p>
        <hr>
      </div>
    `;
  });

  quizContainer.innerHTML = resultHTML;
}

// ------------------------------
// EVENT LISTENER
// ------------------------------
nextBtn.addEventListener("click", nextQuestion);

// ------------------------------
// START QUIZ
// ------------------------------
loadQuestion();
