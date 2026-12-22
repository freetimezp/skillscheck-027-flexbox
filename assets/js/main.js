/* =========================================================
   SKILLS CHECK 027 — FLEXBOX ALIGNMENT
   MAIN JAVASCRIPT
========================================================= */

/* =========================================================
   01. CONFIGURATION
========================================================= */

const CONFIG = {
    testId: "027",
    testTitle: "Flexbox Alignment",
    storageKey: "freetimezp:roadmap:skill-check-results:v1",
    historyLimit: 20,
};

/* =========================================================
   02. QUESTION DATABASE
========================================================= */

const QUESTIONS = [
    {
        id: "027-01",
        category: "Flexbox fundamentals",
        type: "single",
        difficulty: "BASIC",
        question:
            "Which CSS declaration turns an element into a flex container?",
        description:
            "Start with the property that activates the Flexbox layout model.",
        options: [
            { id: "a", text: "position: flex;" },
            { id: "b", text: "display: flex;" },
            { id: "c", text: "flex: container;" },
            { id: "d", text: "layout: flex;" },
        ],
        correct: ["b"],
        explanation:
            "The display: flex declaration creates a flex container. Its direct children become flex items.",
    },
    {
        id: "027-02",
        category: "Main axis",
        type: "single",
        difficulty: "BASIC",
        question: "Which property controls alignment along the main axis?",
        description:
            "Think about the difference between the main axis and the cross axis.",
        options: [
            { id: "a", text: "align-items" },
            { id: "b", text: "align-content" },
            { id: "c", text: "justify-content" },
            { id: "d", text: "align-self" },
        ],
        correct: ["c"],
        explanation:
            "justify-content distributes flex items along the main axis. The direction of that axis depends on flex-direction.",
    },
    {
        id: "027-03",
        category: "Cross axis",
        type: "single",
        difficulty: "BASIC",
        question: "Which property aligns flex items along the cross axis?",
        description:
            "This property is commonly used to vertically center items in a row layout.",
        options: [
            { id: "a", text: "justify-items" },
            { id: "b", text: "align-items" },
            { id: "c", text: "justify-content" },
            { id: "d", text: "flex-wrap" },
        ],
        correct: ["b"],
        explanation:
            "align-items controls the alignment of flex items on the cross axis. In the default row direction, this is the vertical axis.",
    },
    {
        id: "027-04",
        category: "Flex direction",
        type: "single",
        difficulty: "BASIC",
        question: "What is the default value of flex-direction?",
        description:
            "What direction do flex items follow when no direction is specified?",
        options: [
            { id: "a", text: "column" },
            { id: "b", text: "row-reverse" },
            { id: "c", text: "column-reverse" },
            { id: "d", text: "row" },
        ],
        correct: ["d"],
        explanation:
            "The default flex-direction is row. Flex items are placed horizontally, from the main-start to the main-end.",
    },
    {
        id: "027-05",
        category: "Main axis",
        type: "single",
        difficulty: "BASIC",
        question: "Which value centers flex items along the main axis?",
        description:
            "Assume the container uses the default flex-direction: row.",
        options: [
            { id: "a", text: "justify-content: center;" },
            { id: "b", text: "align-items: center;" },
            { id: "c", text: "align-content: center;" },
            { id: "d", text: "flex-direction: center;" },
        ],
        correct: ["a"],
        explanation:
            "justify-content: center places the items together in the center of the main axis.",
    },
    {
        id: "027-06",
        category: "Cross axis",
        type: "single",
        difficulty: "BASIC",
        question:
            "How do you center items on both axes in a row flex container?",
        description: "Choose the two declarations that work together.",
        options: [
            {
                id: "a",
                text: "justify-content: center; and align-items: center;",
            },
            {
                id: "b",
                text: "justify-items: center; and align-content: center;",
            },
            { id: "c", text: "align-items: center; and flex-wrap: center;" },
            { id: "d", text: "align-self: center; and justify-items: center;" },
        ],
        correct: ["a"],
        explanation:
            "Use justify-content: center for the main axis and align-items: center for the cross axis.",
    },
    {
        id: "027-07",
        category: "Justify content",
        type: "single",
        difficulty: "BASIC",
        question:
            "Which justify-content value places the first item at the start and the last item at the end?",
        description: "The remaining space is distributed between the items.",
        options: [
            { id: "a", text: "center" },
            { id: "b", text: "space-around" },
            { id: "c", text: "space-between" },
            { id: "d", text: "space-evenly" },
        ],
        correct: ["c"],
        explanation:
            "space-between places the first item at the main-start and the last item at the main-end, distributing equal space between items.",
    },
    {
        id: "027-08",
        category: "Flex direction",
        type: "single",
        difficulty: "INTERMEDIATE",
        question:
            "What happens to the main axis when flex-direction is set to column?",
        description:
            "Remember that the cross axis always runs perpendicular to the main axis.",
        options: [
            { id: "a", text: "It becomes vertical." },
            { id: "b", text: "It disappears." },
            { id: "c", text: "It remains horizontal." },
            { id: "d", text: "Both axes become vertical." },
        ],
        correct: ["a"],
        explanation:
            "With flex-direction: column, the main axis becomes vertical and the cross axis becomes horizontal.",
    },
    {
        id: "027-09",
        category: "Align items",
        type: "single",
        difficulty: "INTERMEDIATE",
        question:
            "Which align-items value stretches items across the cross axis by default?",
        description:
            "Assume the flex items do not have a fixed size on the cross axis.",
        options: [
            { id: "a", text: "center" },
            { id: "b", text: "stretch" },
            { id: "c", text: "baseline" },
            { id: "d", text: "flex-start" },
        ],
        correct: ["b"],
        explanation:
            "stretch is the default value of align-items. Items stretch to fill the available cross-axis space when their cross size is auto.",
    },
    {
        id: "027-10",
        category: "Individual alignment",
        type: "single",
        difficulty: "INTERMEDIATE",
        question:
            "Which property lets one flex item use a different cross-axis alignment?",
        description:
            "You want to move only one item without changing the alignment of its siblings.",
        options: [
            { id: "a", text: "justify-self" },
            { id: "b", text: "align-content" },
            { id: "c", text: "align-self" },
            { id: "d", text: "justify-content" },
        ],
        correct: ["c"],
        explanation:
            "align-self overrides the container's align-items value for an individual flex item.",
    },
    {
        id: "027-11",
        category: "Main axis",
        type: "multiple",
        difficulty: "INTERMEDIATE",
        question: "Which values are valid for justify-content?",
        description: "Select all valid alignment values from the list.",
        options: [
            { id: "a", text: "flex-start" },
            { id: "b", text: "space-between" },
            { id: "c", text: "center" },
            { id: "d", text: "stretch-items" },
        ],
        correct: ["a", "b", "c"],
        explanation:
            "flex-start, space-between, and center are valid justify-content values. stretch-items is not a valid value.",
    },
    {
        id: "027-12",
        category: "Flex direction",
        type: "multiple",
        difficulty: "INTERMEDIATE",
        question: "Which declarations make the main axis vertical?",
        description:
            "Select every flex-direction value that creates a vertical main axis.",
        options: [
            { id: "a", text: "row" },
            { id: "b", text: "column" },
            { id: "c", text: "column-reverse" },
            { id: "d", text: "row-reverse" },
        ],
        correct: ["b", "c"],
        explanation:
            "Both column and column-reverse create a vertical main axis. The reverse value changes the direction, not the axis orientation.",
    },
    {
        id: "027-13",
        category: "Flex wrapping",
        type: "single",
        difficulty: "INTERMEDIATE",
        question:
            "Which property allows flex items to move onto multiple lines?",
        description: "Useful when items cannot fit on a single row.",
        options: [
            { id: "a", text: "flex-flow" },
            { id: "b", text: "flex-wrap" },
            { id: "c", text: "align-items" },
            { id: "d", text: "flex-shrink" },
        ],
        correct: ["b"],
        explanation:
            "flex-wrap controls whether flex items stay on one line or wrap onto multiple lines.",
    },
    {
        id: "027-14",
        category: "Wrapping and alignment",
        type: "single",
        difficulty: "ADVANCED",
        question:
            "Which property aligns multiple flex lines along the cross axis?",
        description:
            "This property becomes useful when a flex container has multiple lines.",
        options: [
            { id: "a", text: "align-content" },
            { id: "b", text: "align-self" },
            { id: "c", text: "justify-items" },
            { id: "d", text: "flex-grow" },
        ],
        correct: ["a"],
        explanation:
            "align-content controls the distribution of multiple flex lines along the cross axis. It requires a multi-line flex container.",
    },
    {
        id: "027-15",
        category: "Spacing",
        type: "multiple",
        difficulty: "INTERMEDIATE",
        question: "Which declarations can distribute space between flex items?",
        description:
            "Select all valid approaches to creating spacing in a flex layout.",
        options: [
            { id: "a", text: "gap: 20px;" },
            { id: "b", text: "justify-content: space-between;" },
            { id: "c", text: "justify-content: space-evenly;" },
            { id: "d", text: "align-items: space-between;" },
        ],
        correct: ["a", "b", "c"],
        explanation:
            "gap creates consistent spacing between items. space-between and space-evenly distribute available main-axis space. align-items does not accept space-between.",
    },
    {
        id: "027-16",
        category: "Real layouts",
        type: "single",
        difficulty: "ADVANCED",
        question:
            "You need a navigation bar with items on the left and a button on the right. Which value is the best starting point?",
        description:
            "Assume all elements are direct children of a row flex container.",
        options: [
            { id: "a", text: "justify-content: center;" },
            { id: "b", text: "justify-content: space-between;" },
            { id: "c", text: "align-items: flex-start;" },
            { id: "d", text: "flex-direction: column;" },
        ],
        correct: ["b"],
        explanation:
            "space-between places the first child at the start and the last child at the end of the main axis.",
    },
    {
        id: "027-17",
        category: "Real layouts",
        type: "multiple",
        difficulty: "ADVANCED",
        question:
            "Which declarations can center a child both horizontally and vertically inside a fixed-size flex container?",
        description: "Assume the container uses flex-direction: row.",
        options: [
            { id: "a", text: "display: flex;" },
            { id: "b", text: "justify-content: center;" },
            { id: "c", text: "align-items: center;" },
            { id: "d", text: "flex-wrap: center;" },
        ],
        correct: ["a", "b", "c"],
        explanation:
            "The container needs display: flex. Then justify-content: center aligns on the horizontal main axis and align-items: center aligns on the vertical cross axis.",
    },
    {
        id: "027-18",
        category: "Flex direction",
        type: "single",
        difficulty: "ADVANCED",
        question:
            "A container uses flex-direction: column. Which property centers its children horizontally?",
        description: "The main axis is vertical in this layout.",
        options: [
            { id: "a", text: "justify-content: center;" },
            { id: "b", text: "align-items: center;" },
            { id: "c", text: "align-content: stretch;" },
            { id: "d", text: "flex-direction: row;" },
        ],
        correct: ["b"],
        explanation:
            "With column direction, the cross axis is horizontal. align-items: center therefore centers the items horizontally.",
    },
    {
        id: "027-19",
        category: "Flex alignment",
        type: "multiple",
        difficulty: "ADVANCED",
        question: "Which statements about Flexbox alignment are correct?",
        description:
            "Select all statements that accurately describe the Flexbox axes and alignment properties.",
        options: [
            { id: "a", text: "The main axis depends on flex-direction." },
            {
                id: "b",
                text: "The cross axis is perpendicular to the main axis.",
            },
            { id: "c", text: "justify-content aligns items on the main axis." },
            {
                id: "d",
                text: "align-items always controls horizontal alignment.",
            },
        ],
        correct: ["a", "b", "c"],
        explanation:
            "The main axis depends on flex-direction, and the cross axis is perpendicular to it. justify-content controls the main axis. align-items controls the cross axis, which is not always horizontal.",
    },
    {
        id: "027-20",
        category: "Real layouts",
        type: "single",
        difficulty: "ADVANCED",
        question:
            "You want a card's content centered horizontally and vertically, with the elements stacked vertically. Which setup is correct?",
        description: "Choose the complete Flexbox configuration.",
        options: [
            {
                id: "a",
                text: "display: flex; flex-direction: column; justify-content: center; align-items: center;",
            },
            {
                id: "b",
                text: "display: flex; flex-direction: row; justify-content: flex-start; align-items: flex-start;",
            },
            {
                id: "c",
                text: "display: block; justify-content: center; align-items: center;",
            },
            {
                id: "d",
                text: "display: flex; flex-direction: column; justify-content: flex-start; align-items: flex-start;",
            },
        ],
        correct: ["a"],
        explanation:
            "column stacks the content vertically. justify-content: center centers it on the vertical main axis, while align-items: center centers it on the horizontal cross axis.",
    },
];

/* =========================================================
   03. DOM ELEMENTS
========================================================= */

const elements = {
    sidebar: document.querySelector("#sidebar"),
    menuToggle: document.querySelector("#menuToggle"),
    sidebarOverlay: document.querySelector("#sidebarOverlay"),

    questionNumber: document.querySelector("#questionNumber"),
    progressFill: document.querySelector("#progressFill"),
    progressText: document.querySelector("#progressText"),
    answeredCount: document.querySelector("#answeredCount"),

    questionType: document.querySelector("#questionType"),
    questionDifficulty: document.querySelector("#questionDifficulty"),
    questionText: document.querySelector("#questionText"),
    questionHint: document.querySelector("#questionHint"),
    questionOptions: document.querySelector("#questionOptions"),

    answerFeedback: document.querySelector("#answerFeedback"),
    feedbackTitle: document.querySelector("#feedbackTitle"),
    feedbackText: document.querySelector("#feedbackText"),

    skipQuestion: document.querySelector("#skipQuestion"),
    checkAnswer: document.querySelector("#checkAnswer"),
    nextQuestion: document.querySelector("#nextQuestion"),

    questionMap: document.querySelector("#questionMap"),
    mapCount: document.querySelector("#mapCount"),
    currentScore: document.querySelector("#currentScore"),

    restartQuiz: document.querySelector("#restartQuiz"),

    resultsSection: document.querySelector("#resultsSection"),
    resultTitle: document.querySelector("#resultTitle"),
    resultMessage: document.querySelector("#resultMessage"),
    finalScore: document.querySelector("#finalScore"),
    correctAnswers: document.querySelector("#correctAnswers"),
    incorrectAnswers: document.querySelector("#incorrectAnswers"),
    totalAnswered: document.querySelector("#totalAnswered"),

    reviewAnswers: document.querySelector("#reviewAnswers"),
    reviewSection: document.querySelector("#reviewSection"),
    reviewCount: document.querySelector("#reviewCount"),
    reviewList: document.querySelector("#reviewList"),
    reviewRestart: document.querySelector("#reviewRestart"),
    tryAgain: document.querySelector("#tryAgain"),

    historyAttempts: document.querySelector("#historyAttempts"),
    historyBest: document.querySelector("#historyBest"),
    historyAverage: document.querySelector("#historyAverage"),
    historyList: document.querySelector("#historyList"),
    historyEmpty: document.querySelector("#historyEmpty"),
    clearHistory: document.querySelector("#clearHistory"),
};

/* =========================================================
   04. QUIZ STATE
========================================================= */

let questions = [];
let currentIndex = 0;
let score = 0;
let isCompleted = false;
let isSaved = false;

let selectedAnswers = new Set();

/*
    Each question receives a runtime status:

    pending  — not checked or skipped
    correct  — checked and correct
    incorrect — checked and incorrect
    skipped  — skipped by the user
*/

let questionStates = new Map();

/* =========================================================
   05. HELPERS
========================================================= */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function formatNumber(number) {
    return String(number).padStart(2, "0");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return characters[character];
    });
}

function getCurrentQuestion() {
    return questions[currentIndex];
}

function getQuestionState(questionId) {
    return questionStates.get(questionId);
}

function getResolvedCount() {
    return [...questionStates.values()].filter(
        (state) => state.status !== "pending",
    ).length;
}

function getCorrectCount() {
    return [...questionStates.values()].filter(
        (state) => state.status === "correct",
    ).length;
}

function getIncorrectCount() {
    return [...questionStates.values()].filter(
        (state) => state.status === "incorrect",
    ).length;
}

function getPercentage() {
    return Math.round((score / QUESTIONS.length) * 100);
}

/* =========================================================
   06. INITIALIZE QUESTIONS
========================================================= */

function createQuestionSet() {
    questions = shuffleArray(QUESTIONS).map((question) => ({
        ...question,
        options: shuffleArray(question.options),
    }));
}

/* =========================================================
   07. INITIALIZE QUIZ STATE
========================================================= */

function initializeQuestionStates() {
    questionStates.clear();

    questions.forEach((question) => {
        questionStates.set(question.id, {
            status: "pending",
            selected: [],
            correct: false,
        });
    });
}

/* =========================================================
   08. RENDER QUESTION
========================================================= */

function renderQuestion() {
    if (!questions.length) return;

    const question = getCurrentQuestion();
    const state = getQuestionState(question.id);

    selectedAnswers = new Set(state.selected);

    elements.questionNumber.textContent = formatNumber(currentIndex + 1);

    elements.questionType.textContent =
        question.type === "multiple" ? "MULTIPLE ANSWERS" : "SINGLE ANSWER";

    elements.questionType.classList.toggle(
        "multiple",
        question.type === "multiple",
    );

    elements.questionDifficulty.textContent = question.difficulty;

    elements.questionText.innerHTML = question.question;

    elements.questionHint.textContent =
        question.description || "Choose the correct answer below.";

    renderAnswerOptions(question, state);
    renderFeedback(question, state);

    const isAnswered = state.status !== "pending";

    elements.checkAnswer.hidden = isAnswered;
    elements.nextQuestion.hidden = !isAnswered;
    elements.skipQuestion.hidden = isAnswered;

    elements.checkAnswer.disabled = selectedAnswers.size === 0 || isAnswered;

    elements.nextQuestion.innerHTML =
        currentIndex === questions.length - 1
            ? 'View results <i class="fa-solid fa-trophy"></i>'
            : 'Next question <i class="fa-solid fa-arrow-right"></i>';

    updateProgress();
    updateQuestionMap();
    updateScore();
}

/* =========================================================
   09. RENDER ANSWER OPTIONS
========================================================= */

function renderAnswerOptions(question, state) {
    elements.questionOptions.innerHTML = "";

    question.options.forEach((option, index) => {
        const isSelected = selectedAnswers.has(option.id);
        const isCorrect = question.correct.includes(option.id);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        if (question.type === "multiple") {
            button.classList.add("multiple");
        }

        if (isSelected) {
            button.classList.add("selected");
        }

        if (state.status !== "pending") {
            button.classList.add("disabled");
            button.disabled = true;

            if (isCorrect) {
                button.classList.add("correct");
            }

            if (isSelected && !isCorrect) {
                button.classList.add("incorrect");
            }
        }

        button.setAttribute("aria-pressed", String(isSelected));

        button.innerHTML = `
            <span class="answer-marker">
                ${isSelected ? '<i class="fa-solid fa-check"></i>' : formatNumber(index + 1)}
            </span>

            <span class="answer-content">
                <span class="answer-text">${option.text}</span>

                ${
                    state.status !== "pending" && isCorrect
                        ? '<i class="fa-solid fa-circle-check answer-status-icon"></i>'
                        : ""
                }

                ${
                    state.status !== "pending" && isSelected && !isCorrect
                        ? '<i class="fa-solid fa-circle-xmark answer-status-icon"></i>'
                        : ""
                }
            </span>
        `;

        button.addEventListener("click", () => {
            selectAnswer(option.id);
        });

        elements.questionOptions.appendChild(button);
    });
}

/* =========================================================
   10. SELECT ANSWERS
========================================================= */

function selectAnswer(optionId) {
    if (isCompleted) return;

    const question = getCurrentQuestion();
    const state = getQuestionState(question.id);

    if (state.status !== "pending") return;

    if (question.type === "single") {
        selectedAnswers.clear();
        selectedAnswers.add(optionId);
    } else {
        if (selectedAnswers.has(optionId)) {
            selectedAnswers.delete(optionId);
        } else {
            selectedAnswers.add(optionId);
        }
    }

    state.selected = [...selectedAnswers];

    renderAnswerOptions(question, state);

    elements.checkAnswer.disabled = selectedAnswers.size === 0;
}

/* =========================================================
   11. CHECK ANSWER
========================================================= */

function checkAnswer() {
    if (isCompleted) return;
    if (selectedAnswers.size === 0) return;

    const question = getCurrentQuestion();
    const state = getQuestionState(question.id);

    if (state.status !== "pending") return;

    const selected = [...selectedAnswers].sort();
    const correct = [...question.correct].sort();

    const isCorrect =
        selected.length === correct.length &&
        selected.every((answer, index) => answer === correct[index]);

    state.status = isCorrect ? "correct" : "incorrect";
    state.correct = isCorrect;
    state.selected = selected;

    if (isCorrect) {
        score += 1;
    }

    renderQuestion();
}

/* =========================================================
   12. ANSWER FEEDBACK
========================================================= */

function renderFeedback(question, state) {
    if (state.status === "pending") {
        elements.answerFeedback.hidden = true;
        elements.answerFeedback.classList.remove("correct", "incorrect");

        return;
    }

    elements.answerFeedback.hidden = false;

    const isCorrect = state.status === "correct";
    const isSkipped = state.status === "skipped";

    elements.answerFeedback.classList.toggle("correct", isCorrect);

    elements.answerFeedback.classList.toggle("incorrect", !isCorrect);

    const feedbackIcon =
        elements.answerFeedback.querySelector(".feedback-icon i");

    if (feedbackIcon) {
        feedbackIcon.className = isCorrect
            ? "fa-solid fa-check"
            : isSkipped
              ? "fa-solid fa-forward"
              : "fa-solid fa-xmark";
    }

    elements.feedbackTitle.textContent = isCorrect
        ? "Excellent! Correct answer."
        : isSkipped
          ? "Question skipped."
          : "Not quite. Keep learning!";

    elements.feedbackText.textContent = question.explanation;
}

/* =========================================================
   13. SKIP QUESTION
========================================================= */

function skipQuestion() {
    if (isCompleted) return;

    const question = getCurrentQuestion();
    const state = getQuestionState(question.id);

    if (state.status !== "pending") return;

    state.status = "skipped";
    state.correct = false;
    state.selected = [];

    selectedAnswers.clear();

    if (getResolvedCount() === questions.length) {
        completeQuiz();
        return;
    }

    goToNextPendingQuestion();
}

/* =========================================================
   14. NAVIGATION
========================================================= */

function goToNextPendingQuestion() {
    for (let offset = 1; offset <= questions.length; offset++) {
        const nextIndex = (currentIndex + offset) % questions.length;
        const nextQuestion = questions[nextIndex];
        const nextState = getQuestionState(nextQuestion.id);

        if (nextState.status === "pending") {
            currentIndex = nextIndex;
            renderQuestion();
            return;
        }
    }

    completeQuiz();
}

function nextQuestion() {
    if (isCompleted) return;

    const question = getCurrentQuestion();
    const state = getQuestionState(question.id);

    if (state.status === "pending") return;

    if (getResolvedCount() === questions.length) {
        completeQuiz();
        return;
    }

    goToNextPendingQuestion();
}

function navigateToQuestion(index) {
    if (isCompleted) return;

    if (index < 0 || index >= questions.length) return;

    currentIndex = index;
    renderQuestion();

    if (window.innerWidth <= 950) {
        elements.questionOptions.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    }
}

/* =========================================================
   15. PROGRESS
========================================================= */

function updateProgress() {
    const resolved = getResolvedCount();
    const percentage = Math.round((resolved / questions.length) * 100);

    elements.progressFill.style.width = `${percentage}%`;

    elements.progressText.textContent = `${percentage}% COMPLETED`;

    elements.answeredCount.textContent = `${resolved} / ${questions.length} ANSWERED`;

    elements.mapCount.textContent = `${resolved}/${questions.length}`;
}

/* =========================================================
   16. QUESTION MAP
========================================================= */

function updateQuestionMap() {
    elements.questionMap.innerHTML = "";

    questions.forEach((question, index) => {
        const state = getQuestionState(question.id);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "question-map-item";

        button.textContent = formatNumber(index + 1);

        button.setAttribute(
            "aria-label",
            `Question ${index + 1}: ${state.status}`,
        );

        if (index === currentIndex) {
            button.classList.add("current", "is-current");
            button.setAttribute("aria-current", "step");
        }

        if (state.status !== "pending") {
            button.classList.add("answered", "is-answered");
        }

        if (state.status === "correct") {
            button.classList.add("correct", "is-correct");
        }

        if (state.status === "incorrect") {
            button.classList.add("incorrect", "is-incorrect");
        }

        button.addEventListener("click", () => {
            navigateToQuestion(index);
        });

        elements.questionMap.appendChild(button);
    });
}

/* =========================================================
   17. SCORE
========================================================= */

function updateScore() {
    elements.currentScore.textContent = score;
}

/* =========================================================
   18. COMPLETE QUIZ
========================================================= */

function completeQuiz() {
    if (isCompleted) return;

    isCompleted = true;

    const percentage = getPercentage();
    const correct = getCorrectCount();
    const incorrect = getIncorrectCount();
    const answered = getResolvedCount();

    renderResults({
        percentage,
        correct,
        incorrect,
        answered,
    });

    saveAttempt();

    elements.resultsSection.hidden = false;
    elements.resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    elements.checkAnswer.disabled = true;
    elements.skipQuestion.disabled = true;
    elements.nextQuestion.disabled = true;

    updateQuestionMap();
}

/* =========================================================
   19. RESULTS
========================================================= */

function renderResults(result) {
    const { percentage, correct, incorrect, answered } = result;

    let title = "Great work!";
    let message = "You've completed the Flexbox alignment challenge.";

    if (percentage === 100) {
        title = "Flexbox master!";
        message = "Perfect score! You have mastered these alignment concepts.";
    } else if (percentage >= 80) {
        title = "Amazing job!";
        message =
            "Excellent understanding. You're getting comfortable with Flexbox.";
    } else if (percentage >= 60) {
        title = "Good progress!";
        message = "You have a solid start. Review the explanations to improve.";
    } else {
        title = "Keep practicing!";
        message =
            "Every attempt makes you better. Review the answers and try again.";
    }

    elements.resultTitle.textContent = title;
    elements.resultMessage.textContent = message;

    elements.finalScore.textContent = `${percentage}%`;
    elements.correctAnswers.textContent = correct;
    elements.incorrectAnswers.textContent = incorrect;
    elements.totalAnswered.textContent = answered;

    elements.resultsSection.hidden = false;
}

/* =========================================================
   20. ANSWER REVIEW
========================================================= */

function renderReview() {
    elements.reviewList.innerHTML = "";

    elements.reviewCount.textContent = `${questions.length} QUESTIONS`;

    questions.forEach((question, index) => {
        const state = getQuestionState(question.id);

        const isCorrect = state.status === "correct";
        const isSkipped = state.status === "skipped";

        const selectedOptions = question.options.filter((option) =>
            state.selected.includes(option.id),
        );

        const correctOptions = question.options.filter((option) =>
            question.correct.includes(option.id),
        );

        const card = document.createElement("article");

        card.className = "review-item";

        if (isCorrect) {
            card.classList.add("correct", "is-correct");
        } else {
            card.classList.add("incorrect", "is-incorrect");
        }

        const statusLabel = isCorrect
            ? "CORRECT"
            : isSkipped
              ? "SKIPPED"
              : "INCORRECT";

        const selectedText = selectedOptions.length
            ? selectedOptions.map((option) => option.text).join(", ")
            : "No answer selected.";

        const correctText = correctOptions
            .map((option) => option.text)
            .join(", ");

        card.innerHTML = `
            <div class="review-item-header">
                <h3>
                    <span class="review-question-number">
                        ${formatNumber(index + 1)}.
                    </span>
                    ${question.question}
                </h3>

                <span class="review-status ${isCorrect ? "correct" : "incorrect"}">
                    ${statusLabel}
                </span>
            </div>

            <div class="review-answer">
                <strong>Your answer:</strong>
                ${escapeHTML(selectedText)}
            </div>

            ${
                !isCorrect
                    ? `
                        <div class="review-answer">
                            <strong>Correct answer:</strong>
                            ${escapeHTML(correctText)}
                        </div>
                    `
                    : ""
            }

            <p class="review-explanation">
                ${escapeHTML(question.explanation)}
            </p>
        `;

        elements.reviewList.appendChild(card);
    });

    elements.reviewSection.hidden = false;

    elements.reviewSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
}

/* =========================================================
   21. LOCAL STORAGE — READ
========================================================= */

function readStorage() {
    try {
        const stored = localStorage.getItem(CONFIG.storageKey);

        if (!stored) {
            return {
                schemaVersion: 1,
                updatedAt: new Date().toISOString(),
                tests: {},
            };
        }

        const data = JSON.parse(stored);

        if (
            !data ||
            typeof data !== "object" ||
            !data.tests ||
            typeof data.tests !== "object"
        ) {
            throw new Error("Invalid storage structure.");
        }

        return data;
    } catch (error) {
        console.error("Could not read quiz history:", error);

        return {
            schemaVersion: 1,
            updatedAt: new Date().toISOString(),
            tests: {},
        };
    }
}

/* =========================================================
   22. LOCAL STORAGE — WRITE
========================================================= */

function writeStorage(data) {
    try {
        data.schemaVersion = 1;
        data.updatedAt = new Date().toISOString();

        localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));

        return true;
    } catch (error) {
        console.error("Could not save quiz history:", error);
        return false;
    }
}

/* =========================================================
   23. SAVE COMPLETED ATTEMPT
========================================================= */

function saveAttempt() {
    if (isSaved) return;

    const data = readStorage();
    const previous = data.tests[CONFIG.testId] || {};

    const completedAt = new Date().toISOString();

    const attempt = {
        score,
        total: QUESTIONS.length,
        percentage: getPercentage(),
        completedAt,
    };

    const previousHistory = Array.isArray(previous.history)
        ? previous.history
        : [];

    const previousBest = previous.best || null;

    const isNewBest =
        !previousBest || attempt.percentage > Number(previousBest.percentage);

    const testData = {
        testId: CONFIG.testId,
        title: CONFIG.testTitle,

        attempts: (Number(previous.attempts) || 0) + 1,

        latest: attempt,

        best: isNewBest ? attempt : previousBest,

        history: [...previousHistory, attempt].slice(-CONFIG.historyLimit),
    };

    /*
        Update only this test.
        Other roadmap skill-check results stay untouched.
    */

    data.tests[CONFIG.testId] = testData;

    if (writeStorage(data)) {
        isSaved = true;
        renderHistory();
    }
}

/* =========================================================
   24. FORMAT DATE
========================================================= */

function formatDate(dateString) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Unknown date";
    }

    return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}

/* =========================================================
   25. RENDER HISTORY
========================================================= */

function renderHistory() {
    const data = readStorage();
    const testData = data.tests[CONFIG.testId];

    elements.historyList
        .querySelectorAll(".history-item")
        .forEach((item) => item.remove());

    if (!testData || !Array.isArray(testData.history)) {
        elements.historyEmpty.hidden = false;

        elements.historyAttempts.textContent = "0";
        elements.historyBest.textContent = "0%";
        elements.historyAverage.textContent = "0%";

        return;
    }

    const history = testData.history;

    elements.historyEmpty.hidden = history.length > 0;

    const attempts = Number(testData.attempts) || history.length;

    const bestScore = testData.best ? Number(testData.best.percentage) || 0 : 0;

    const averageScore = history.length
        ? Math.round(
              history.reduce(
                  (total, attempt) => total + Number(attempt.percentage || 0),
                  0,
              ) / history.length,
          )
        : 0;

    elements.historyAttempts.textContent = attempts;
    elements.historyBest.textContent = `${bestScore}%`;
    elements.historyAverage.textContent = `${averageScore}%`;

    [...history].reverse().forEach((attempt, index) => {
        const item = document.createElement("article");

        item.className = "history-item";

        const attemptNumber = attempts - index;

        item.innerHTML = `
                <div class="history-item-info">
                    <strong>Attempt ${attemptNumber}</strong>
                    <span>${formatDate(attempt.completedAt)}</span>
                </div>

                <span class="history-item-score">
                    ${Number(attempt.percentage) || 0}%
                </span>
            `;

        elements.historyList.appendChild(item);
    });
}

/* =========================================================
   26. CLEAR HISTORY
========================================================= */

function clearHistory() {
    const data = readStorage();

    if (!data.tests[CONFIG.testId]) return;

    const confirmed = window.confirm(
        "Clear all saved attempts for Flexbox Alignment?",
    );

    if (!confirmed) return;

    /*
        Remove only test 027.
        Do not delete the shared roadmap storage key.
    */

    delete data.tests[CONFIG.testId];

    writeStorage(data);
    renderHistory();
}

/* =========================================================
   27. RESTART QUIZ
========================================================= */

function restartQuiz() {
    const confirmed = isCompleted
        ? window.confirm(
              "Start a new attempt? Your previous result will be saved.",
          )
        : window.confirm(
              "Restart this challenge? Your current progress will be lost.",
          );

    if (!confirmed) return;

    currentIndex = 0;
    score = 0;
    isCompleted = false;
    isSaved = false;

    selectedAnswers.clear();

    createQuestionSet();
    initializeQuestionStates();

    elements.resultsSection.hidden = true;
    elements.reviewSection.hidden = true;

    elements.answerFeedback.hidden = true;

    elements.checkAnswer.hidden = false;
    elements.skipQuestion.hidden = false;
    elements.nextQuestion.hidden = true;

    elements.checkAnswer.disabled = true;
    elements.skipQuestion.disabled = false;
    elements.nextQuestion.disabled = false;

    renderQuestion();

    document.querySelector("#challenge").scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
}

/* =========================================================
   28. MOBILE SIDEBAR
========================================================= */

function openSidebar() {
    elements.sidebar.classList.add("is-open");
    elements.sidebarOverlay.classList.add("is-visible");

    elements.sidebarOverlay.setAttribute("aria-hidden", "false");
    elements.menuToggle.setAttribute("aria-expanded", "true");
    elements.menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.style.overflow = "hidden";
}

function closeSidebar() {
    elements.sidebar.classList.remove("is-open");
    elements.sidebarOverlay.classList.remove("is-visible");

    elements.sidebarOverlay.setAttribute("aria-hidden", "true");
    elements.menuToggle.setAttribute("aria-expanded", "false");
    elements.menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.style.overflow = "";
}

function toggleSidebar() {
    const isOpen = elements.sidebar.classList.contains("is-open");

    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

/* =========================================================
   29. NAVIGATION LINKS
========================================================= */

function initializeNavigation() {
    document.querySelectorAll(".sidebar-link").forEach((link) => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar-link").forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            if (window.innerWidth <= 700) {
                closeSidebar();
            }
        });
    });

    elements.sidebarOverlay.addEventListener("click", closeSidebar);

    elements.menuToggle.addEventListener("click", toggleSidebar);

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) {
            closeSidebar();
        }
    });
}

/* =========================================================
   30. KEYBOARD CONTROLS
========================================================= */

function initializeKeyboardControls() {
    document.addEventListener("keydown", (event) => {
        if (isCompleted) return;

        if (
            event.target.matches(
                "input, textarea, select, [contenteditable='true']",
            )
        ) {
            return;
        }

        const question = getCurrentQuestion();
        const state = getQuestionState(question.id);

        if (state.status !== "pending") {
            if (event.key === "Enter") {
                nextQuestion();
            }

            return;
        }

        const number = Number(event.key);

        if (number >= 1 && number <= question.options.length) {
            const option = question.options[number - 1];

            if (option) {
                selectAnswer(option.id);
            }
        }

        if (event.key === "Enter") {
            if (selectedAnswers.size > 0) {
                checkAnswer();
            }
        }
    });
}

/* =========================================================
   31. EVENT LISTENERS
========================================================= */

function initializeEvents() {
    elements.checkAnswer.addEventListener("click", checkAnswer);

    elements.skipQuestion.addEventListener("click", skipQuestion);

    elements.nextQuestion.addEventListener("click", nextQuestion);

    elements.restartQuiz.addEventListener("click", restartQuiz);

    elements.tryAgain.addEventListener("click", restartQuiz);

    elements.reviewRestart.addEventListener("click", restartQuiz);

    elements.reviewAnswers.addEventListener("click", renderReview);

    elements.clearHistory.addEventListener("click", clearHistory);
}

/* =========================================================
   32. INITIALIZE APPLICATION
========================================================= */

function initializeApp() {
    createQuestionSet();
    initializeQuestionStates();

    initializeEvents();
    initializeNavigation();
    initializeKeyboardControls();

    renderQuestion();
    renderHistory();
}

initializeApp();

/* =========================================================
   END — SKILLS CHECK 027
========================================================= */
