const questions = [
    {
        question: "HTML stands for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Marketing Language",
            "Hyper Text Markup Language",
            "Hyper Text Markup Leveler"
        ],
        correct: 2
    },
    {
        question: "Which CSS property controls text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        correct: 2
    },
    {
        question: "Inside which HTML tag do we put JavaScript?",
        options: ["<script>", "<javascript>", "<js>", "<code>"],
        correct: 0
    },
    {
        question: "Which company created JavaScript?",
        options: ["Apple", "Netscape", "Google", "Microsoft"],
        correct: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "/* */", "<!-- -->", "##"],
        correct: 0
    }
];


let currentQuestion = 0;
let score = 0;
let timeLeft = 59;
let timer;
let selectedOption = -1;

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            endQuiz();
        }
    }, 1000);
}

function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option;
        button.onclick = () => selectOption(index);
        optionsContainer.appendChild(button);
    });
    
    selectedOption = -1;
}

function selectOption(index) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    selectedOption = index;
}

function nextQuestion() {
    if (selectedOption === -1) return;
    
    if (selectedOption === questions[currentQuestion].correct) {
        score++;
        document.getElementById('score').textContent = score;
    }
    
    currentQuestion++;
    
    if (currentQuestion >= questions.length) {
        endQuiz();
    } else {
        displayQuestion();
    }
}

function endQuiz() {
    clearInterval(timer);
    document.querySelector('.quiz-container').classList.add('hidden');
    document.getElementById('result-container').classList.remove('hidden');
    document.getElementById('final-score').textContent = score + '/' + questions.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    timeLeft = 59;
    selectedOption = -1;
    
    document.getElementById('score').textContent = '0';
    document.getElementById('timer').textContent = '59';
    document.querySelector('.quiz-container').classList.remove('hidden');
    document.getElementById('result-container').classList.add('hidden');
    
    displayQuestion();
    startTimer();
}

// Initialize quiz
displayQuestion();
startTimer();