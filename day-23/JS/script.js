// write a function that takes a name and greets the person by name
function greet(name = "JavaScript") {
  console.log(`Hello ${name}`);
}
greet("Efosa Godswisdom"); // call the function to print "Hello Efosa Godswisdom"
greet("Ali Adam"); // call the function to print "Hello Ali Adam"

// simplier way of writing fuuntions, this adds the number and return the result
const add = (a, b) => a + b;
let sum = add(5, 10);
console.log("The sum of 5 and 10 is", sum); // call the function to print the sum of 5 and 10

function calculateDiscount(price, percent) {
  return price * (percent / 100); // calculate the discount amount
}
console.log("The discount amount is", calculateDiscount(100, 20)); // call and print the function to calculate the discount amount for a price of 100 and a discount of 20%

// checks if the person is an adult
function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}
console.log("Is the person an adult?", isAdult(20)); // call and print the function to check if the person is an adult
greet(); // calls the greet function without any arguments to print "Hello JavaScript"
