let counter = 1;
function sayHello() {
    let child = document.createElement("h1");
    child.innerHTML = "Hello World " + counter;
    counter++;

    let div = document.getElementById("div");
    div.appendChild(child);
}