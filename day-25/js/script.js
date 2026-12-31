// A counter app
const heading = document.getElementById("heading");
const number = document.getElementById("number");
const add = document.getElementById("add");
const subtract = document.getElementById("subtract");
const reset = document.getElementById("reset");

let count = 0;
add.addEventListener("click", addNumber);
subtract.addEventListener("click", subtractNumber);
reset.addEventListener("click", resetNumber);

function addNumber() {
  count++;
  number.textContent = count;
}

function subtractNumber() {
  count--;
  number.textContent = count;
}

function resetNumber() {
  count = 0;
  number.textContent = count;
}

// live greeting message app
const input = document.getElementById("input");
const preview = document.getElementById("preview");

input.addEventListener("input", function () {
  preview.textContent = "Hello " + input.value + "!";
});

// A form app
const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const submit = document.getElementById("submit");
const message = document.getElementById("message");
const clear = document.getElementById("clear");

form.addEventListener("submit", msg);
form.addEventListener("reset", clearForm);
function msg(e) {
  if (email.value.includes("@") && name.value !== "") {
    message.textContent = "Form submitted successfully";
    message.classList.add("success");
    message.classList.remove("error");
    e.preventDefault();
  }
  if (!email.value.includes("@")) {
    message.classList.add("error");
    message.classList.remove("success");
    message.textContent = "ERROR! Pls enter the correct email address";
    e.preventDefault();
  }

  if (name.value === "" || email.value === "") {
    message.classList.add("error");
    message.classList.remove("success");
    message.textContent = "ERROR! Please fill in your name and email";
    e.preventDefault();
  }
}
function clearForm() {
  message.textContent = "";
  message.classList.remove("error");
  message.classList.remove("success");
}
