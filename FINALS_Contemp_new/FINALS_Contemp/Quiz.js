// QUIZ QUESTIONS

const questions = [

    {
        question: "What is globalization?",
        answers: [
            "The separation of countries",
            "The connection of countries through trade, culture, and technology",
            "The development of one country only",
            "The reduction of international communication"
        ],
        correct: 1
    },

    {
        question: "Which of the following helps connect people around the world?",
        answers: [
            "Internet",
            "Isolation",
            "Limited transportation",
            "Communication barriers"
        ],
        correct: 0
    },

    {
        question: "What was the Silk Road known for?",
        answers: [
            "Building factories",
            "Creating computers",
            "Connecting regions through trade",
            "Establishing modern governments"
        ],
        correct: 2
    },

    {
        question: "During which period did exploration and sea travel expand global trade?",
        answers: [
            "Industrial Revolution",
            "Age of Exploration",
            "Digital Age",
            "Ancient Greece"
        ],
        correct: 1
    },

    {
        question: "What major development happened during the Industrial Revolution?",
        answers: [
            "The invention of social media",
            "The disappearance of international trade",
            "The end of transportation",
            "The growth of factories and machines"
        ],
        correct: 3
    },

    {
        question: "Which is an example of economic globalization?",
        answers: [
            "Countries trading products with one another",
            "People avoiding foreign products",
            "Countries stopping all imports",
            "Communities avoiding businesses"
        ],
        correct: 0
    },

    {
        question: "What does cultural exchange allow people to do?",
        answers: [
            "Avoid other traditions",
            "Experience different cultures and traditions",
            "Stop learning other languages",
            "Remove cultural differences"
        ],
        correct: 1
    },

    {
        question: "Which organization was established in 1945 to promote international cooperation and peace?",
        answers: [
            "World Trade Organization",
            "ASEAN",
            "United Nations",
            "European Union"
        ],
        correct: 2
    },

    {
        question: "What is the North-South Divide commonly used to describe?",
        answers: [
            "Differences in climate between regions",
            "The division of countries by language",
            "Differences in population size",
            "Economic and development inequalities between regions"
        ],
        correct: 3
    },

    {
        question: "What is Asian Regionalism?",
        answers: [
            "Cooperation among Asian countries",
            "The separation of Asian countries",
            "The end of Asian trade",
            "The removal of cultural traditions"
        ],
        correct: 0
    },

    {
        question: "What is one way religion spreads through globalization?",
        answers: [
            "By preventing communication",
            "Through migration and cultural interaction",
            "By stopping international travel",
            "Through the removal of traditions"
        ],
        correct: 1
    },

    {
        question: "What does migration mean?",
        answers: [
            "The exchange of products",
            "The development of technology",
            "The movement of people from one place to another",
            "The growth of international businesses"
        ],
        correct: 2
    },

    {
        question: "Which of the following is an example of sustainable development?",
        answers: [
            "Using resources without considering the future",
            "Increasing pollution for faster production",
            "Wasting natural resources",
            "Meeting present needs while protecting future generations"
        ],
        correct: 3
    },

    {
        question: "How does the Philippines participate in globalization?",
        answers: [
            "Through overseas employment, trade, and tourism",
            "By avoiding international trade",
            "By stopping cultural exchange",
            "By limiting communication with other countries"
        ],
        correct: 0
    },

    {
        question: "Which is a possible challenge of globalization?",
        answers: [
            "Improved communication",
            "Economic inequality",
            "Cultural exchange",
            "Access to international markets"
        ],
        correct: 1
    }

];


// GET HTML ELEMENTS

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const progressBar = document.getElementById("progress-bar");
const feedback = document.getElementById("feedback");

const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const wrongModal = document.getElementById("wrong-modal");
const closeModal = document.getElementById("close-modal");

closeModal.addEventListener("click", function () {
    wrongModal.style.display = "none";
});


// QUIZ VARIABLES

let currentQuestion = 0;

// Stores the selected answer for each question.
// -1 means the question has not been answered.
let userAnswers = new Array(questions.length).fill(-1);


// DISPLAY QUESTION

function showQuestion() {

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = question.question;

    // Update progress bar
    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = progress + "%";

    // Update score display
    scoreDisplay.textContent =
        "Answered: " +
        userAnswers.filter(answer => answer !== -1).length +
        " / " + questions.length;

    // Clear previous answers
    answerButtons.innerHTML = "";
    feedback.textContent = "";
    feedback.className = "";

    // Create answer buttons
    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.classList.add("answer-btn");

        // Restore previously selected answer
        if (userAnswers[currentQuestion] === index) {

            button.classList.add("selected");

            if (index === question.correct) {
                feedback.textContent = "Correct! Well done.";
                feedback.classList.add("correct-feedback");
            } else {
                feedback.textContent = "Incorrect. Try another answer.";
                feedback.classList.add("wrong-feedback");
            }

        }

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);

    });

    // Previous button
    previousButton.disabled = currentQuestion === 0;

    // Change Next to Finish on the last question
    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Finish Quiz";
    } else {
        nextButton.textContent = "Next";
    }

    // Only allow moving forward after answering
    nextButton.disabled = userAnswers[currentQuestion] === -1;

}


// SELECT ANSWER

function selectAnswer(index) {
    const correctAnswer = questions[currentQuestion].correct;

    if (index !== correctAnswer) {
        wrongModal.style.display = "flex";
        return;
    }

    // Only save the answer if it is correct
    userAnswers[currentQuestion] = index;

    showQuestion();
}


// NEXT BUTTON

nextButton.addEventListener("click", function () {

    if (userAnswers[currentQuestion] === -1) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();

    } else {

        showResults();

    }

});


// PREVIOUS BUTTON

previousButton.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;
        showQuestion();

    }

});


// SHOW FINAL RESULTS

function showResults() {

    let score = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.correct) {
            score++;
        }

    });

    quizBox.style.display = "none";
    resultBox.style.display = "block";

    finalScore.textContent =
        score + " / " + questions.length;

    // Result message
    if (score >= 13) {

        resultMessage.textContent =
            "Excellent! You have a strong understanding of globalization.";

    } else if (score >= 10) {

        resultMessage.textContent =
            "Great job! You understand most of the topics.";

    } else if (score >= 7) {

        resultMessage.textContent =
            "Good effort! Keep reviewing the topics.";

    } else {

        resultMessage.textContent =
            "Keep learning! Review the website and try again.";

    }

}


// RESTART QUIZ

restartButton.addEventListener("click", function () {

    currentQuestion = 0;

    userAnswers = new Array(questions.length).fill(-1);

    quizBox.style.display = "block";
    resultBox.style.display = "none";

    showQuestion();

});


// START QUIZ

showQuestion();