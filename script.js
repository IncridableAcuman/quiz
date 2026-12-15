// ==========================================
// SAVOLLAR — Objects va Arrays
// Har bir savol — bitta Object
// options — Array, correctAnswer — to'g'ri javob indeksi (0 dan boshlanadi)
// ==========================================
const questions = [
  {
    question: "JavaScript faylini HTML ga qaysi teg orqali ulaymiz?",
    options: ["<js>", "<script>", "<link>", "<javascript>"],
    correctAnswer: 1,
  },
  {
    question: "HTML da eng katta sarlavha tegi qaysi?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    correctAnswer: 2,
  },
  {
    question: "CSS da matn rangini qaysi xususiyat o'zgartiradi?",
    options: ["font-color", "text-color", "color", "background"],
    correctAnswer: 2,
  },
  {
    question: "Array (massiv) JavaScript da qanday yoziladi?",
    options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"],
    correctAnswer: 1,
  },
  {
    question: "O'zbekistonning poytaxti qaysi shahar?",
    options: ["Samarqand", "Buxoro", "Toshkent", "Andijon"],
    correctAnswer: 2,
  },
  {
    question: "JavaScript da o'zgaruvchini qaysi kalit so'z bilan e'lon qilamiz?",
    options: ["var / let / const", "int", "string", "float"],
    correctAnswer: 0,
  },
  {
    question: "Object (obyekt) ning xususiyatiga qanday murojaat qilamiz?",
    options: ["obj->name", "obj.name", "obj:name", "obj#name"],
    correctAnswer: 1,
  },
  {
    question: "Suvning kimyoviy formulasi qaysi?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    correctAnswer: 2,
  },
  {
    question: "Quyosh sistemasidagi eng katta sayyora qaysi?",
    options: ["Yer", "Yupiter", "Saturn", "Mars"],
    correctAnswer: 1,
  },
  {
    question: "CSS da elementni markazga joylashtirish uchun flex da qaysi ishlatiladi?",
    options: ["align: center", "justify-content: center", "position: middle", "float: center"],
    correctAnswer: 1,
  },
];

// ==========================================
// HOLAT (State) — o'zgaruvchilar
// ==========================================
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// ==========================================
// DOM elementlar
// ==========================================
const startScreen   = document.getElementById("start-screen");
const quizScreen    = document.getElementById("quiz-screen");
const resultScreen  = document.getElementById("result-screen");

const questionText    = document.getElementById("question-text");
const optionsBox      = document.getElementById("options");
const feedbackEl      = document.getElementById("feedback");
const questionCounter = document.getElementById("question-counter");
const scoreDisplay    = document.getElementById("score-display");
const progressFill    = document.getElementById("progress-fill");
const nextBtn         = document.getElementById("next-btn");

// ==========================================
// FUNKSIYALAR
// ==========================================

// Quizni boshlash / qayta boshlash
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answered = false;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

// Joriy savolni ekranga chiqarish
function showQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.classList.add("hidden");
  optionsBox.innerHTML = "";

  const current = questions[currentQuestionIndex];

  questionText.textContent = current.question;
  questionCounter.textContent = `Savol ${currentQuestionIndex + 1} / ${questions.length}`;
  scoreDisplay.textContent = `⭐ Ball: ${score}`;

  // Progress bar: (index / total) * 100
  const percent = (currentQuestionIndex / questions.length) * 100;
  progressFill.style.width = percent + "%";

  // Har bir variant uchun tugma yaratish (Array loop orqali)
  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + index)}. ${option}`; // A, B, C, D
    btn.addEventListener("click", () => selectAnswer(index, btn));
    optionsBox.appendChild(btn);
  });
}

// Javob tanlanganda — tekshirish va ball hisoblash
function selectAnswer(selectedIndex, selectedBtn) {
  if (answered) return; // bir marta javob beriladi
  answered = true;

  const current = questions[currentQuestionIndex];
  const buttons = optionsBox.children;

  // Barcha tugmalarni bloklash
  for (let btn of buttons) btn.disabled = true;

  // To'g'ri javobni yashil qilish
  buttons[current.correctAnswer].classList.add("correct");

  if (selectedIndex === current.correctAnswer) {
    score++; // Ball hisoblash: +1
    feedbackEl.textContent = "🎉 To'g'ri! +1 ball";
    feedbackEl.classList.add("correct-text");
  } else {
    selectedBtn.classList.add("wrong");
    feedbackEl.textContent = `❌ Noto'g'ri! To'g'ri javob: ${current.options[current.correctAnswer]}`;
    feedbackEl.classList.add("wrong-text");
  }

  scoreDisplay.textContent = `⭐ Ball: ${score}`;
  nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? "Natijani ko'rish 🏁" : "Keyingi ➡️";
  nextBtn.classList.remove("hidden");
}

// Keyingi savolga o'tish yoki natijani ko'rsatish
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Yakuniy natijani ko'rsatish
function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressFill.style.width = "100%";

  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  const wrong = total - score;

  document.getElementById("final-score").textContent = `${score} / ${total}`;
  document.getElementById("final-percent").textContent = `${percent}%`;
  document.getElementById("correct-count").textContent = score;
  document.getElementById("wrong-count").textContent = wrong;

  let grade, message, icon;
  if (percent >= 90)      { grade = "5 (A'lo)";     message = "Ajoyib! Siz quiz bo'yicha ustasiz! 🎓"; icon = "🏆"; }
  else if (percent >= 70) { grade = "4 (Yaxshi)";   message = "Yaxshi natija! Yana ozgina qoldi! 👍"; icon = "🥈"; }
  else if (percent >= 50) { grade = "3 (Qoniqarli)"; message = "Yomon emas, lekin mashq qiling! 📚"; icon = "🥉"; }
  else                    { grade = "2 (Qoniqarsiz)"; message = "Tavsiya: materialni qayta o'qing va urining! 💪"; icon = "📖"; }

  document.getElementById("grade").textContent = grade;
  document.getElementById("result-title").textContent = `Ball: ${score} / ${total}`;
  document.getElementById("result-message").textContent = message;
  document.getElementById("result-icon").textContent = icon;
}

// ==========================================
// EVENTLAR (Tugma bosilishi)
// ==========================================
document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
