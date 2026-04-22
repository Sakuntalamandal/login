// Data structure as per Section 5 of PRD
const questions = [
    { id: 1, question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
    { id: 2, question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: "Paris" },
    { id: 3, question: "Which language runs in the browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" }
];

let currentSession = { loggedInUser: null, score: 0 };
let currentQuestionIndex = 0;
let timer;
let timeLeft = 15;

// --- Authentication Logic ---
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    currentSession.loggedInUser = user;
    localStorage.setItem('currentUser', user); // Persistence
    showDashboard();
});

function showDashboard() {
    hideAll();
    document.getElementById('dashboard-section').classList.remove('hidden');
    document.getElementById('user-display').innerText = currentSession.loggedInUser;
}

// --- Quiz Logic ---
function startQuiz(category) {
    hideAll();
    currentQuestionIndex = 0;
    currentSession.score = 0;
    document.getElementById('quiz-section').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        return showResults();
    }

    const q = questions[currentQuestionIndex];
    document.getElementById('question-text').innerText = q.question;
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option-btn';
        btn.onclick = () => handleAnswer(opt);
        container.appendChild(btn);
    });

    updateProgress();
    startTimer();
}

function handleAnswer(selected) {
    clearInterval(timer);
    if (selected === questions[currentQuestionIndex].answer) {
        currentSession.score++;
    }
    currentQuestionIndex++;
    loadQuestion();
}

// --- Timer & UI Helpers ---
function startTimer() {
    timeLeft = 15;
    document.getElementById('timer').innerText = `Time: ${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = `Time: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleAnswer(null); // Timeout counts as wrong
        }
    }, 1000);
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function showResults() {
    hideAll();
    document.getElementById('result-section').classList.remove('hidden');
    document.getElementById('final-score').innerText = currentSession.score;
    document.getElementById('total-questions').innerText = questions.length;
}

function hideAll() {
    ['auth-section', 'dashboard-section', 'quiz-section', 'result-section'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
}

document.getElementById('logout-btn').onclick = () => location.reload();