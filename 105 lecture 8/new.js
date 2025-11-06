// console.log('This is the new.js file');

// let link = document.body.getElementsByTagName("a");
// console.log(link.href);


// let header = document.body.getElementsByTagName("p");
// console.log(header);


// let ci = document.getElementById("contact-info");
// console.log(ci);


let reference = document.getElementById('refContent');
let con = document.getElementById('Content');


let images = document.body.getElementsByTagName("img");
let node = document.createTextNode(images[0].alt);

if(images[0].alt) {
    images[0].parentNode.replaceChild(node, images[0]);
}

var btn = document.createElement("button");
btn.innerHTML = "Click Me";
document.body.appendChild(btn);

let para = document.getElementById("para");
console.log(para.style.color);
para.style.color = "red";


function countSelectors(selector) {
    return document.querySelectorAll(selector).length;
}

console.log(countSelectors("p.red-text"));



let counter = 1;
function sayHello() {
    let child = document.createElement("h1");
    child.innerHTML = "Hello World " + counter;
    counter++;

    let div = document.getElementById("div");
    div.appendChild(child);
}