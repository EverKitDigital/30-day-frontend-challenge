const questionNumber = document.getElementById("ques-no");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const start = document.getElementById("start");
const next = document.getElementById("next");
const submit = document.getElementById("submit");
const score = document.getElementById("score");
const message = document.getElementById("message");
const body = document.querySelector("body");

let questions = [
  "What is the largest planet in our solar system?",
  "What is the capital city of Nigeria?",
  "How many continents are there in the world?",
  "Which animal is known as the King of the Jungle?",
  "What is the chemical symbol for gold?",
];

let currentQuestion = 1;
let mark = 0;

start.addEventListener("click", startbtn);
submit.addEventListener("click", submitbtn);
next.addEventListener("click", nextbtn);

function startbtn() {
  start.classList.add("hidden");
  questionNumber.textContent = `Question ${currentQuestion}`;
  question.textContent = questions[currentQuestion - 1];
  answer.classList.remove("hidden");
  score.classList.remove("hidden");
  score.textContent = `Your Score: ${mark} / 100`;
  submit.classList.remove("hidden");
}

function submitbtn() {
  if (answer.value === "") {
    message.textContent = "Please enter an answer!";
  } else if (
    currentQuestion === 1 &&
    answer.value.toLowerCase() === "jupiter"
  ) {
    mark = mark + 20;
    message.textContent = "Correct Answer!";
    next.classList.remove("hidden");
    score.textContent = `Your Score: ${mark} / 100`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    answer.classList.add("hidden");
  } else if (currentQuestion === 2 && answer.value.toLowerCase() === "abuja") {
    mark = mark + 20;
    message.textContent = "Correct Answer!";
    next.classList.remove("hidden");
    score.textContent = `Your Score: ${mark} / 100`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    answer.classList.add("hidden");
  } else if (
    (currentQuestion === 3 && answer.value.toLowerCase() === "7") ||
    answer.value.toLowerCase() === "seven"
  ) {
    mark = mark + 20;
    message.textContent = "Correct Answer!";
    next.classList.remove("hidden");
    score.textContent = `Your Score: ${mark} / 100`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    answer.classList.add("hidden");
  } else if (currentQuestion === 4 && answer.value.toLowerCase() === "lion") {
    mark = mark + 20;
    message.textContent = "Correct Answer!";
    next.classList.remove("hidden");
    score.textContent = `Your Score: ${mark} / 100`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    answer.classList.add("hidden");
  } else if (currentQuestion === 5 && answer.value.toLowerCase() === "au") {
    mark = mark + 20;
    message.textContent = "Correct Answer!";
    score.textContent = `Your Got ${mark} / 100, You have completed the quiz!, Click Restart button to play again`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    restart.classList.remove("hidden");
    answer.classList.add("hidden");
  } else if (currentQuestion === 5 && answer.value.toLowerCase() !== "au") {
    message.textContent = "Wrong Answer!";
    score.textContent = `Your Got ${mark} / 100, You have completed the quiz!, Click Restart button to play again`;
    body.style.backgroundColor = "green";
    submit.classList.add("hidden");
    message.style.color = "red";
    restart.classList.remove("hidden");
    answer.classList.add("hidden");
  } else {
    message.textContent = "Wrong Answer!";
    body.style.backgroundColor = "red";
    next.classList.remove("hidden");
    score.textContent = `Your Score: ${mark} / 100`;
    submit.classList.add("hidden");
    answer.classList.add("hidden");
  }
}

function nextbtn() {
  if (currentQuestion === 1) {
    currentQuestion++;
    questionNumber.textContent = `Question ${currentQuestion}`;
    question.textContent = questions[currentQuestion - 1];
    answer.value = "";
    message.textContent = "";
    body.style.backgroundColor = "blue";
    submit.classList.remove("hidden");
    next.classList.add("hidden");
    answer.classList.remove("hidden");
  } else if (currentQuestion === 2) {
    currentQuestion++;
    questionNumber.textContent = `Question ${currentQuestion}`;
    question.textContent = questions[currentQuestion - 1];
    answer.value = "";
    message.textContent = "";
    body.style.backgroundColor = "blue";
    submit.classList.remove("hidden");
    next.classList.add("hidden");
    answer.classList.remove("hidden");
  } else if (currentQuestion === 3) {
    currentQuestion++;
    questionNumber.textContent = `Question ${currentQuestion}`;
    question.textContent = questions[currentQuestion - 1];
    answer.value = "";
    message.textContent = "";
    body.style.backgroundColor = "blue";
    submit.classList.remove("hidden");
    next.classList.add("hidden");
    answer.classList.remove("hidden");
  } else if (currentQuestion === 4) {
    currentQuestion++;
    questionNumber.textContent = `Question ${currentQuestion}`;
    question.textContent = questions[currentQuestion - 1];
    answer.value = "";
    message.textContent = "";
    body.style.backgroundColor = "blue";
    submit.classList.remove("hidden");
    next.classList.add("hidden");
    answer.classList.remove("hidden");
  }
}
