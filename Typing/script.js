const sentences = [
    "Practice makes a person perfect",
    "JavaScript is fun to learn",
    "Typing speed improves with practice",
    "Coding is a valuable skill today",
    "Consistency is the key to success"
];

let timer;
let timeLeft = 60;
let startTime;

const sentenceEl = document.getElementById("sentence");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

function startTest() {
    const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];

    // Wrap each character in span
    sentenceEl.innerHTML = randomSentence
        .split("")
        .map(char => `<span>${char}</span>`)
        .join("");

    inputEl.value = "";
    inputEl.disabled = false;
    inputEl.focus();

    timeLeft = 60;
    timeEl.textContent = timeLeft;
    startTime = new Date();

    clearInterval(timer);
    timer = setInterval(updateTime, 1000);
}

inputEl.addEventListener("input", () => {
    const typedText = inputEl.value;
    const spans = sentenceEl.querySelectorAll("span");

    let correctChars = 0;

    spans.forEach((span, index) => {
        const typedChar = typedText[index];

        if (typedChar == null) {
            span.classList.remove("correct", "wrong");
        } else if (typedChar === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("wrong");
            correctChars++;
        } else {
            span.classList.add("wrong");
            span.classList.remove("correct");
        }
    });

    // Accuracy
    const accuracy = Math.round((correctChars / spans.length) * 100);
    accuracyEl.textContent = accuracy;

    // WPM (live)
    const timeElapsed = (60 - timeLeft) / 60;
    const wordsTyped = typedText.trim().split(" ").length;
    const wpm = Math.round(wordsTyped / timeElapsed) || 0;

    wpmEl.textContent = wpm;
});

function updateTime() {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft === 0) {
        clearInterval(timer);
        inputEl.disabled = true;
    }
}

function resetTest() {
    clearInterval(timer);
    inputEl.value = "";
    inputEl.disabled = true;
    sentenceEl.innerHTML = "";
    timeEl.textContent = 60;
    wpmEl.textContent = 0;
    accuracyEl.textContent = 0;
}