
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzLGe1iawJmrkR-kKcLjOPeKtt6a-bdZVfxGWyQJbaYsKOJy-RA1alH1GgRWTxtnaek/exec";

const questions = [
    {
        question: "How much do you love me?",
        art: "💗",
        options: ["Infinity Love ♾️", "90% ❤️", "70% 💕", "I don't love you at all 🥲"],
        positive: 0
    },
    {
        question: "Who is more important to you?",
        art: "👑",
        options: ["Me 🥰", "Your followers 🫣"],
        positive: 0
    },
    {
        question: "When you're feeling sad, whom do you feel like talking to?",
        art: "🌧️",
        options: ["My Love ❤️", "My Friends 🫂", "My Family 🏡"],
        positive: 0
    },
    {
        question: "Whom do you like spending most of your time with?",
        art: "🧸",
        options: ["My Love ❤️", "My Friends 🫂"],
        positive: 0
    },
    {
        question: "Whom would you like to marry in the future?",
        art: "💍",
        options: ["The person I love ❤️", "The person my parents choose for me 🏡"],
        positive: 0
    },
    {
        question: "What is the most important thing in your life?",
        art: "💙",
        options: ["Love ❤️", "Ego 👑"],
        positive: 0
    },
    {
        question: "For whom do you post stories or write your bio?",
        art: "📱",
        options: ["For the girl I've loved for 4 years ❤️", "For some other girl 🥀"],
        positive: 0
    },
    {
        question: "If your girlfriend came back and started talking to you again, would you talk to her?",
        art: "💌",
        options: ["Yes, I would talk to her ❤️", "No, I wouldn't talk to her 🚫"],
        positive: 1
    },
    {
        question: "What does your girlfriend expect from you the most?",
        art: "🎁",
        options: ["Money 💸", "Gifts 🎁", "Spending time together 🧸"],
        positive: 2
    },
    {
        question: "If you could make one promise to your girlfriend, what would it be?",
        art: "🤝",
        type: "text",
        prompt: "My promise to you is..."
    },
    {
        question: "What do you dislike the most about your girlfriend?",
        art: "🥺",
        options: [
            "Her over-attitude 😒",
            "Crying over everything 🥺",
            "Misunderstanding everything 😔",
            "All of the above 💯"
        ]
    },
    {
        question: "Which is our most unforgettable and special moment?",
        art: "🌙",
        options: [
            "When I accepted your love 💌",
            "Our first kiss 💋",
            "Our late-night chats 🌙",
            "Our romantic moments at home 🏡"
        ]
    },
    {
        question: "Do you think our 4-year love story will end in marriage?",
        art: "💍",
        options: ["Yes ❤️", "No 🥺"],
        positive: 0
    },
    {
        question: "Who is the most important person in your life?",
        art: "🦋",
        options: [
            "The girl I've loved for 4 years 💗",
            "The girls who follow me 🫣",
            "The girls who like my stories and notes 💌"
        ],
        positive: 0
    },
    {
        question: "What would you like to tell me right now?",
        art: "💌",
        type: "text",
        prompt: "My message to you:"
    }
];

let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);

function startQuiz() {
    showScreen("quiz");
    displayQuestion();
}

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function displayQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("progressBar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("questionText").textContent = q.question;
    document.getElementById("questionArt").textContent = q.art;

    const optionsArea = document.getElementById("options");
    const typingArea = document.getElementById("typingArea");
    const nextButton = document.getElementById("nextButton");

    optionsArea.innerHTML = "";

    document.getElementById("backButton").style.visibility =
        currentQuestion === 0 ? "hidden" : "visible";

    if (q.type === "text") {
        optionsArea.classList.add("hidden");
        typingArea.classList.remove("hidden");

        document.getElementById("typingPrompt").textContent = q.prompt;
        document.getElementById("typedAnswer").value =
            answers[currentQuestion] || "";
    } else {
        optionsArea.classList.remove("hidden");
        typingArea.classList.add("hidden");

        q.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "option";

            if (answers[currentQuestion] === index) {
                label.classList.add("selected");
            }

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "answer";
            radio.value = index;
            radio.checked = answers[currentQuestion] === index;

            radio.addEventListener("change", () => {
                answers[currentQuestion] = index;
                displayQuestion();
            });

            const span = document.createElement("span");
            span.textContent = option;

            label.appendChild(radio);
            label.appendChild(span);
            optionsArea.appendChild(label);
        });
    }

    nextButton.textContent =
        currentQuestion === questions.length - 1 ? "Finish 💙" : "Next →";
}

function saveCurrentAnswer() {
    const q = questions[currentQuestion];

    if (q.type === "text") {
        answers[currentQuestion] =
            document.getElementById("typedAnswer").value.trim();
    }
}

async function sendAnswersToGoogleSheet() {
    const data = {
        name: "Ramdev",
        answers: questions.map((q, index) => {
            if (q.type === "text") {
                return answers[index] || "";
            }

            return answers[index] !== null
                ? q.options[answers[index]]
                : "Not answered";
        })
    };

    try {
        await fetch(GOOGLE_SHEET_URL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(data)
        });

        return true;
    } catch (error) {
        console.error("Google Sheets submission error:", error);
        return false;
    }
}

async function nextQuestion() {
    saveCurrentAnswer();

    const q = questions[currentQuestion];

    if (q.type === "text" && !answers[currentQuestion]) {
        alert("Please enter your answer before moving to the next question! 💙");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        const nextButton = document.getElementById("nextButton");
        nextButton.disabled = true;
        nextButton.textContent = "Submitting... 💙";

        await sendAnswersToGoogleSheet();

        nextButton.disabled = false;
        nextButton.textContent = "Finish 💙";

        showResults();
    }
}

function previousQuestion() {
    saveCurrentAnswer();

    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function showResults() {
    const report = document.getElementById("answerReport");
    report.innerHTML = "";

    questions.forEach((q, index) => {
        const card = document.createElement("div");
        card.className = "answer-card";

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${q.question}`;

        const answer = document.createElement("p");

        if (q.type === "text") {
            answer.textContent = answers[index] || "No answer entered.";
        } else if (answers[index] !== null) {
            answer.textContent = q.options[answers[index]];
        } else {
            answer.textContent = "Not answered.";
        }

        card.appendChild(heading);
        card.appendChild(answer);
        report.appendChild(card);
    });

    const positiveQuestions = questions
        .map((q, index) => ({ q, index }))
        .filter(item => item.q.positive !== undefined);

    const allPositive = positiveQuestions.every(item =>
        answers[item.index] === item.q.positive
    );

    const quote = document.getElementById("specialQuote");

    if (allPositive) {
        quote.textContent =
            "BHAVANI LOVES YOU LOTS, RAMDEV! 💙 You are my favourite chapter in this beautiful story of life. Whatever happens, may we always understand each other, stand by each other and keep our love strong. ❤️";
    } else {
        quote.textContent =
            "Whatever answers you choose, misunderstandings or fights may happen, but let's always understand each other, never give up on us, and keep our love strong. Always together. 💙";
    }

    showScreen("result");
}

function restartQuiz() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);

    document.getElementById("typedAnswer").value = "";

    showScreen("welcome");
}
