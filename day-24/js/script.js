const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");
const body = document.querySelector("body");

heading.textContent = "Day 24";
//heading.style.color = "red";
heading.classList.add("highlight");
image.src =
  "https://images.unsplash.com/photo-1795952590090-0aa574d8276e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
image.id = "main-image";
paragraph.classList = "highlight";
const item = document.createElement("li");
item.textContent = "Software Development";
list.append(item);

button.addEventListener("click", function () {
  heading.classList.toggle("highlight");
  paragraph.classList.toggle("highlight");
  body.classList.toggle("body");
});
