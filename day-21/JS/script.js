// Voter checker
let result = document.getElementById("result"); // get the element with id "result" from html
let inputAge = prompt("Enter your age: ");
Number(inputAge);
if (inputAge >= 18) {
  console.log((result.innerText = "You are eligible to vote.")); // print You are eligible to vote.
} else {
  console.log((result.innerText = "You are not eligible to vote.")); // print You are not eligible to vote.
}

// Grade Calculator
let grade = document.getElementById("grade"); // get the element with id "grade" from html
let inputGrade = prompt("Enter your grade: ");
Number(inputGrade);
if (inputGrade >= 85) {
  console.log((grade.innerText = "You got an A")); // print Grade: A
} else if (inputGrade >= 70) {
  console.log((grade.innerText = "You got an B")); // print Grade: B
} else if (inputGrade >= 60) {
  console.log((grade.innerText = "You got an C")); // print Grade: C
} else if (inputGrade >= 50) {
  console.log((grade.innerText = "You got an D")); // print Grade: D
} else {
  console.log((grade.innerText = "You got an F")); // print Grade: F
}
