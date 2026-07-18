const quizData = [
  {
    name:"アニス",
    choices: ["指揮官様", "あなた", "指揮官", "先生"],
    answer: 0
  },
  {
    name:"リター",
    choices: ["旦那", "青二才", "師匠", "キャプテン"],
    answer: 1
  },
  {
    name:"マクスウェル",
    choices: ["7号", "コーチ", "ベビー", "君"],
    answer: 2
  },
  {
    name:"ブレッディ",
    choices: ["評価者様", "美味", "グルメ様", "おじさん"],
    answer: 1
  },
  {
    name:"モラン",
    choices: ["ブラザー", "兄貴", "お兄ちゃん", "弟"],
    answer: 3
  },
  {
    name:"ノイズ",
    choices: ["マネージャー", "店長", "お客様", "プロデューサー"],
    answer: 3
  },
  {
    name:"フローラ",
    choices: ["おてんとさま", "ウサギさん", "お花様", "子ネコさん"],
    answer: 2
  },
  {
    name:"グレイブ",
    choices: ["変人類", "主人", "劣等種", "三流"],
    answer: 0
  }
];

const QUESTION_TEXT = "このニケは指揮官を何と呼ぶ？";
const QUIZ_COUNT = 8;

const startBox = document.getElementById("start-box");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const backBtn = document.getElementById("back-btn");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const answerResultEl = document.getElementById("answer-result");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const shareBtn = document.getElementById("share-btn");
const questionNumberEl = document.getElementById("question-number");
const nikkeNameEl = document.getElementById("nikke-name");

let shuffledQuiz = [];
let currentQuiz = 0;
let score = 0;

function startQuiz() {
  shuffledQuiz = [...quizData];
  currentQuiz = 0;
  score = 0;

  startBox.classList.add("hidden");
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");

  loadQuiz();
}

function loadQuiz() {
  const quiz = shuffledQuiz[currentQuiz];
  const originalQuestionIndex = quizData.indexOf(quiz);

  questionNumberEl.textContent =
    `第${currentQuiz + 1}問 / ${QUIZ_COUNT}問`;

  questionEl.textContent = QUESTION_TEXT;
  nikkeNameEl.textContent = `ニケ名：${quiz.name}`;

  answerResultEl.textContent = "";
  choicesEl.innerHTML = "";
  nextBtn.classList.add("hidden");

  const questionImageArea =
    document.getElementById("question-image-area");
  questionImageArea.innerHTML = "";

  const questionImage = document.createElement("img");
  const imageNumber = originalQuestionIndex + 1;

  questionImage.src = `images/${imageNumber}.png`;
  questionImage.alt = quiz.name;
  questionImage.classList.add("question-image");

  questionImageArea.appendChild(questionImage);

  quiz.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");

    button.textContent = choice;
    button.classList.add("choice-btn");

    button.addEventListener("click", () => {
      selectAnswer(button, choiceIndex, quiz.answer);
    });

    choicesEl.appendChild(button);
  });
}

function selectAnswer(button, selected, correct) {
  const buttons = document.querySelectorAll(".choice-btn");
  buttons.forEach((choiceButton) => {
    choiceButton.disabled = true;
  });

  if (selected === correct) {
    button.classList.add("correct");
    answerResultEl.textContent = "正解！";
    score++;
  } else {
    button.classList.add("wrong");
    buttons[correct].classList.add("correct");
    answerResultEl.textContent = "不正解…";
  }

  nextBtn.classList.remove("hidden");
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  scoreEl.textContent = `${QUIZ_COUNT}問中 ${score}問正解！`;
}

function restartQuiz() {
  startBox.classList.remove("hidden");
  quizBox.classList.add("hidden");
  resultBox.classList.add("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuiz++;

  if (currentQuiz < shuffledQuiz.length) {
    loadQuiz();
  } else {
    showResult();
  }
});

shareBtn.addEventListener("click", () => {
  const text = encodeURIComponent(
    `#ニケの指揮官呼ばれ方クイズ で${QUIZ_COUNT}問中${score}問正解しました！\nあなたも挑戦！`
  );
  const url = encodeURIComponent(window.location.href);

  window.open(
    `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    "_blank",
    "noopener,noreferrer"
  );
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);
backBtn.addEventListener("click", restartQuiz);
