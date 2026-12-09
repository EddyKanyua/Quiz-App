const questions = [
  { q: "Which keyword declares a variable that can't be reassigned?", options: ["var", "let", "const", "static"], answer: 2 },
  { q: "What does typeof null return?", options: ['"null"', '"object"', '"undefined"', '"number"'], answer: 1 },
  { q: "Which array method adds an item to the end?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
  { q: "What does === check?", options: ["Value only", "Type only", "Value and type", "Reference only"], answer: 2 },
  { q: "Which method turns a JSON string into an object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"], answer: 1 },
  { q: "What does Array.map() return?", options: ["A single value", "The original array", "A new array", "undefined"], answer: 2 },
  { q: "Which one is NOT a JavaScript data type?", options: ["Symbol", "Boolean", "Float", "BigInt"], answer: 2 },
  { q: "What does 'use strict' do?", options: ["Speeds up code", "Enables stricter error checking", "Imports modules", "Minifies code"], answer: 1 },
  { q: "What is a closure?", options: ["A loop that ends", "A function remembering its outer variables", "A closed file", "A private class"], answer: 1 },
  { q: "Which keyword pauses an async function until a promise settles?", options: ["pause", "yield", "wait", "await"], answer: 3 },
];
 
const TIME_LIMIT = 15;
const POINTS = 10;


const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const progressText = document.getElementById("progressText");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const barFill = document.getElementById("barFill");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next");
const restartBtn = document.getElementById("restart");
const finalScoreEl = document.getElementById("finalScore");
const messageEl = document.getElementById("message");

let index = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;
let answered = false;

function startQuiz() {
    index = 0 ;
    score = 0 ;
    resultSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    answered = false;
    nextBtn.classList.add('hidden');
    const current = questions[index];

    progressText.textContent = `Question ${index + 1} of ${questions.length}`;
    scoreEl.textContent = `Score ${score}`;
    barFill.style.width = `${(index / question.length) * 100}%`;
    questionEl.textContent = current.q;

    optionsEl.innerHTML = '';
    current.options.forEach((text, i) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.innerHTML = `<span class='letter'>${'ABCD'[i]}</span><span></span>`;
        btn.lastChild.textContent = text;
        btn.addEventListener('click', () => selectAnswer(i));
        optionsEl.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timerId);
    timeLeft = TIME_LIMIT;
    drawTimer();

    timerId = setInterval(() => {
        timeLeft--;
        drawTimer();
        if(timeLeft <= 0) selectAnswer(-1);
    }, 1000);
}

function drawTimer() {
    const m = Math.floor(timeLeft / 60);
    const s = String(timeLeft % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
    timerEl.classList.toggle('low', timeLeft <= 5);
}

function selectAnswer(chosen) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);

    const correct = questions[index].answer;
    if (chosen === correct) {
        score += POINTS;
        scoreEl.textContent = `Score ${score}`;
    }

    [...optionsEl.children].forEach((btn, i) => {
        if (i === correct) btn.classList.add('correct');
        else if(i === chosen) btn.classList.add('wrong');
        btn.disabled = true;
    });

    nextBtn.textContent = index === questions.length - 1 ? 'See results' : 'Next';
    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    index++;
    if(index < questions.length) showQuestion();
    else showResult();
});

function showResult() {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    const total = questions.length * POINTS;
    finalScoreEl.textContent = `${score} / ${total}`;

    const pct = score / total;
    messageEl.textContent = 
        pct === 1 ? 'Perfect Score!':
        pct >= 0.7 ? 'Great job!' :
        pct >= 0.4 ? 'Not bad, keep practicing.':
                     'Keep learning ,you will get there'; 
}

restartBtn.addEventListener('click', startQuiz);

const themeBtn = document.getElementById('theme-toggle');
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', theme);
}
const saved = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(saved || (systemDark ? 'dark': 'light'));
themeBtn.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

startQuiz();